'use client';

import React from 'react';
import { Button, ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Secondary button variant
const SecondaryButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'outline', ...props }, ref) => {
    return (
      <Button
        className={cn(
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',
          className
        )}
        ref={ref}
        variant={variant}
        {...props}
      />
    );
  }
);
SecondaryButton.displayName = 'SecondaryButton';

export { SecondaryButton };