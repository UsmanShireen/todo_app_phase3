import { LoginRequest, LoginResponse, SignupRequest, SignupResponse, LogoutRequest, LogoutResponse, CreateTaskRequest, UpdateTaskRequest, ToggleTaskCompletionRequest } from '../types/api';
import { Task } from '../types';

// Base API URL - can be configured via environment variable
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

// API utility class for handling all API requests
class ApiClient {
  private baseUrl: string;

  constructor() {
    this.baseUrl = BASE_URL;
  }

  // Helper method to get auth headers
  private getAuthHeaders(token?: string) {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
  }

  // Login API call
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await fetch(`${this.baseUrl}/auth/login`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Login failed');
    }

    return response.json();
  }

  // Signup API call
  async signup(userData: SignupRequest): Promise<SignupResponse> {
    const response = await fetch(`${this.baseUrl}/auth/signup`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Signup failed');
    }

    return response.json();
  }

  // Logout API call
  async logout(logoutData: LogoutRequest): Promise<LogoutResponse> {
    const response = await fetch(`${this.baseUrl}/auth/logout`, {
      method: 'POST',
      headers: this.getAuthHeaders(logoutData.token),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Logout failed');
    }

    return response.json();
  }

  // Get all tasks for the authenticated user
  async getTasks(token: string): Promise<{ tasks: Task[] }> {
    const response = await fetch(`${this.baseUrl}/tasks`, {
      headers: this.getAuthHeaders(token),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch tasks');
    }

    return response.json();
  }

  // Create a new task
  async createTask(taskData: CreateTaskRequest, token: string): Promise<{ task: Task }> {
    const response = await fetch(`${this.baseUrl}/tasks`, {
      method: 'POST',
      headers: this.getAuthHeaders(token),
      body: JSON.stringify(taskData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to create task');
    }

    return response.json();
  }

  // Get a specific task by ID
  async getTaskById(id: string, token: string): Promise<{ task: Task }> {
    const response = await fetch(`${this.baseUrl}/tasks/${id}`, {
      headers: this.getAuthHeaders(token),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch task');
    }

    return response.json();
  }

  // Update a specific task by ID
  async updateTask(id: string, taskData: UpdateTaskRequest, token: string): Promise<{ task: Task }> {
    const response = await fetch(`${this.baseUrl}/tasks/${id}`, {
      method: 'PUT',
      headers: this.getAuthHeaders(token),
      body: JSON.stringify(taskData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to update task');
    }

    return response.json();
  }

  // Delete a specific task by ID
  async deleteTask(id: string, token: string): Promise<{ success: boolean }> {
    const response = await fetch(`${this.baseUrl}/tasks/${id}`, {
      method: 'DELETE',
      headers: this.getAuthHeaders(token),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to delete task');
    }

    return response.json();
  }

  // Toggle task completion status
  async toggleTaskCompletion(id: string, completionData: ToggleTaskCompletionRequest, token: string): Promise<{ task: Task }> {
    const response = await fetch(`${this.baseUrl}/tasks/${id}/complete`, {
      method: 'PATCH',
      headers: this.getAuthHeaders(token),
      body: JSON.stringify(completionData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to toggle task completion');
    }

    return response.json();
  }
}

// Create a singleton instance of the API client
export const apiClient = new ApiClient();

export default apiClient;