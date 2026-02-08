import { ReactElement } from 'react';
import { authHelpers } from './auth';

/**
 * Higher-order function that wraps a page component to protect it from unauthenticated access
 * This is typically used in Next.js server components
 */
export const withAuthGuard = (component: () => ReactElement) => {
  return async () => {
    const isAuthenticated = authHelpers.isAuthenticated();

    if (!isAuthenticated) {
      // Redirect to login page if not authenticated
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      } else {
        // For server-side rendering, use Next.js redirect
        const { redirect } = await import('next/navigation');
        redirect('/login');
      }
      return null;
    }

    return component();
  };
};

/**
 * Function to check authentication status before performing an action
 * Can be used in client components
 */
export const checkAuthAndRedirect = async (redirectPath: string = '/login'): Promise<boolean> => {
  const isAuthenticated = authHelpers.isAuthenticated();

  if (!isAuthenticated) {
    if (typeof window !== 'undefined') {
      window.location.href = redirectPath;
    }
    return false;
  }

  return true;
};

/**
 * Function to validate if the user has specific permissions
 * Can be extended to handle role-based access control
 */
export const hasPermission = (requiredPermissions: string[]): boolean => {
  // In a basic implementation, we'll just check if the user is authenticated
  // This can be extended to check specific roles/permissions
  const isAuthenticated = authHelpers.isAuthenticated();

  if (!isAuthenticated) {
    return false;
  }

  // Here you could add logic to check specific permissions
  // For example, by getting user roles from auth state
  return true;
};

/**
 * Middleware-style function to protect API routes
 * This would be used in Next.js API routes
 */
export const protectApiRoute = async (req: any, res: any) => {
  const token = req.headers.authorization?.split(' ')[1]; // Bearer token

  if (!token) {
    res.status(401).json({ error: 'Unauthorized', message: 'No token provided' });
    return false;
  }

  try {
    // In a real implementation, you would verify the JWT token
    // For now, we'll just check if the token exists and is valid format
    const isValidToken = typeof token === 'string' && token.length > 0;

    if (!isValidToken) {
      res.status(401).json({ error: 'Unauthorized', message: 'Invalid token' });
      return false;
    }

    return true;
  } catch (error) {
    res.status(401).json({ error: 'Unauthorized', message: 'Token verification failed' });
    return false;
  }
};