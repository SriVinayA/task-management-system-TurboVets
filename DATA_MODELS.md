# 🗄️ Data Models & Access Control Design

## Database Entities

### User Entity
```typescript
interface User {
  id: string;               // UUID primary key
  email: string;            // Unique email address
  firstName: string;        // User's first name
  lastName: string;         // User's last name
  password: string;         // Hashed password (bcrypt)
  isActive: boolean;        // Account status
  roles: Role[];           // Associated roles
  assignedTasks: Task[];   // Tasks assigned to user
  createdTasks: Task[];    // Tasks created by user
  createdAt: Date;         // Registration timestamp
  updatedAt: Date;         // Last update timestamp
}
```

### Role Entity
```typescript
interface Role {
  id: string;               // UUID primary key
  name: string;             // Display name (e.g., "Administrator")
  type: RoleType;          // Enum: admin, manager, user
  description: string;      // Role description
  users: User[];           // Users with this role
  permissions: Permission[]; // Role permissions
  createdAt: Date;
  updatedAt: Date;
}

enum RoleType {
  ADMIN = 'admin',
  MANAGER = 'manager',
  USER = 'user'
}
```

### Permission Entity
```typescript
interface Permission {
  id: string;               // UUID primary key
  action: PermissionAction; // What action is allowed
  resource: PermissionResource; // What resource it applies to
  conditions?: string;      // JSON conditions (future use)
  role: Role;              // Associated role
  createdAt: Date;
  updatedAt: Date;
}

enum PermissionAction {
  CREATE = 'create',
  READ = 'read',
  UPDATE = 'update',
  DELETE = 'delete',
  ASSIGN = 'assign',
  MANAGE = 'manage'
}

enum PermissionResource {
  TASK = 'task',
  USER = 'user',
  ROLE = 'role',
  ORGANIZATION = 'organization'
}
```

### Task Entity
```typescript
interface Task {
  id: string;               // UUID primary key
  title: string;            // Task title
  description?: string;     // Optional description
  status: TaskStatus;       // Current status
  priority: TaskPriority;   // Priority level
  dueDate?: Date;          // Optional due date
  assignedTo?: User;       // Assigned user (optional)
  createdBy: User;         // Task creator
  isDeleted: boolean;      // Soft delete flag
  createdAt: Date;
  updatedAt: Date;
}

enum TaskStatus {
  TODO = 'todo',
  IN_PROGRESS = 'in_progress',
  IN_REVIEW = 'in_review',
  DONE = 'done'
}

enum TaskPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent'
}
```

## Database Relationships

```
Users ←→ Roles (Many-to-Many via user_roles table)
  └── user_id, role_id

Roles → Permissions (One-to-Many)
  └── role_id in permissions table

Users → Tasks (One-to-Many as creator)
  └── created_by_id in tasks table

Users → Tasks (One-to-Many as assignee)
  └── assigned_to_id in tasks table
```

## Access Control Design

### Role Hierarchy

```
Admin (Full System Access)
├── Manage all users and roles
├── View and modify all tasks
├── System configuration
├── Access to all reports
└── Organization management

Manager (Team Management)
├── View team members
├── Manage team tasks
├── Assign tasks to team
├── View team reports
└── Limited user management

User (Self-Service)
├── Create personal tasks
├── View assigned tasks
├── Update own tasks
├── Basic dashboard access
└── Profile management
```

### Permission Matrix

| Action | Resource | Admin | Manager | User | Notes |
|--------|----------|-------|---------|------|-------|
| CREATE | TASK | ✅ | ✅ | ✅ | All users can create tasks |
| READ | TASK | ✅ (All) | ✅ (Team) | ✅ (Own) | Scope varies by role |
| UPDATE | TASK | ✅ (All) | ✅ (Team) | ✅ (Own) | Can modify different scopes |
| DELETE | TASK | ✅ (All) | ✅ (Team) | ✅ (Own) | Soft delete implementation |
| ASSIGN | TASK | ✅ | ✅ | ❌ | Only managers+ can assign |
| MANAGE | USER | ✅ | ❌ | ❌ | Admin-only capability |
| READ | USER | ✅ | ✅ (List) | ❌ | Managers can view user list |
| MANAGE | ROLE | ✅ | ❌ | ❌ | Admin-only capability |
| READ | ORGANIZATION | ✅ | ✅ | ❌ | For reports and analytics |

### Implementation Strategy

#### Backend Security
- **Decorators**: Use `@Roles()` and `@Permissions()` decorators on controllers
- **Guards**: NestJS guards validate JWT claims and permissions
- **Service Layer**: Business logic enforces data isolation
- **Database Queries**: Filtered by user context and permissions

#### Frontend Security
- **Route Guards**: Angular guards prevent unauthorized navigation
- **Component Guards**: Conditional rendering based on user permissions
- **State Management**: NgRx stores user roles and permissions
- **UI Elements**: Buttons/menus hidden based on user capabilities

#### Data Isolation Rules

1. **Admin Users**: Can access all data across the organization
2. **Manager Users**: Can access data for their team/department
3. **Regular Users**: Can only access their own created or assigned tasks
4. **Deleted Data**: Soft deletes maintain referential integrity
5. **Audit Trail**: All modifications tracked with user context

#### Security Considerations

- **JWT Claims**: Include user ID, roles, and permissions in token payload
- **Token Refresh**: Automatic token refresh to maintain session security
- **Permission Caching**: Frontend caches permissions to reduce API calls
- **Real-time Updates**: WebSocket permissions verified per connection
- **API Rate Limiting**: Prevent abuse with role-based rate limits
