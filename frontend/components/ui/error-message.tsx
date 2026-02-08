'use client';

import React from 'react';
import { cn } from '@/lib/utils';

// Define error message props
export interface ErrorMessageProps {
  message: string;
  className?: string;
  id?: string;
}

// ErrorMessage component
const ErrorMessage = ({ message, className, id }: ErrorMessageProps) => {
  return (
    <div
      id={id}
      role="alert"
      className={cn(
        'rounded-md bg-destructive/10 p-4 mb-4 text-sm text-destructive dark:text-destructive',
        className
      )}
    >
      <div className="flex items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 mr-2"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
            clipRule="evenodd"
          />
        </svg>
        <span className="font-medium">{message}</span>
      </div>
    </div>
  );
};

export { ErrorMessage };