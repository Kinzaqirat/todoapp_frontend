"use client";

import React, { useState, useEffect, useCallback } from "react";
import TaskForm from "@/src/components/TaskForm";
import TaskList from "@/src/components/TaskList";
import { ToastProvider, useToast } from "@/src/components/Toast";
import { getTasks, Task, deleteTask, updateTask } from "@/src/services/taskService";

export default function Home() {
  return (
    <ToastProvider>
      <HomePageContent />
    </ToastProvider>
  );
}

function HomePageContent() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { addToast } = useToast();

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedTasks = await getTasks();
      setTasks(fetchedTasks);
    } catch (err) {
      console.error("Failed to fetch tasks:", err);
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred";
      setError(errorMessage);
      addToast(errorMessage, 'error');
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleTaskCreated = useCallback((newTask: Task) => {
    setTasks((prevTasks) => [...prevTasks, newTask]);
  }, []);

  const handleDeleteTask = useCallback(async (id: number) => {
    try {
      await deleteTask(id);
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
      addToast("Task deleted successfully!", 'success');
    } catch (err) {
      console.error("Failed to delete task:", err);
      addToast(err instanceof Error ? err.message : "Failed to delete task.", 'error');
    }
  }, [addToast]);

  const handleUpdateTask = useCallback(async (id: number, updatedData: Partial<Task>) => {
    try {
      const updatedTask = await updateTask(id, updatedData);
      setTasks((prevTasks) =>
        prevTasks.map((task) => (task.id === id ? updatedTask : task))
      );
      addToast("Task updated successfully!", 'success');
    } catch (err) {
      console.error("Failed to update task:", err);
      addToast(err instanceof Error ? err.message : "Failed to update task.", 'error');
    }
  }, [addToast]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="container mx-auto p-4 flex flex-col items-center">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-8">
          My Todo List
        </h1>
        <div className="w-full max-w-md mb-8">
          <TaskForm onTaskCreated={handleTaskCreated} />
        </div>
        <div className="w-full max-w-md">
          {loading ? (
            <p className="text-gray-600 dark:text-gray-400">Loading tasks...</p>
          ) : error ? (
            <p className="text-red-500 dark:text-red-400">Error: {error}</p>
          ) : (
            <TaskList
              tasks={tasks}
              onDelete={handleDeleteTask}
              onUpdate={handleUpdateTask}
            />
          )}
        </div>
      </div>
    </div>
  );
}

