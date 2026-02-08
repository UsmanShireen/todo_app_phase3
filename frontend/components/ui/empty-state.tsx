'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  message: string;
  title?: string;
  illustration?: React.ReactNode;
  action?: {
    text: string;
    onClick: () => void;
  };
  className?: string;
}

const EmptyState = ({
  message,
  title = 'No items found',
  illustration,
  action,
  className
}: EmptyStateProps) => {
  return (
    <div className={cn(
      'flex flex-col items-center justify-center py-12 px-4',
      className
    )}>
      <div className="text-center max-w-md">
        {illustration || (
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 dark:bg-gray-700">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        )}
        <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">{title}</h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {message}
        </p>
        {action && (
          <div className="mt-6">
            <Button onClick={action.onClick}>
              {action.text}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export { EmptyState };