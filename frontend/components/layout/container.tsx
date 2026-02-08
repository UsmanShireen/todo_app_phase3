'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
}

const Container = ({ children, className, maxWidth = '2xl' }: ContainerProps) => {
  const maxWidthClass = `max-w-${maxWidth}`;

  return (
    <div className={cn(`mx-auto w-full px-4 sm:px-6 lg:px-8 ${maxWidthClass}`, className)}>
      {children}
    </div>
  );
};

export default Container;