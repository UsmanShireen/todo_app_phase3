import { AuthState, User } from '../types';
import { apiClient } from './api';

// Store token in localStorage (for demo purposes - in production, consider using secure httpOnly cookies)
const TOKEN_KEY = 'todo_app_auth_token';
const USER_KEY = 'todo_app_user';

// Authentication helper functions
export const authHelpers = {
  // Save authentication data to storage
  saveAuthData: (token: string, user: User) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    }
  },

  // Get token from storage
  getToken: (): string | null => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(TOKEN_KEY);
    }
    return null;
  },

  // Get user from storage
  getUser: (): User | null => {
    if (typeof window !== 'undefined') {
      const userStr = localStorage.getItem(USER_KEY);
      if (userStr) {
        try {
          return JSON.parse(userStr);
        } catch (error) {
          console.error('Error parsing user data:', error);
          return null;
        }
      }
    }
    return null;
  },

  // Remove authentication data from storage
  clearAuthData: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    }
  },

  // Check if user is authenticated
  isAuthenticated: (): boolean => {
    const token = authHelpers.getToken();
    const user = authHelpers.getUser();

    return !!(token && user);
  },

  // Refresh auth state from storage
  getAuthState: (): AuthState => {
    const token = authHelpers.getToken();
    const user = authHelpers.getUser();

    return {
      isAuthenticated: !!token && !!user,
      user: user,
      token: token,
      isLoading: false,
    };
  },

  // Login function
  login: async (email: string, password: string): Promise<{ token: string; user: User }> => {
    try {
      const response = await apiClient.login({ email, password });

      // Save the received token and user data
      authHelpers.saveAuthData(response.token, response.user as unknown as User);

      return {
        token: response.token,
        user: response.user as unknown as User,
      };
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  },

  // Signup function
  signup: async (email: string, password: string): Promise<{ token: string; user: User }> => {
    try {
      const response = await apiClient.signup({ email, password });

      // Save the received token and user data
      authHelpers.saveAuthData(response.token, response.user as unknown as User);

      return {
        token: response.token,
        user: response.user as unknown as User,
      };
    } catch (error) {
      console.error('Signup failed:', error);
      throw error;
    }
  },

  // Logout function
  logout: async (): Promise<void> => {
    try {
      const token = authHelpers.getToken();
      if (token) {
        await apiClient.logout({ token });
      }
    } catch (error) {
      console.error('Logout error (proceeding with local cleanup):', error);
    } finally {
      // Clear local storage regardless of API call success
      authHelpers.clearAuthData();
    }
  },
};