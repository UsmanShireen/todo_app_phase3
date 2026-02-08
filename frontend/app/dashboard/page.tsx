'use client';

import React, { useState, useEffect } from 'react';
import { Task } from '@/types';
import { TaskList } from '@/components/task/task-list';
import { Button } from '@/components/ui/button';
import { authHelpers } from '@/lib/auth';
import { apiClient } from '@/lib/api';
import { useRouter } from 'next/navigation';

const DashboardPage = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Check authentication on mount
  useEffect(() => {
    if (!authHelpers.isAuthenticated()) {
      router.push('/login');
    } else {
      fetchTasks();
    }
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const token = authHelpers.getToken();

      if (!token) {
        router.push('/login');
        return;
      }

      const response = await apiClient.getTasks(token);
      setTasks(response.tasks);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError('Failed to load tasks. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleTaskToggleComplete = async (task: Task) => {
    try {
      const token = authHelpers.getToken();
      if (!token) return;

      const updatedTask = await apiClient.toggleTaskCompletion(
        task.id,
        { completed: !task.completed },
        token
      );

      // Update the task in the local state
      setTasks(prevTasks =>
        prevTasks.map(t => (t.id === updatedTask.task.id ? updatedTask.task : t))
      );
    } catch (err) {
      console.error('Error toggling task completion:', err);
      setError('Failed to update task. Please try again.');
    }
  };

  const handleTaskDelete = async (taskId: string) => {
    try {
      const token = authHelpers.getToken();
      if (!token) return;

      await apiClient.deleteTask(taskId, token);

      // Remove the task from the local state
      setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
    } catch (err) {
      console.error('Error deleting task:', err);
      setError('Failed to delete task. Please try again.');
    }
  };

  const handleCreateTask = () => {
    router.push('/tasks/new');
  };

  if (!authHelpers.isAuthenticated()) {
    return null; // Will be redirected by useEffect
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Manage your tasks efficiently
              </p>
            </div>
            <Button onClick={handleCreateTask}>
              Create New Task
            </Button>
          </div>
        </div>

        {error && (
          <div className="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
            <strong>Error: </strong> {error}
          </div>
        )}

        <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <TaskList
              tasks={tasks}
              onTaskToggleComplete={handleTaskToggleComplete}
              onTaskDelete={handleTaskDelete}
              loading={loading}
              emptyMessage="You have no tasks yet. Create your first task to get started!"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;