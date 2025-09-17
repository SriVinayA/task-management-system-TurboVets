import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Role } from './role.entity';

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

@Entity('permissions')
export class Permission {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'simple-enum',
    enum: PermissionAction,
  })
  action: PermissionAction;

  @Column({
    type: 'simple-enum',
    enum: PermissionResource,
  })
  resource: PermissionResource;

  @Column({ nullable: true })
  conditions: string; // JSON string for additional conditions

  @ManyToOne(() => Role, (role) => role.permissions)
  @JoinColumn({ name: 'role_id' })
  role: Role;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
