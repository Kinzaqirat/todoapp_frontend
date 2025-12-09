// frontend/src/pages/dashboard.tsx
import React, { useState, useEffect } from 'react';
import TaskForm from '@/src/components/TaskForm';
import TaskList from '@/src/components/TaskList'; // Import TaskList
import { useAuth } from '@/src/context/AuthContext';
import { Task } from '@/src/services/taskService';
import { useRouter } from 'next/router';



const DashboardPage = () => {
    const { isLoggedIn } = useAuth();
    const router = useRouter();
    const [tasks, setTasks] = useState<Task[]>([]); // State to hold tasks

    useEffect(() => {
        if (!isLoggedIn) {
            router.push('/login'); // Redirect to login if not authenticated
        }
        // Future: Fetch initial tasks here if user is logged in
    }, [isLoggedIn, router]);

    const handleTaskCreated = (newTask: Task) => {
        setTasks((prevTasks) => [...prevTasks, newTask]); // Add new task to the list
    };

    const handleDeleteTask = (id: number) => {
        console.log('Delete task', id);
    };

    const handleUpdateTask = (id: number, task: Partial<Task>) => {
        console.log('Update task', id, task);
    };

    if (!isLoggedIn) {
        return <p>Redirecting to login...</p>;
    }

    return (
        <div className="min-h-screen bg-gray-100 p-4">
            <h1 className="text-3xl font-bold text-center mb-8">Your Dashboard</h1>
            <div className="max-w-md mx-auto mb-8">
                <TaskForm onTaskCreated={handleTaskCreated} /> {/* Pass handler to TaskForm */}
            </div>
            <div className="max-w-md mx-auto">
                <h2 className="text-xl font-semibold mb-4">Your Tasks</h2>
                <TaskList tasks={tasks} onDelete={handleDeleteTask} onUpdate={handleUpdateTask} /> {/* Render TaskList */}
            </div>
        </div>
    );
};

export default DashboardPage;