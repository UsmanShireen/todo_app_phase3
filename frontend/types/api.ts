// API Response types based on the contract
export interface ApiResponse<T = any> {
  success?: boolean;
  data?: T;
  message?: string;
}

// Error response type based on the contract
export interface ApiErrorResponse {
  error: string;
  message: string;
  details?: string[];
}

// Login request type
export interface LoginRequest {
  email: string;
  password: string;
}

// Login response type
export interface LoginResponse {
  token: string;
  user: {
    id: string;
    email: string;
  };
}

// Signup request type
export interface SignupRequest {
  email: string;
  password: string;
}

// Signup response type
export interface SignupResponse {
  token: string;
  user: {
    id: string;
    email: string;
  };
}

// Logout request type
export interface LogoutRequest {
  token: string;
}

// Logout response type
export interface LogoutResponse {
  success: true;
}

// Task creation request type
export interface CreateTaskRequest {
  title: string;
  description?: string;
}

// Task update request type
export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  completed?: boolean;
}

// Task toggle completion request type
export interface ToggleTaskCompletionRequest {
  completed: boolean;
}

// Generic paginated response type
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}