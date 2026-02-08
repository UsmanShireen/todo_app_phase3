'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const ErrorPage = ({ error, reset }: { error: Error; reset: () => void }) => {
  React.useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center px-4">
      <div className="max-w-md text-center">
        <div className="text-9xl font-bold text-gray-300 dark:text-gray-700 mb-4">500</div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Something Went Wrong</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          We're sorry, but something went wrong on our end. Please try again later.
        </p>
        <div className="space-y-4">
          <Button onClick={() => reset()}>
            Try Again
          </Button>
          <Link href="/">
            <Button variant="outline">
              Go Back Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;