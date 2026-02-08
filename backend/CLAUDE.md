# Backend Development Guidelines

This file defines the specific rules and requirements for backend development in the Hackathon Todo – Phase II project.

## Technology Stack

### Framework Requirements
- Use FastAPI as the primary web framework
- Implement Pydantic models for request/response validation
- Use SQLAlchemy with SQLModel for database interactions
- Implement proper middleware for cross-cutting concerns
- Follow FastAPI's async-first approach where appropriate

### Database Integration
- Use SQLModel for ORM operations
- Implement proper connection pooling
- Use async database drivers when available
- Implement transaction management for complex operations
- Follow database indexing best practices

## Authentication Implementation

### JWT Verification Requirements
- Verify JWT tokens using the same algorithm as Better Auth
- Validate token signature using shared secret
- Check token expiration (exp claim)
- Extract user_id from token payload
- Return 401 Unauthorized for invalid tokens

### Token Validation Middleware
- Implement authentication middleware for protected endpoints
- Validate JWT in Authorization header
- Attach user information to request context
- Handle token refresh if implemented
- Log authentication failures appropriately

### User Isolation Enforcement
- Verify user_id from JWT matches requested resource
- Filter database queries by authenticated user's ID
- Return 403 Forbidden for unauthorized access attempts
- Implement row-level security where possible
- Log access violation attempts

## API Design Standards

### REST API Conventions
- Follow REST principles for resource-based design
- Use appropriate HTTP methods (GET, POST, PUT, PATCH, DELETE)
- Implement proper status codes
- Use consistent naming conventions
- Follow JSON API standards where applicable

### Error Handling
- Implement consistent error response format
- Use appropriate HTTP status codes
- Provide meaningful error messages
- Log errors for debugging purposes
- Don't expose internal details to clients

### Request/Response Validation
- Use Pydantic models for input validation
- Validate all incoming data
- Implement custom validators for complex validation
- Return 400 Bad Request for validation errors
- Sanitize inputs to prevent injection attacks

## Database Access Patterns

### SQLModel Usage
- Define models using SQLModel classes
- Implement proper relationships between models
- Use proper typing for all model fields
- Implement proper constraints and indexes
- Follow database normalization principles

### Query Optimization
- Use eager loading to prevent N+1 queries
- Implement proper indexing strategies
- Use pagination for large datasets
- Optimize complex queries with raw SQL if needed
- Monitor query performance regularly

### Transaction Management
- Use transactions for multi-step operations
- Implement proper rollback procedures
- Handle deadlocks appropriately
- Keep transactions as short as possible
- Use appropriate isolation levels

## Security Requirements

### API Security
- Implement rate limiting to prevent abuse
- Validate Content-Type headers
- Sanitize all user inputs
- Prevent SQL injection with parameterized queries
- Implement proper CORS configuration

### Data Protection
- Encrypt sensitive data at rest when required
- Use HTTPS for all API communications
- Implement proper access logging
- Mask sensitive information in logs
- Follow data retention policies

### Authentication Security
- Use strong JWT signing algorithms (HS256 minimum)
- Implement proper token expiration
- Consider refresh token mechanisms
- Secure token storage and transmission
- Implement account lockout for brute force attempts

## Performance Considerations

### API Performance
- Optimize database queries
- Implement caching for expensive operations
- Use async/await appropriately
- Monitor API response times
- Implement proper pagination

### Resource Management
- Close database connections properly
- Handle file uploads efficiently
- Implement proper memory management
- Monitor resource usage
- Implement circuit breakers for external services

## Monitoring and Logging

### Application Logging
- Implement structured logging
- Log important events and errors
- Include request IDs for correlation
- Don't log sensitive information
- Configure appropriate log levels

### Health Checks
- Implement health check endpoints
- Monitor database connectivity
- Check external service dependencies
- Implement readiness/liveness probes
- Monitor application performance metrics