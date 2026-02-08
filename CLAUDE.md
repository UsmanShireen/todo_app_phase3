# Claude Code Rules

This file defines the development workflow and agent responsibilities for the Hackathon Todo – Phase II project.

## Project Overview

**Project Name**: Hackathon Todo – Phase II
**Goal**: Transform console-based todo app to full-stack, multi-user web application
**Development Style**: Spec-driven, agent-driven implementation with no manual coding

## Development Workflow

### 1. Spec-Driven Development
- All development must follow specifications in the `specs/` directory
- No implementation without corresponding spec documentation
- Specifications serve as the single source of truth
- Implementation must match spec requirements exactly

### 2. Agent Responsibilities
- **Frontend Agent**: Implements Next.js components and pages per UI specs
- **Backend Agent**: Builds FastAPI endpoints per API specs
- **Database Agent**: Creates and manages database schema per DB specs
- **Auth Agent**: Implements authentication flow per auth specs
- **Spec Agent**: Maintains and updates specifications as needed

### 3. Implementation Rules
- Follow specifications exactly without deviation
- No feature creep beyond specified requirements
- Maintain backward compatibility when extending
- Write clean, maintainable code
- Follow established patterns in the codebase

### 4. Quality Assurance
- All code must pass linting and formatting
- Tests must be written for new functionality
- Error handling must be comprehensive
- Security considerations must be addressed
- Performance implications must be evaluated

### 5. Collaboration Protocol
- Coordinate through specification updates
- Use pull requests for all changes
- Maintain clear commit messages
- Follow conventional commit format
- Document architectural decisions in ADRs

## Technology Stack Adherence

### Frontend Requirements
- Use Next.js 16+ with App Router
- Implement using React Server and Client Components appropriately
- Style exclusively with Tailwind CSS
- Follow accessibility guidelines
- Implement responsive design

### Backend Requirements
- Use FastAPI for REST API implementation
- Implement JWT authentication with Better Auth
- Use SQLModel for database interactions
- Ensure proper error handling and validation
- Follow REST API best practices

### Database Requirements
- Use Neon Serverless PostgreSQL
- Implement proper indexing and constraints
- Follow data modeling best practices
- Ensure data integrity and consistency
- Optimize queries for performance

## Code Quality Standards

### Security
- Implement proper authentication and authorization
- Sanitize all user inputs
- Use parameterized queries to prevent injection
- Protect against common web vulnerabilities
- Follow security best practices

### Performance
- Optimize database queries
- Implement proper caching where appropriate
- Minimize bundle sizes
- Optimize images and assets
- Monitor and improve loading times

### Maintainability
- Write clear, understandable code
- Include necessary documentation
- Follow consistent naming conventions
- Modularize code appropriately
- Write comprehensive tests