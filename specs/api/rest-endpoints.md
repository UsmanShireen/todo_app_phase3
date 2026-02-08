# REST API Endpoints Specification

## Base Configuration

### Base URL
- **API-001**: Base URL: `http://localhost:8000/api` (development)
- **API-002**: Base URL: `https://api.yourdomain.com/api` (production)
- **API-003**: All endpoints use HTTPS in production
- **API-004**: JSON content type for all requests/responses

### Global Headers
- **GH-001**: `Content-Type: application/json` for all requests
- **GH-002**: `Authorization: Bearer <jwt_token>` for authenticated endpoints
- **GH-003**: `Accept: application/json` for all requests
- **GH-004**: Response content type: `application/json`

## Authentication Requirement

### JWT Authorization
- **AUTH-001**: All task-related endpoints require valid JWT token
- **AUTH-002**: Token must be passed in Authorization header
- **AUTH-003**: Backend verifies token signature and validity
- **AUTH-004**: Invalid tokens return 401 Unauthorized

## Endpoint Definitions

### GET /api/{user_id}/tasks
- **Description**: Retrieve all tasks for the authenticated user
- **Method**: GET
- **Path Parameters**: `user_id` (extracted from JWT, validated against token)
- **Headers**: `Authorization: Bearer <jwt_token>`
- **Request Body**: None
- **Success Response**:
  - Status: 200 OK
  - Body: Array of task objects
  - Example: `[{id: 1, title: "Sample task", ...}]`
- **Error Responses**:
  - 401: Unauthorized (invalid/missing token)
  - 403: Forbidden (user_id mismatch)
  - 500: Internal Server Error

### POST /api/{user_id}/tasks
- **Description**: Create a new task for the authenticated user
- **Method**: POST
- **Path Parameters**: `user_id` (extracted from JWT, validated against token)
- **Headers**: `Authorization: Bearer <jwt_token>`
- **Request Body**:
  - `title`: String (required, 1-255 chars)
  - `description`: String (optional, max 1000 chars)
- **Success Response**:
  - Status: 201 Created
  - Body: Created task object
  - Example: `{id: 1, title: "New task", completed: false, ...}`
- **Error Responses**:
  - 400: Bad Request (validation errors)
  - 401: Unauthorized (invalid/missing token)
  - 403: Forbidden (user_id mismatch)
  - 500: Internal Server Error

### GET /api/{user_id}/tasks/{id}
- **Description**: Retrieve a specific task by ID for the authenticated user
- **Method**: GET
- **Path Parameters**:
  - `user_id` (extracted from JWT, validated against token)
  - `id` (task ID)
- **Headers**: `Authorization: Bearer <jwt_token>`
- **Request Body**: None
- **Success Response**:
  - Status: 200 OK
  - Body: Task object
  - Example: `{id: 1, title: "Sample task", completed: false, ...}`
- **Error Responses**:
  - 401: Unauthorized (invalid/missing token)
  - 403: Forbidden (user_id mismatch or task not owned)
  - 404: Not Found (task doesn't exist)
  - 500: Internal Server Error

### PUT /api/{user_id}/tasks/{id}
- **Description**: Update a specific task for the authenticated user
- **Method**: PUT
- **Path Parameters**:
  - `user_id` (extracted from JWT, validated against token)
  - `id` (task ID)
- **Headers**: `Authorization: Bearer <jwt_token>`
- **Request Body**:
  - `title`: String (optional, 1-255 chars)
  - `description`: String (optional, max 1000 chars)
- **Success Response**:
  - Status: 200 OK
  - Body: Updated task object
- **Error Responses**:
  - 400: Bad Request (validation errors)
  - 401: Unauthorized (invalid/missing token)
  - 403: Forbidden (user_id mismatch or task not owned)
  - 404: Not Found (task doesn't exist)
  - 500: Internal Server Error

### DELETE /api/{user_id}/tasks/{id}
- **Description**: Delete a specific task for the authenticated user
- **Method**: DELETE
- **Path Parameters**:
  - `user_id` (extracted from JWT, validated against token)
  - `id` (task ID)
- **Headers**: `Authorization: Bearer <jwt_token>`
- **Request Body**: None
- **Success Response**:
  - Status: 204 No Content
  - Body: Empty
- **Error Responses**:
  - 401: Unauthorized (invalid/missing token)
  - 403: Forbidden (user_id mismatch or task not owned)
  - 404: Not Found (task doesn't exist)
  - 500: Internal Server Error

### PATCH /api/{user_id}/tasks/{id}/complete
- **Description**: Toggle completion status of a specific task
- **Method**: PATCH
- **Path Parameters**:
  - `user_id` (extracted from JWT, validated against token)
  - `id` (task ID)
- **Headers**: `Authorization: Bearer <jwt_token>`
- **Request Body**:
  - `completed`: Boolean (required)
- **Success Response**:
  - Status: 200 OK
  - Body: Updated task object with new completion status
- **Error Responses**:
  - 400: Bad Request (invalid completed value)
  - 401: Unauthorized (invalid/missing token)
  - 403: Forbidden (user_id mismatch or task not owned)
  - 404: Not Found (task doesn't exist)
  - 500: Internal Server Error

## Error Handling

### Standard Error Format
- **ERR-001**: All error responses follow consistent format
- **ERR-002**: Error body includes: `error`, `message`, `details` (optional)
- **Example**:
```json
{
  "error": "ValidationError",
  "message": "Title is required",
  "details": ["Field 'title' is required"]
}
```

### HTTP Status Codes
- **SC-001**: 200: Success for GET, PUT, PATCH operations
- **SC-002**: 201: Created for POST operations
- **SC-003**: 204: No Content for DELETE operations
- **SC-004**: 400: Bad Request for validation errors
- **SC-005**: 401: Unauthorized for auth failures
- **SC-006**: 403: Forbidden for permission issues
- **SC-007**: 404: Not Found for missing resources
- **SC-008**: 500: Internal Server Error for unexpected errors

## Security Requirements

### User Isolation
- **SEC-001**: All endpoints validate user_id from JWT against path/user context
- **SEC-002**: Users cannot access other users' tasks
- **SEC-003**: Database queries filtered by authenticated user's ID
- **SEC-004**: 403 Forbidden returned for unauthorized access attempts