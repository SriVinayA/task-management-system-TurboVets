import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task, User, RoleType } from '../entities';
import { CreateTaskDto, UpdateTaskDto } from './dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
    @InjectRepository(User)
    private userRepository: Repository<User>
  ) {}

  async create(createTaskDto: CreateTaskDto, createdById: string): Promise<Task> {
    const creator = await this.userRepository.findOne({
      where: { id: createdById },
      relations: ['roles'],
    });

    if (!creator) {
      throw new NotFoundException('Creator not found');
    }

    let assignedTo: User | null = null;
    if (createTaskDto.assignedToId) {
      assignedTo = await this.userRepository.findOne({
        where: { id: createTaskDto.assignedToId },
      });
      if (!assignedTo) {
        throw new NotFoundException('Assigned user not found');
      }
    }

    const task = this.taskRepository.create({
      ...createTaskDto,
      createdBy: creator,
      assignedTo,
      dueDate: createTaskDto.dueDate ? new Date(createTaskDto.dueDate) : null,
    });

    return this.taskRepository.save(task);
  }

  async findAll(
    userId: string,
    userRoles: string[]
  ): Promise<Task[]> {
    const isAdmin = userRoles.includes(RoleType.ADMIN);
    const isManager = userRoles.includes(RoleType.MANAGER);

    let queryBuilder = this.taskRepository
      .createQueryBuilder('task')
      .leftJoinAndSelect('task.assignedTo', 'assignedTo')
      .leftJoinAndSelect('task.createdBy', 'createdBy')
      .where('task.isDeleted = :isDeleted', { isDeleted: false });

    if (!isAdmin && !isManager) {
      // Regular users can only see tasks assigned to them or created by them
      queryBuilder = queryBuilder.andWhere(
        '(task.assignedToId = :userId OR task.createdById = :userId)',
        { userId }
      );
    }

    return queryBuilder
      .orderBy('task.createdAt', 'DESC')
      .getMany();
  }

  async findOne(id: string, userId: string, userRoles: string[]): Promise<Task> {
    const task = await this.taskRepository.findOne({
      where: { id, isDeleted: false },
      relations: ['assignedTo', 'createdBy'],
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    // Check permissions
    const isAdmin = userRoles.includes(RoleType.ADMIN);
    const isManager = userRoles.includes(RoleType.MANAGER);
    const isOwner = task.createdBy.id === userId;
    const isAssignee = task.assignedTo?.id === userId;

    if (!isAdmin && !isManager && !isOwner && !isAssignee) {
      throw new ForbiddenException('Insufficient permissions to view this task');
    }

    return task;
  }

  async update(
    id: string,
    updateTaskDto: UpdateTaskDto,
    userId: string,
    userRoles: string[]
  ): Promise<Task> {
    const task = await this.findOne(id, userId, userRoles);

    // Check update permissions
    const isAdmin = userRoles.includes(RoleType.ADMIN);
    const isManager = userRoles.includes(RoleType.MANAGER);
    const isOwner = task.createdBy.id === userId;

    if (!isAdmin && !isManager && !isOwner) {
      throw new ForbiddenException('Insufficient permissions to update this task');
    }

    // Handle assignedTo update
    if (updateTaskDto.assignedToId !== undefined) {
      if (updateTaskDto.assignedToId) {
        const assignedUser = await this.userRepository.findOne({
          where: { id: updateTaskDto.assignedToId },
        });
        if (!assignedUser) {
          throw new NotFoundException('Assigned user not found');
        }
        task.assignedTo = assignedUser;
      } else {
        task.assignedTo = null;
      }
    }

    // Update other fields
    Object.assign(task, {
      ...updateTaskDto,
      dueDate: updateTaskDto.dueDate ? new Date(updateTaskDto.dueDate) : task.dueDate,
    });

    return this.taskRepository.save(task);
  }

  async remove(id: string, userId: string, userRoles: string[]): Promise<void> {
    const task = await this.findOne(id, userId, userRoles);

    // Only admins, managers, or task creators can delete tasks
    const isAdmin = userRoles.includes(RoleType.ADMIN);
    const isManager = userRoles.includes(RoleType.MANAGER);
    const isOwner = task.createdBy.id === userId;

    if (!isAdmin && !isManager && !isOwner) {
      throw new ForbiddenException('Insufficient permissions to delete this task');
    }

    // Soft delete
    task.isDeleted = true;
    await this.taskRepository.save(task);
  }

  async getTaskStats(userId: string, userRoles: string[]): Promise<any> {
    const tasks = await this.findAll(userId, userRoles);
    
    const stats = {
      total: tasks.length,
      todo: tasks.filter(t => t.status === 'todo').length,
      inProgress: tasks.filter(t => t.status === 'in_progress').length,
      inReview: tasks.filter(t => t.status === 'in_review').length,
      done: tasks.filter(t => t.status === 'done').length,
      overdue: tasks.filter(t => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'done').length,
    };

    return stats;
  }
}
