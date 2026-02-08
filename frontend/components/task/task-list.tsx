'use client';

import React from 'react';
import { Task } from '@/types';
import { TaskCard } from '@/components/task/task-card';
import { EmptyState } from '@/components/ui/empty-state';

interface TaskListProps {
  tasks: Task[];
  onTaskToggleComplete?: (task: Task) => void;
  onTaskEdit?: (task: Task) => void;
  onTaskDelete?: (taskId: string) => void;
  loading?: boolean;
  emptyMessage?: string;
}

const TaskList = ({
  tasks,
  onTaskToggleComplete,
  onTaskEdit,
  onTaskDelete,
  loading = false,
  emptyMessage = 'No tasks found. Create your first task to get started.'
}: TaskListProps) => {
  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, index) => (
          <div
            key={index}
            className="animate-pulse border rounded-lg p-4 bg-gray-50 dark:bg-gray-700"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="h-5 w-5 rounded bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
                </div>
              </div>
              <div className="flex space-x-2">
                <div className="h-8 w-8 rounded bg-gray-300 dark:bg-gray-600"></div>
                <div className="h-8 w-8 rounded bg-gray-300 dark:bg-gray-600"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return <EmptyState message={emptyMessage} />;
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggleComplete={onTaskToggleComplete}
          onEdit={onTaskEdit}
          onDelete={onTaskDelete}
        />
      ))}
    </div>
  );
};

export { TaskList };