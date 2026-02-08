'use client';

import React, { useState } from 'react';
import { Task } from '@/types';
import { TaskForm } from '@/components/task/task-form';
import { authHelpers } from '@/lib/auth';
import { apiClient } from '@/lib/api';
import { useRouter } from 'next/navigation';

const CreateTaskPage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Check authentication on mount
  React.useEffect(() => {
    if (!authHelpers.isAuthenticated()) {
      router.push('/login');
    }
  }, []);

  const handleCreateTask = async (taskData: Partial<Task>) => {
    try {
      setLoading(true);
      setError(null);

      const token = authHelpers.getToken();
      if (!token) {
        router.push('/login');
        return;
      }

      const response = await apiClient.createTask(
        { title: taskData.title!, description: taskData.description },
        token
      );

      // Redirect to dashboard after successful creation
      router.push('/dashboard');
      router.refresh(); // Refresh to show the new task
    } catch (err) {
      console.error('Error creating task:', err);
      setError('Failed to create task. Please try again.');
      setLoading(false);
    }
  };

  const handleCancel = () => {
    router.push('/dashboard');
  };

  if (!authHelpers.isAuthenticated()) {
    return null; // Will be redirected by useEffect
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Create New Task</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Add a new task to your todo list
          </p>
        </div>

        {error && (
          <div className="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
            <strong>Error: </strong> {error}
          </div>
        )}

        <TaskForm
          onSubmit={handleCreateTask}
          onCancel={handleCancel}
          submitButtonText="Create Task"
          isLoading={loading}
        />
      </div>
    </div>
  );
};

export default CreateTaskPage;