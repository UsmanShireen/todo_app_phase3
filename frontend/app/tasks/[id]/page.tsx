'use client';

import React, { useState, useEffect } from 'react';
import { Task } from '@/types';
import { TaskForm } from '@/components/task/task-form';
import { Button } from '@/components/ui/button';
import { authHelpers } from '@/lib/auth';
import { apiClient } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';

const TaskDetailPage = () => {
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const router = useRouter();
  const params = useParams();

  // Check authentication on mount
  useEffect(() => {
    if (!authHelpers.isAuthenticated()) {
      router.push('/login');
    } else {
      fetchTask();
    }
  }, []);

  const fetchTask = async () => {
    try {
      setLoading(true);
      setError(null);

      const token = authHelpers.getToken();
      if (!token) {
        router.push('/login');
        return;
      }

      // params.id might be an array, so we get the first element
      const taskId = Array.isArray(params.id) ? params.id[0] : params.id;

      if (!taskId) {
        setError('Invalid task ID');
        return;
      }

      const response = await apiClient.getTaskById(taskId, token);
      setTask(response.task);
    } catch (err) {
      console.error('Error fetching task:', err);
      setError('Failed to load task. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateTask = async (taskData: Partial<Task>) => {
    try {
      setLoading(true);
      setError(null);

      const token = authHelpers.getToken();
      if (!token || !task) {
        router.push('/login');
        return;
      }

      const response = await apiClient.updateTask(
        task.id,
        { title: taskData.title, description: taskData.description },
        token
      );

      setTask(response.task);
      setIsEditing(false);
    } catch (err) {
      console.error('Error updating task:', err);
      setError('Failed to update task. Please try again.');
      setLoading(false);
    }
  };

  const handleToggleComplete = async () => {
    try {
      if (!task) return;

      const token = authHelpers.getToken();
      if (!token) {
        router.push('/login');
        return;
      }

      const response = await apiClient.toggleTaskCompletion(
        task.id,
        { completed: !task.completed },
        token
      );

      setTask(response.task);
    } catch (err) {
      console.error('Error toggling task completion:', err);
      setError('Failed to update task status. Please try again.');
    }
  };

  const handleDeleteTask = async () => {
    if (!task) return;

    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        const token = authHelpers.getToken();
        if (!token) {
          router.push('/login');
          return;
        }

        await apiClient.deleteTask(task.id, token);
        router.push('/dashboard');
      } catch (err) {
        console.error('Error deleting task:', err);
        setError('Failed to delete task. Please try again.');
      }
    }
  };

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  if (!authHelpers.isAuthenticated()) {
    return null; // Will be redirected by useEffect
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg p-6">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6 mb-2"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-4/6 mb-4"></div>
            <div className="flex space-x-3">
              <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
              <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg p-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Task Not Found</h1>
            <p className="text-gray-600 dark:text-gray-400">
              The task you're looking for doesn't exist or you don't have permission to view it.
            </p>
            <div className="mt-6">
              <Button onClick={() => router.push('/dashboard')}>
                Go to Dashboard
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Task Details</h1>
        </div>

        {error && (
          <div className="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
            <strong>Error: </strong> {error}
          </div>
        )}

        {isEditing ? (
          <TaskForm
            task={task}
            onSubmit={handleUpdateTask}
            onCancel={handleCancelEdit}
            submitButtonText="Update Task"
            isLoading={loading}
          />
        ) : (
          <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h2 className={`text-2xl font-bold ${task.completed ? 'text-gray-500 line-through' : 'text-gray-900 dark:text-white'}`}>
                    {task.title}
                  </h2>
                  {task.description && (
                    <div className="mt-4">
                      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Description</h3>
                      <p className="mt-1 text-gray-900 dark:text-gray-300">{task.description}</p>
                    </div>
                  )}
                  <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <h3 className="font-medium text-gray-500 dark:text-gray-400">Created</h3>
                      <p className="text-gray-900 dark:text-gray-300">
                        {new Date(task.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-500 dark:text-gray-400">Status</h3>
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          task.completed
                            ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100'
                            : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100'
                        }`}
                      >
                        {task.completed ? 'Completed' : 'Pending'}
                      </span>
                    </div>
                    {task.completedAt && (
                      <div className="col-span-2">
                        <h3 className="font-medium text-gray-500 dark:text-gray-400">Completed</h3>
                        <p className="text-gray-900 dark:text-gray-300">
                          {new Date(task.completedAt).toLocaleString()}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex space-x-3">
                <Button
                  onClick={handleToggleComplete}
                  variant={task.completed ? 'outline' : 'default'}
                >
                  {task.completed ? 'Mark as Incomplete' : 'Mark as Complete'}
                </Button>
                <Button onClick={handleEditClick} variant="outline">
                  Edit Task
                </Button>
                <Button onClick={handleDeleteTask} variant="destructive">
                  Delete Task
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskDetailPage;