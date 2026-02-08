'use client';

import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface TooltipProps {
  children: React.ReactNode;
  content: React.ReactNode;
  position?: 'top' | 'right' | 'bottom' | 'left';
  delay?: number;
  className?: string;
}

const Tooltip = ({ children, content, position = 'top', delay = 0, className }: TooltipProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLSpanElement>(null);
  let timeoutId: NodeJS.Timeout;

  const showTooltip = () => {
    timeoutId = setTimeout(() => {
      setIsVisible(true);
    }, delay);
  };

  const hideTooltip = () => {
    clearTimeout(timeoutId);
    setIsVisible(false);
  };

  // Handle clicks outside the tooltip to close it
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        tooltipRef.current &&
        !tooltipRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setIsVisible(false);
      }
    };

    if (isVisible) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isVisible]);

  // Position calculation
  const getPositionStyles = () => {
    if (!triggerRef.current || !tooltipRef.current) return {};

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const tooltipRect = tooltipRef.current.getBoundingClientRect();
    const scrollX = window.scrollX;
    const scrollY = window.scrollY;

    switch (position) {
      case 'top':
        return {
          left: `${triggerRect.left + scrollX + (triggerRect.width - tooltipRect.width) / 2}px`,
          top: `${triggerRect.top + scrollY - tooltipRect.height - 8}px`,
        };
      case 'right':
        return {
          left: `${triggerRect.right + scrollX + 8}px`,
          top: `${triggerRect.top + scrollY + (triggerRect.height - tooltipRect.height) / 2}px`,
        };
      case 'bottom':
        return {
          left: `${triggerRect.left + scrollX + (triggerRect.width - tooltipRect.width) / 2}px`,
          top: `${triggerRect.bottom + scrollY + 8}px`,
        };
      case 'left':
        return {
          left: `${triggerRect.left + scrollX - tooltipRect.width - 8}px`,
          top: `${triggerRect.top + scrollY + (triggerRect.height - tooltipRect.height) / 2}px`,
        };
      default:
        return {};
    }
  };

  return (
    <span
      ref={triggerRef}
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
      onFocus={showTooltip}
      onBlur={hideTooltip}
      className="relative inline-block"
    >
      {children}
      {isVisible && (
        <div
          ref={tooltipRef}
          className={cn(
            'fixed z-50 px-3 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg shadow-sm dark:bg-gray-700 max-w-xs break-words',
            position === 'top' && '-translate-x-1/2 translate-y-0',
            position === 'right' && '-translate-x-0 -translate-y-1/2',
            position === 'bottom' && '-translate-x-1/2 -translate-y-0',
            position === 'left' && 'translate-x-0 -translate-y-1/2',
            className
          )}
          style={getPositionStyles()}
        >
          {content}
          <div
            className={cn(
              'absolute inline-block w-4 h-4 bg-gray-900 dark:bg-gray-700 rotate-45',
              position === 'top' && 'bottom-[-4px] left-1/2 -translate-x-1/2',
              position === 'right' && 'top-1/2 left-[-4px] -translate-y-1/2',
              position === 'bottom' && 'top-[-4px] left-1/2 -translate-x-1/2',
              position === 'left' && 'top-1/2 right-[-4px] -translate-y-1/2'
            )}
          />
        </div>
      )}
    </span>
  );
};

export { Tooltip };