# Architecture Specification

## System Architecture Overview

The Hackathon Todo application follows a three-tier architecture:

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   Database      │
│   (Next.js)     │◄──►│   (FastAPI)     │◄──►│   (PostgreSQL)  │
│                 │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Component Interactions

### Frontend ↔ Backend
- Communication via REST API using HTTP/HTTPS
- JWT tokens passed in Authorization header
- JSON data format for requests and responses
- CORS configured for secure cross-origin requests

### Backend ↔ Database
- SQLModel ORM for database interactions
- Connection pooling for efficient database usage
- Prepared statements to prevent SQL injection
- Transaction management for data integrity

## Authentication Flow

### JWT-Based Authentication
1. User authenticates via Better Auth on frontend
2. Better Auth generates JWT token with user claims
3. Frontend stores JWT securely (localStorage/sessionStorage)
4. Frontend sends JWT in Authorization header for protected API calls
5. Backend verifies JWT signature using shared secret
6. Backend extracts user_id from JWT payload
7. Backend enforces user data isolation based on user_id

### Stateless Design
- Backend does not store session state
- Each API request includes complete authentication context
- JWT tokens contain necessary user information
- Scalable design supporting horizontal scaling

## Separation of Concerns

### Frontend Responsibilities
- User interface rendering and interaction
- Form validation and user experience
- API communication and error handling
- Local state management
- JWT token storage and transmission

### Backend Responsibilities
- Business logic implementation
- Data validation and processing
- Database operations
- Authentication token verification
- User data isolation enforcement
- API response formatting

### Database Responsibilities
- Data storage and retrieval
- Data integrity enforcement
- Indexing for performance
- Relationship management
- Constraint validation

## Security Considerations

### Data Isolation
- All API endpoints enforce user_id based filtering
- Database queries include user_id WHERE clauses
- Cross-user data access prevention

### Token Security
- JWT tokens signed with strong algorithm (HS256/RS256)
- Token expiration configured appropriately
- Secure token storage and transmission
- Token refresh mechanisms if needed

### API Protection
- All sensitive endpoints require valid JWT
- Rate limiting to prevent abuse
- Input validation and sanitization
- Proper error message handling