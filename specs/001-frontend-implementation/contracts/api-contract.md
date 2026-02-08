# API Contract: Frontend-Backend Communication

## Authentication Endpoints

### POST /api/auth/login
- **Purpose**: Authenticate user and return JWT token
- **Request**: `{ email: string, password: string }`
- **Response**: `{ token: string, user: { id: string, email: string } }`
- **Error Response**: `{ error: string, message: string }`

### POST /api/auth/signup
- **Purpose**: Register new user and return JWT token
- **Request**: `{ email: string, password: string }`
- **Response**: `{ token: string, user: { id: string, email: string } }`
- **Error Response**: `{ error: string, message: string }`

### POST /api/auth/logout
- **Purpose**: Invalidate user session
- **Request**: `{ token: string }`
- **Response**: `{ success: true }`
- **Error Response**: `{ error: string, message: string }`

## Task Management Endpoints

### GET /api/tasks
- **Purpose**: Retrieve all tasks for authenticated user
- **Headers**: `Authorization: Bearer {token}`
- **Response**: `{ tasks: Task[] }`
- **Error Response**: `{ error: string, message: string }`

### POST /api/tasks
- **Purpose**: Create a new task for authenticated user
- **Headers**: `Authorization: Bearer {token}`
- **Request**: `{ title: string, description?: string }`
- **Response**: `{ task: Task }`
- **Error Response**: `{ error: string, message: string }`

### GET /api/tasks/{id}
- **Purpose**: Retrieve specific task by ID
- **Headers**: `Authorization: Bearer {token}`
- **Response**: `{ task: Task }`
- **Error Response**: `{ error: string, message: string }`

### PUT /api/tasks/{id}
- **Purpose**: Update specific task by ID
- **Headers**: `Authorization: Bearer {token}`
- **Request**: `{ title?: string, description?: string, completed?: boolean }`
- **Response**: `{ task: Task }`
- **Error Response**: `{ error: string, message: string }`

### DELETE /api/tasks/{id}
- **Purpose**: Delete specific task by ID
- **Headers**: `Authorization: Bearer {token}`
- **Response**: `{ success: true }`
- **Error Response**: `{ error: string, message: string }`

### PATCH /api/tasks/{id}/complete
- **Purpose**: Toggle completion status of specific task
- **Headers**: `Authorization: Bearer {token}`
- **Request**: `{ completed: boolean }`
- **Response**: `{ task: Task }`
- **Error Response**: `{ error: string, message: string }`

## Task Data Model

### Task Object
```typescript
{
  id: string,
  title: string,
  description?: string,
  completed: boolean,
  createdAt: string, // ISO date string
  updatedAt: string, // ISO date string
  completedAt?: string // ISO date string (nullable)
}
```

## Error Response Format

### Standard Error Format
```typescript
{
  error: string, // Error type (e.g., "ValidationError", "Unauthorized", "NotFoundError")
  message: string, // Human-readable error message
  details?: string[] // Additional error details (optional)
}
```

## Authorization Requirements

- Most endpoints require `Authorization: Bearer {token}` header
- Unauthorized requests return 401 status
- Invalid tokens return 401 status
- Insufficient permissions return 403 status

## Success Response Format

### Standard Success Format
```typescript
{
  success: boolean, // Always true for success responses
  data?: any, // Optional data payload
  message?: string // Optional success message
}
```

## Pagination (if applicable)

### Paginated Response Format
```typescript
{
  data: any[],
  pagination: {
    page: number,
    pageSize: number,
    total: number,
    totalPages: number
  }
}
```