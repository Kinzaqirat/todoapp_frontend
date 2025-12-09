"use client"
import React, { useState } from 'react';
import { useToast } from './Toast'; // Import useToast
import { createTask, Task } from "@/src/services/taskService"; // Import createTask and Task interface

interface TaskFormProps {
  onTaskCreated?: (newTask: Task) => void;
}

const TaskForm = ({ onTaskCreated }: TaskFormProps) => { // Accept onTaskCreated prop
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<string>('medium');
  const [titleError, setTitleError] = useState<string | null>(null);
  const [descriptionError, setDescriptionError] = useState<string | null>(null);
  const { addToast } = useToast(); // Use the toast hook

  // Validation constants from backend schemas
  const TITLE_MIN_LENGTH = 1;
  const TITLE_MAX_LENGTH = 200;
  const DESCRIPTION_MAX_LENGTH = 1000;

  const validateTitle = (value: string): boolean => {
    if (value.trim().length === 0) {
      setTitleError('Title is required');
      return false;
    }
    if (value.length > TITLE_MAX_LENGTH) {
      setTitleError(`Title must be ${TITLE_MAX_LENGTH} characters or less`);
      return false;
    }
    if (value.length < TITLE_MIN_LENGTH) {
      setTitleError(`Title must be at least ${TITLE_MIN_LENGTH} character`);
      return false;
    }
    setTitleError(null);
    return true;
  };

  const validateDescription = (value: string): boolean => {
    if (value.length > DESCRIPTION_MAX_LENGTH) {
      setDescriptionError(`Description must be ${DESCRIPTION_MAX_LENGTH} characters or less`);
      return false;
    }
    setDescriptionError(null);
    return true;
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTitle(value);
    validateTitle(value);
  };

  const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setDescription(value);
    validateDescription(value);
  };

  const isFormValid = !titleError && !descriptionError && title.trim().length > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const isTitleValid = validateTitle(title);
    const isDescriptionValid = validateDescription(description);

    if (isTitleValid && isDescriptionValid) {
      try {
        const newTask = await createTask({
          title,
          description: description || undefined,
          priority
        });
        addToast('Task created successfully!', 'success');
        if (onTaskCreated) {
          onTaskCreated(newTask);
        }
        setTitle('');
        setDescription('');
        setPriority('medium');
      } catch (error) {
        console.error("Failed to create task:", error);
        addToast(`Error creating task: ${error instanceof Error ? error.message : 'Unknown error'}`, 'error');
      }
    } else {
      console.log('Form has validation errors.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white shadow-md rounded-lg">
      <h2 className="text-xl font-semibold mb-4">Create New Task</h2>
      <div className="mb-4">
        <label htmlFor="title" className="block text-gray-700 text-sm font-bold mb-2">
          Title:
        </label>
        <span className="text-gray-500 text-sm ml-2">
          {title.length}/{TITLE_MAX_LENGTH}
        </span>
        <input
          type="text"
          id="title"
          className={`shadow appearance-none border ${titleError ? 'border-red-500' : ''} rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
          value={title}
          onChange={handleTitleChange}
          required
        />
        {titleError && <p className="text-red-500 text-xs italic mt-1">{titleError}</p>}
      </div>
      <div className="mb-4">
        <label htmlFor="description" className="block text-gray-700 text-sm font-bold mb-2">
          Description:
        </label>
        <span className="text-gray-500 text-sm ml-2">
          {description.length}/{DESCRIPTION_MAX_LENGTH}
        </span>
        <textarea
          id="description"
          className={`shadow appearance-none border ${descriptionError ? 'border-red-500' : ''} rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-24`}
          value={description}
          onChange={handleDescriptionChange}
        />
        {descriptionError && <p className="text-red-500 text-xs italic mt-1">{descriptionError}</p>}
      </div>
      <div className="mb-4">
        <label htmlFor="priority" className="block text-gray-700 text-sm font-bold mb-2">
          Priority:
        </label>
        <select
          id="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={!isFormValid}
        className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline ${!isFormValid ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        Add Task
      </button>
    </form>
  );
};

export default TaskForm;
