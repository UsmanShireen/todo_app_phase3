# API Interaction Contract Specification

## Centralized API Client Concept

### Client Architecture
- Single API client module handles all backend communications
- Centralized configuration for base URLs and default headers
- Consistent error handling and retry logic across all requests
- Built-in authentication header management

### Client Responsibilities
- Request construction and serialization
- Authentication header injection
- Response parsing and error handling
- Retry logic implementation
- Loading state management
- Caching strategy implementation

## Authorization Header Expectations

### Header Format
- Authorization header follows `Bearer <jwt_token>` format
- Token retrieved from Better Auth authentication state
- Header automatically applied to all authenticated requests
- Token refreshed when necessary

### Token Management
- Client automatically retrieves valid JWT from auth provider
- Authorization header included in all protected endpoint requests
- Header omitted from public endpoints
- Automatic token refresh if expiration detected

### Authentication Failures
- 401 responses trigger token validation
- Invalid tokens result in authentication state reset
- User redirected to login flow
- Request retry after re-authentication

## Error Handling Conventions

### Error Response Format
- Consistent error structure: `{ error: string, message: string, details?: array }`
- Client parses error responses according to this structure
- User-friendly messages extracted from error responses
- Technical details logged for debugging

### Error Categories
- **Client Errors (4xx)**: User input validation, permission issues
  - Display validation feedback to user
  - Allow form resubmission after corrections
  - Log for analytics purposes

- **Server Errors (5xx)**: Backend processing issues
  - Show generic error message to user
  - Provide support contact information
  - Log technical details for investigation

- **Network Errors**: Connectivity issues
  - Show connectivity error message
  - Provide retry option
  - Cache requests for offline scenarios

### Error Presentation
- Visual error indicators in UI components
- Toast notifications for important errors
- Inline validation for form errors
- Error boundary fallbacks for critical failures

## Retry Behavior

### Retry Conditions
- Network timeouts and connectivity issues
- Server errors (5xx range)
- Temporary service unavailability
- Rate limiting responses (429)

### Retry Strategy
- Exponential backoff with maximum limits
- Maximum of 3 retry attempts by default
- Configurable retry settings per endpoint type
- User notification of retry attempts

### Retry Prevention
- Permanent errors (4xx) not retried
- Authentication failures not retried
- User cancellation stops retry process
- Critical user actions may disable auto-retry

## Request Configuration

### Default Settings
- Timeout threshold of 30 seconds for most requests
- JSON content type for request bodies
- Accept header set to application/json
- CORS configuration for cross-origin requests

### Request Types
- **GET Requests**: Caching enabled, no side effects
- **POST Requests**: Loading states, success feedback
- **PUT/PATCH Requests**: Optimistic updates, rollback on failure
- **DELETE Requests**: Confirmation dialogs, undo options

## Loading State Management

### Loading Indicators
- Per-request loading states
- Global loading indicators for critical operations
- Skeleton screens for data-heavy components
- Progress indicators for file uploads

### State Coordination
- Loading states tied to specific API calls
- Batch operations with combined loading states
- Debounced loading states to prevent flickering
- Accessible loading indicators for screen readers

## Data Transformation

### Request Serialization
- Automatic conversion of JavaScript objects to JSON
- Date formatting according to API requirements
- URL parameter encoding
- File upload preparation

### Response Processing
- JSON parsing with error handling
- Date string conversion to JavaScript Date objects
- Error response identification and handling
- Data validation against expected structures

## Caching Strategy

### Cacheable Operations
- GET requests for stable data
- User profile and settings information
- Frequently accessed reference data
- Static content that rarely changes

### Cache Management
- Time-based cache expiration
- Cache invalidation on related mutations
- Cache warming for common user journeys
- Offline cache for essential functionality

### Cache Configuration
- Per-endpoint cache duration settings
- Cache key generation from request parameters
- Conditional caching based on response headers
- Cache size limits and eviction policies