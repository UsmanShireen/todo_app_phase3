# Data Model: Frontend Implementation

## Task Entity
- **Fields**:
  - id: string (unique identifier)
  - title: string (required, 1-255 characters)
  - description: string (optional, max 1000 characters)
  - completed: boolean (default: false)
  - createdAt: Date (timestamp)
  - updatedAt: Date (timestamp)
  - completedAt: Date (nullable, timestamp when completed)
- **Validation rules**: Title is required and must be 1-255 characters, description max 1000 characters
- **State transitions**: incomplete → complete (set completed=true, record completedAt), complete → incomplete (set completed=false, clear completedAt)

## User Entity
- **Fields**:
  - id: string (unique identifier from Better Auth)
  - email: string (unique, required)
  - emailVerified: boolean (default: false)
  - createdAt: Date (timestamp)
  - updatedAt: Date (timestamp)
- **Validation rules**: Email must be valid format and unique
- **State transitions**: unverified → verified (when email is confirmed)

## Authentication State
- **Fields**:
  - isAuthenticated: boolean (default: false)
  - user: User object (nullable, populated when authenticated)
  - token: string (nullable, JWT token when authenticated)
  - isLoading: boolean (default: false, for auth operations)
- **Validation rules**: When authenticated, user object and token must be present
- **State transitions**: unauthenticated → authenticated (login/signup successful), authenticated → unauthenticated (logout or token expiry)

## Form State
- **Fields**:
  - isSubmitting: boolean (default: false)
  - errors: Record<string, string[]> (field-specific errors)
  - isValid: boolean (computed based on errors)
  - touched: Record<string, boolean> (tracking which fields have been interacted with)
- **Validation rules**: isValid is false when errors exist
- **State transitions**: idle → submitting (form submitted), submitting → idle (submission complete)

## UI State
- **Fields**:
  - currentPage: string (current route)
  - loadingStates: Record<string, boolean> (loading states for different operations)
  - errorMessages: string[] (displayable error messages)
  - successMessages: string[] (displayable success messages)
  - showModal: boolean (controls modal visibility)
- **Validation rules**: Only one type of message (error/success) should be displayed at a time
- **State transitions**: Various transitions based on user interactions and API responses