import {
  Controller,
  Get,
  Post,
  Param,
  Delete,
  UseGuards,
  Body,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators';
import { RoleType } from '../entities';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @Roles(RoleType.ADMIN, RoleType.MANAGER)
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  @Roles(RoleType.ADMIN, RoleType.MANAGER)
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Post(':id/roles')
  @Roles(RoleType.ADMIN)
  assignRole(
    @Param('id') id: string,
    @Body('roleType') roleType: RoleType
  ) {
    return this.usersService.assignRole(id, roleType);
  }

  @Delete(':id/roles/:roleType')
  @Roles(RoleType.ADMIN)
  removeRole(
    @Param('id') id: string,
    @Param('roleType') roleType: RoleType
  ) {
    return this.usersService.removeRole(id, roleType);
  }

  @Post(':id/toggle-status')
  @Roles(RoleType.ADMIN)
  toggleStatus(@Param('id') id: string) {
    return this.usersService.toggleUserStatus(id);
  }
}
