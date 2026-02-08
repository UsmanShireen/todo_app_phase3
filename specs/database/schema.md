# Database Schema Specification

## Overview

The database schema uses Neon Serverless PostgreSQL with SQLModel ORM. The schema supports multi-user task management with proper relationships and constraints.

## Users Table

### Better Auth Integration
- **DB-001**: Users table managed by Better Auth
- **DB-002**: Contains authentication-related fields
- **DB-003**: Primary key: user_id (UUID)
- **DB-004**: Used for foreign key relationships in tasks table

### Users Table Structure
```sql
CREATE TABLE auth_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    email_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Tasks Table

### Table Structure
```sql
CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    user_id UUID NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE NULL
);
```

### Column Descriptions
- **id**: Auto-incrementing primary key
- **user_id**: Foreign key linking to auth_users.id
- **title**: Task title (required, max 255 chars)
- **description**: Optional task description (text field)
- **completed**: Boolean indicating completion status
- **created_at**: Timestamp when task was created
- **updated_at**: Timestamp when task was last updated
- **completed_at**: Timestamp when task was marked complete (NULL if incomplete)

## Relationships

### Foreign Key Constraints
- **FK-001**: `tasks.user_id` references `auth_users.id`
- **FK-002**: ON DELETE CASCADE - deleting user removes all their tasks
- **FK-003**: ON UPDATE CASCADE - updating user_id cascades to tasks
- **FK-004**: Enforced at database level for data integrity

### Relationship Properties
- **REL-001**: One user to many tasks (1:N relationship)
- **REL-002**: Tasks belong to exactly one user
- **REL-003**: User can have zero or more tasks
- **REL-004**: Tasks cannot exist without a user

## Indexes

### Required Indexes
- **IDX-001**: Index on `tasks.user_id` for efficient user-based queries
- **IDX-002**: Index on `tasks.completed` for filtering by completion status
- **IDX-003**: Composite index on `(user_id, created_at)` for chronological user queries
- **IDX-004**: Index on `auth_users.email` for authentication lookups

### Index Creation
```sql
-- Index for user-based task queries
CREATE INDEX idx_tasks_user_id ON tasks(user_id);

-- Index for completion status filtering
CREATE INDEX idx_tasks_completed ON tasks(completed);

-- Composite index for user tasks ordered by creation date
CREATE INDEX idx_tasks_user_created ON tasks(user_id, created_at DESC);

-- Index for email-based authentication
CREATE INDEX idx_auth_users_email ON auth_users(email);
```

## Constraints

### Primary Key Constraints
- **PK-001**: `tasks.id` is primary key with auto-increment
- **PK-002**: `auth_users.id` is primary key with UUID default

### Not Null Constraints
- **NN-001**: `tasks.user_id` cannot be NULL
- **NN-002**: `tasks.title` cannot be NULL
- **NN-003**: `auth_users.email` cannot be NULL

### Check Constraints
- **CHK-001**: `tasks.title` length between 1 and 255 characters
- **CHK-002**: `tasks.description` length maximum 1000 characters
- **CHK-003**: `auth_users.email` format validation (if supported)

### Unique Constraints
- **UNQ-001**: `auth_users.email` must be unique
- **UNQ-002**: No additional unique constraints on tasks table

## Data Types

### SQLModel Type Mapping
- **DT-001**: `SERIAL` for auto-incrementing integer IDs
- **DT-002**: `UUID` for globally unique identifiers
- **DT-003**: `VARCHAR(255)` for titles and email addresses
- **DT-004**: `TEXT` for longer descriptions
- **DT-005**: `BOOLEAN` for completion status
- **DT-006**: `TIMESTAMP WITH TIME ZONE` for temporal data

## Security Considerations

### Data Isolation
- **SEC-001**: User data isolated by user_id foreign key
- **SEC-002**: All queries must include user_id WHERE clause
- **SEC-003**: Row Level Security (RLS) considerations for enhanced security
- **SEC-004**: No direct access to other users' tasks possible

### Audit Trail
- **AUD-001**: `created_at` and `updated_at` for tracking changes
- **AUD-002**: `completed_at` for tracking task completion timing
- **AUD-003**: No deletion of records (soft delete alternative if needed)