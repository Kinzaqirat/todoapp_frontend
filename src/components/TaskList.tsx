// frontend/src/components/TaskList.tsx
"use client"
import React, { useState } from 'react';
import { Task } from '@/src/services/taskService';

interface TaskListProps {
    tasks: Task[];
    onDelete: (id: number) => void;
    onUpdate: (id: number, updatedTask: Partial<Task>) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onDelete, onUpdate }) => {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editTitle, setEditTitle] = useState('');
    const [editDescription, setEditDescription] = useState('');
    const [editPriority, setEditPriority] = useState<string>('medium');

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const options: Intl.DateTimeFormatOptions = {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return date.toLocaleDateString('en-US', options);
    };

    const getPriorityColor = (priority?: string) => {
        switch (priority?.toLowerCase()) {
            case 'high':
                return 'bg-red-100 text-red-800 border-red-300';
            case 'medium':
                return 'bg-yellow-100 text-yellow-800 border-yellow-300';
            case 'low':
                return 'bg-green-100 text-green-800 border-green-300';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-300';
        }
    };

    const handleEdit = (task: Task) => {
        setEditingId(task.id);
        setEditTitle(task.title);
        setEditDescription(task.description || '');
        setEditPriority(task.priority || 'medium');
    };

    const handleSave = (id: number) => {
        onUpdate(id, {
            title: editTitle,
            description: editDescription,
            priority: editPriority
        });
        setEditingId(null);
    };

    const handleCancel = () => {
        setEditingId(null);
        setEditTitle('');
        setEditDescription('');
        setEditPriority('medium');
    };

    if (tasks.length === 0) {
        return <p className="text-gray-600 dark:text-gray-400">No tasks yet. Add one above!</p>;
    }

    return (
        <div className="space-y-4">
            {tasks.map((task) => (
                <div key={task.id} className="p-4 bg-white shadow-md rounded-lg">
                    {editingId === task.id ? (
                        // Edit Mode
                        <div className="space-y-3">
                            <input
                                type="text"
                                value={editTitle}
                                onChange={(e) => setEditTitle(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Task title"
                            />
                            <textarea
                                value={editDescription}
                                onChange={(e) => setEditDescription(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-20"
                                placeholder="Task description"
                            />
                            <div>
                                <label htmlFor={`priority-${task.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                                    Priority:
                                </label>
                                <select
                                    id={`priority-${task.id}`}
                                    value={editPriority}
                                    onChange={(e) => setEditPriority(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>
                            </div>
                            <div className="flex space-x-2">
                                <button
                                    onClick={() => handleSave(task.id)}
                                    className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md text-sm"
                                >
                                    Save
                                </button>
                                <button
                                    onClick={handleCancel}
                                    className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md text-sm"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    ) : (
                        // View Mode
                        <div>
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <h3 className="text-lg font-semibold text-gray-800">{task.title}</h3>
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full border ${getPriorityColor(task.priority)}`}>
                                            {task.priority ? task.priority.toUpperCase() : 'MEDIUM'}
                                        </span>
                                    </div>
                                    {task.description && <p className="text-gray-700 mt-1">{task.description}</p>}
                                </div>
                            </div>

                            <div className="flex items-center justify-between mt-3">
                                <div className="text-sm text-gray-500 space-y-1">
                                    <p>
                                        <span className="font-medium">Status:</span>{' '}
                                        <span className={task.completed ? 'text-green-600' : 'text-yellow-600'}>
                                            {task.completed ? 'Completed' : 'Pending'}
                                        </span>
                                    </p>
                                    <p>
                                        <span className="font-medium">Created:</span> {formatDate(task.created_at)}
                                    </p>
                                    {task.updated_at !== task.created_at && (
                                        <p>
                                            <span className="font-medium">Updated:</span> {formatDate(task.updated_at)}
                                        </p>
                                    )}
                                </div>

                                <div className="flex space-x-2">
                                    <button
                                        onClick={() => onUpdate(task.id, { completed: !task.completed })}
                                        className={`px-3 py-1 rounded-md text-white text-sm ${task.completed
                                            ? 'bg-yellow-500 hover:bg-yellow-600'
                                            : 'bg-green-500 hover:bg-green-600'
                                            }`}
                                    >
                                        {task.completed ? 'Mark Pending' : 'Complete'}
                                    </button>
                                    <button
                                        onClick={() => handleEdit(task)}
                                        className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-md text-sm"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => onDelete(task.id)}
                                        className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-md text-sm"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default TaskList;
