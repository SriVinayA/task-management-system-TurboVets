export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  isActive: boolean;
  roles: Role[];
  createdAt: string;
}

export interface Role {
  id: string;
  name: string;
  type: RoleType;
  description?: string;
  permissions?: Permission[];
}

export interface Permission {
  id: string;
  action: PermissionAction;
  resource: PermissionResource;
  conditions?: string;
}

export enum RoleType {
  ADMIN = 'admin',
  MANAGER = 'manager',
  USER = 'user',
}

export enum PermissionAction {
  CREATE = 'create',
  READ = 'read',
  UPDATE = 'update',
  DELETE = 'delete',
  ASSIGN = 'assign',
  MANAGE = 'manage',
}

export enum PermissionResource {
  TASK = 'task',
  USER = 'user',
  ROLE = 'role',
  ORGANIZATION = 'organization',
}
