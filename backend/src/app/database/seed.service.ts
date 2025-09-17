import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User, Role, Permission, RoleType, PermissionAction, PermissionResource } from '../entities';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Role)
    private roleRepository: Repository<Role>,
    @InjectRepository(Permission)
    private permissionRepository: Repository<Permission>
  ) {}

  async onApplicationBootstrap() {
    await this.seedRoles();
    await this.seedPermissions();
    await this.seedUsers();
  }

  private async seedRoles() {
    const roles = [
      { name: 'Administrator', type: RoleType.ADMIN, description: 'Full system access' },
      { name: 'Manager', type: RoleType.MANAGER, description: 'Can manage tasks and users' },
      { name: 'User', type: RoleType.USER, description: 'Basic user access' },
    ];

    for (const roleData of roles) {
      const existingRole = await this.roleRepository.findOne({
        where: { type: roleData.type },
      });

      if (!existingRole) {
        const role = this.roleRepository.create(roleData);
        await this.roleRepository.save(role);
      }
    }
  }

  private async seedPermissions() {
    const adminRole = await this.roleRepository.findOne({
      where: { type: RoleType.ADMIN },
    });
    const managerRole = await this.roleRepository.findOne({
      where: { type: RoleType.MANAGER },
    });
    const userRole = await this.roleRepository.findOne({
      where: { type: RoleType.USER },
    });

    // Admin permissions (all permissions)
    const adminPermissions = [
      { action: PermissionAction.MANAGE, resource: PermissionResource.USER, role: adminRole },
      { action: PermissionAction.MANAGE, resource: PermissionResource.ROLE, role: adminRole },
      { action: PermissionAction.MANAGE, resource: PermissionResource.TASK, role: adminRole },
      { action: PermissionAction.MANAGE, resource: PermissionResource.ORGANIZATION, role: adminRole },
    ];

    // Manager permissions
    const managerPermissions = [
      { action: PermissionAction.READ, resource: PermissionResource.USER, role: managerRole },
      { action: PermissionAction.CREATE, resource: PermissionResource.TASK, role: managerRole },
      { action: PermissionAction.READ, resource: PermissionResource.TASK, role: managerRole },
      { action: PermissionAction.UPDATE, resource: PermissionResource.TASK, role: managerRole },
      { action: PermissionAction.DELETE, resource: PermissionResource.TASK, role: managerRole },
      { action: PermissionAction.ASSIGN, resource: PermissionResource.TASK, role: managerRole },
    ];

    // User permissions
    const userPermissions = [
      { action: PermissionAction.CREATE, resource: PermissionResource.TASK, role: userRole },
      { action: PermissionAction.READ, resource: PermissionResource.TASK, role: userRole },
      { action: PermissionAction.UPDATE, resource: PermissionResource.TASK, role: userRole },
    ];

    const allPermissions = [...adminPermissions, ...managerPermissions, ...userPermissions];

    for (const permData of allPermissions) {
      const existingPerm = await this.permissionRepository.findOne({
        where: {
          action: permData.action,
          resource: permData.resource,
          role: { id: permData.role.id },
        },
      });

      if (!existingPerm) {
        const permission = this.permissionRepository.create(permData);
        await this.permissionRepository.save(permission);
      }
    }
  }

  private async seedUsers() {
    const adminRole = await this.roleRepository.findOne({
      where: { type: RoleType.ADMIN },
      relations: ['permissions'],
    });
    const managerRole = await this.roleRepository.findOne({
      where: { type: RoleType.MANAGER },
      relations: ['permissions'],
    });
    const userRole = await this.roleRepository.findOne({
      where: { type: RoleType.USER },
      relations: ['permissions'],
    });

    const users = [
      {
        email: 'admin@taskmanager.com',
        password: 'admin123',
        firstName: 'Admin',
        lastName: 'User',
        roles: [adminRole],
      },
      {
        email: 'manager@taskmanager.com',
        password: 'manager123',
        firstName: 'Manager',
        lastName: 'User',
        roles: [managerRole],
      },
      {
        email: 'user@taskmanager.com',
        password: 'user123',
        firstName: 'Regular',
        lastName: 'User',
        roles: [userRole],
      },
    ];

    for (const userData of users) {
      const existingUser = await this.userRepository.findOne({
        where: { email: userData.email },
      });

      if (!existingUser) {
        const hashedPassword = await bcrypt.hash(userData.password, 12);
        const user = this.userRepository.create({
          ...userData,
          password: hashedPassword,
        });
        await this.userRepository.save(user);
      }
    }
  }
}
