# Task CRUD Feature Specification

## User Stories

### As a Registered User
- **US-001**: I want to create new tasks so that I can track my work
- **US-002**: I want to view my tasks so that I can see what I need to do
- **US-003**: I want to update my tasks so that I can modify details as needed
- **US-004**: I want to mark tasks as complete/incomplete so that I can track progress
- **US-005**: I want to delete tasks so that I can remove outdated items

## Acceptance Criteria

### Create Task (POST)
- **AC-001**: User can create a new task with title and optional description
- **AC-002**: Created task is associated with the authenticated user's account
- **AC-003**: Task is initially marked as incomplete
- **AC-004**: System returns the created task with all details and ID
- **AC-005**: User receives appropriate feedback upon successful creation

### Read Tasks (GET)
- **AC-006**: User can view all their tasks in a list format
- **AC-007**: Only tasks belonging to the authenticated user are returned
- **AC-008**: Tasks are sorted by creation date (newest first) by default
- **AC-009**: System returns task ID, title, description, completion status, and timestamps

### Update Task (PUT/PATCH)
- **AC-010**: User can update task title and description
- **AC-011**: User can toggle task completion status
- **AC-012**: Only the task owner can modify the task
- **AC-013**: System returns updated task details

### Delete Task (DELETE)
- **AC-014**: User can delete their own tasks
- **AC-015**: Only the task owner can delete the task
- **AC-016**: System confirms successful deletion

## Validation Rules

### Task Creation Validation
- **VR-001**: Title is required and must be 1-255 characters
- **VR-002**: Description is optional and limited to 1000 characters
- **VR-003**: User must be authenticated to create tasks
- **VR-004**: Title cannot be empty or whitespace only

### Task Update Validation
- **VR-005**: Updated title must be 1-255 characters if provided
- **VR-006**: Updated description must be ≤1000 characters if provided
- **VR-007**: User must be the task owner to update
- **VR-008**: Cannot modify another user's task

### Task Deletion Validation
- **VR-009**: User must be the task owner to delete
- **VR-010**: Task must exist to be deleted
- **VR-011**: System prevents deletion of non-existent tasks

## Task Ownership Enforcement

### User Isolation Rules
- **IS-001**: Each task is associated with a specific user_id
- **IS-002**: Users can only access, modify, or delete their own tasks
- **IS-003**: API endpoints filter results by authenticated user's user_id
- **IS-004**: Database queries include user_id WHERE clause for security
- **IS-005**: Unauthorized access attempts return 403 Forbidden

### Implementation Requirements
- **IR-001**: Backend validates user_id from JWT against task's user_id
- **IR-002**: Database constraints enforce referential integrity
- **IR-003**: API responses only include user's own tasks
- **IR-004**: Authentication middleware runs before business logic

## Completion Toggle Behavior

### Toggle Mechanism
- **TB-001**: Tasks can be marked complete (true) or incomplete (false)
- **TB-002**: Toggle action switches current completion status
- **TB-003**: Completion timestamp is recorded when marked complete
- **TB-004**: No completion timestamp when marked incomplete

### State Transitions
- **ST-001**: Incomplete → Complete: Set completed=true, record completed_at
- **ST-002**: Complete → Incomplete: Set completed=false, clear completed_at
- **ST-003**: Only the task owner can toggle completion status
- **ST-004**: Successful toggle returns updated task with new status