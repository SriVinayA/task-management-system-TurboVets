# 📚 API Documentation

## Authentication Endpoints

### POST /api/auth/login
Login with email and password.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "roles": [...]
  }
}
```

### POST /api/auth/register
Register a new user account.

**Request:**
```json
{
  "email": "newuser@example.com",
  "password": "password123",
  "firstName": "Jane",
  "lastName": "Smith"
}
```

## Task Management Endpoints

### GET /api/tasks
Retrieve tasks based on user permissions.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
[
  {
    "id": "uuid",
    "title": "Complete project documentation",
    "description": "Write comprehensive docs",
    "status": "todo",
    "priority": "high",
    "dueDate": "2024-01-15",
    "assignedTo": {...},
    "createdBy": {...},
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  }
]
```

### POST /api/tasks
Create a new task.

**Request:**
```json
{
  "title": "New task",
  "description": "Task description",
  "priority": "medium",
  "dueDate": "2024-01-20",
  "assignedToId": "user-uuid"
}
```

### PATCH /api/tasks/:id
Update an existing task.

### DELETE /api/tasks/:id
Soft delete a task.

### GET /api/tasks/stats
Get task statistics for dashboard.

## User Management Endpoints (Admin/Manager only)

### GET /api/users
List all users.

### POST /api/users/:id/roles
Assign role to user.

### POST /api/users/:id/toggle-status
Enable/disable user account.
