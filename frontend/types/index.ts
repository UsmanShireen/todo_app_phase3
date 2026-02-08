// User type based on the data model
export interface User {
  id: string;
  email: string;
  emailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Task type based on the data model
export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

// Authentication state type
export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  isLoading: boolean;
}

// Form state type
export interface FormState {
  isSubmitting: boolean;
  errors: Record<string, string[]>;
  isValid: boolean;
  touched: Record<string, boolean>;
}

// UI state type
export interface UIState {
  currentPage: string;
  loadingStates: Record<string, boolean>;
  errorMessages: string[];
  successMessages: string[];
  showModal: boolean;
}