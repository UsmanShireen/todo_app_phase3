'use client';

import React from 'react';
import { LoginForm } from '@/components/auth/login-form';
import Link from 'next/link';

const LoginPage = () => {
  const handleLoginSuccess = () => {
    // Redirect to dashboard on successful login
    window.location.href = '/dashboard';
  };

  const handleSwitchToSignup = () => {
    // Switch to signup page
    window.location.href = '/signup';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">
          Sign in to your account
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-300">
          Or{' '}
          <Link
            href="/signup"
            className="font-medium text-blue-600 hover:text-blue-500"
          >
            create a new account
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white dark:bg-gray-800 py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <LoginForm
            onLoginSuccess={handleLoginSuccess}
            onSwitchToSignup={handleSwitchToSignup}
          />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;