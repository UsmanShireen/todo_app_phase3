'use client';

import { useState, useEffect } from 'react';
import { Task } from '@/types';
import { apiClient } from '@/lib/api';
import { authHelpers } from '@/lib/auth';

export const useTask = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = async () => {
    setLoading(true);
    setError(null);

    try {
      const token = authHelpers.getToken();
      if (!token) {
        throw new Error('User not authenticated');
      }

      const response = await apiClient.getTasks(token);
      setTasks(response.tasks);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const createTask = async (taskData: { title: string; description?: string }) => {
    setLoading(true);
    setError(null);

    try {
      const token = authHelpers.getToken();
      if (!token) {
        throw new Error('User not authenticated');
      }

      const response = await apiClient.createTask(taskData, token);
      setTasks(prev => [...prev, response.task]);
      return { success: true, task: response.task };
    } catch (err: any) {
      setError(err.message || 'Failed to create task');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const updateTask = async (id: string, taskData: Partial<Task>) => {
    setLoading(true);
    setError(null);

    try {
      const token = authHelpers.getToken();
      if (!token) {
        throw new Error('User not authenticated');
      }

      const response = await apiClient.updateTask(id, taskData, token);

      setTasks(prev =>
        prev.map(task => (task.id === id ? response.task : task))
      );

      return { success: true, task: response.task };
    } catch (err: any) {
      setError(err.message || 'Failed to update task');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (id: string) => {
    setLoading(true);
    setError(null);

    try {
      const token = authHelpers.getToken();
      if (!token) {
        throw new Error('User not authenticated');
      }

      await apiClient.deleteTask(id, token);

      setTasks(prev => prev.filter(task => task.id !== id));
      return { success: true };
    } catch (err: any) {
      setError(err.message || 'Failed to delete task');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const toggleTaskCompletion = async (id: string) => {
    setLoading(true);
    setError(null);

    try {
      const token = authHelpers.getToken();
      if (!token) {
        throw new Error('User not authenticated');
      }

      const task = tasks.find(t => t.id === id);
      if (!task) {
        throw new Error('Task not found');
      }

      const response = await apiClient.toggleTaskCompletion(
        id,
        { completed: !task.completed },
        token
      );

      setTasks(prev =>
        prev.map(task => (task.id === id ? response.task : task))
      );

      return { success: true, task: response.task };
    } catch (err: any) {
      setError(err.message || 'Failed to toggle task completion');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleTaskCompletion,
  };
};