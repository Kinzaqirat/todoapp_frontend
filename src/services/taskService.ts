// frontend/src/services/taskService.ts

const API_URL = "http://127.0.0.1:8000";   // correct base URL (NO /tasks here)

interface TaskCreatePayload {
  title: string;
  description?: string;
  priority?: string;
}

export interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  priority?: string;
  tags?: string[];
  due_date?: string;
  recurrence?: string;
  created_at: string;
  updated_at: string;
}

/* CREATE */
export const createTask = async (taskData: TaskCreatePayload): Promise<Task> => {
  const response = await fetch(`${API_URL}/tasks/`, {  // Added trailing slash
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(taskData),
  });

  if (!response.ok) throw new Error('Failed to create task.');
  return response.json();
};

/* READ */
export const getTasks = async (): Promise<Task[]> => {
  const response = await fetch(`${API_URL}/tasks/`);  // Added trailing slash

  if (!response.ok) throw new Error('Failed to fetch tasks.');
  return response.json();
};

/* UPDATE */
export const updateTask = async (id: number, taskData: Partial<Task>): Promise<Task> => {
  const response = await fetch(`${API_URL}/tasks/${id}`, {  // No trailing slash for specific ID
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(taskData),
  });

  if (!response.ok) throw new Error('Failed to update task.');
  return response.json();
};

/* DELETE */
export const deleteTask = async (id: number): Promise<void> => {
  const response = await fetch(`${API_URL}/tasks/${id}`, { method: 'DELETE' });  // No trailing slash for specific ID

  if (!response.ok) throw new Error('Failed to delete task.');
};