'use client';

import { useState, useEffect } from 'react';
import { authHelpers } from '@/lib/auth';
import { AuthState } from '@/types';

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    token: null,
    isLoading: true,
  });

  // Check authentication status on mount
  useEffect(() => {
    const checkAuthStatus = () => {
      const state = authHelpers.getAuthState();
      setAuthState({ ...state, isLoading: false });
    };

    // Check immediately
    checkAuthStatus();

    // Listen for storage events (in case auth state changes in another tab)
    const handleStorageChange = () => {
      checkAuthStatus();
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const login = async (email: string, password: string) => {
    setAuthState(prev => ({ ...prev, isLoading: true }));

    try {
      const { token, user } = await authHelpers.login(email, password);
      setAuthState({
        isAuthenticated: true,
        user,
        token,
        isLoading: false,
      });
      return { success: true };
    } catch (error: any) {
      setAuthState(prev => ({ ...prev, isLoading: false }));
      return { success: false, error: error.message };
    }
  };

  const signup = async (email: string, password: string) => {
    setAuthState(prev => ({ ...prev, isLoading: true }));

    try {
      const { token, user } = await authHelpers.signup(email, password);
      setAuthState({
        isAuthenticated: true,
        user,
        token,
        isLoading: false,
      });
      return { success: true };
    } catch (error: any) {
      setAuthState(prev => ({ ...prev, isLoading: false }));
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    setAuthState(prev => ({ ...prev, isLoading: true }));

    try {
      await authHelpers.logout();
      setAuthState({
        isAuthenticated: false,
        user: null,
        token: null,
        isLoading: false,
      });
      return { success: true };
    } catch (error: any) {
      setAuthState(prev => ({ ...prev, isLoading: false }));
      return { success: false, error: error.message };
    }
  };

  return {
    ...authState,
    login,
    signup,
    logout,
  };
};