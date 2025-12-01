import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ForbiddenException,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JWTAuthGuard } from '../auth/guards/jwt.auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/user.decorator';
import type { RequestUser } from '../auth/interfaces/jwt-payload.interface';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(JWTAuthGuard)
  @Post()
  create(
    @Body() createUserDto: CreateUserDto,
    @CurrentUser() user: RequestUser,
  ) {
    if (createUserDto.role === 'admin' && user.role !== 'admin') {
      throw new ForbiddenException('Only admins can create admin users');
    }
    return this.usersService.create(createUserDto);
  }

  @UseGuards(JWTAuthGuard, RolesGuard)
  @Roles('admin')
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @UseGuards(JWTAuthGuard)
  @Get('me')
  getMyProfile(@CurrentUser() user: RequestUser) {
    return this.usersService.findOne(user.userId);
  }

  @UseGuards(JWTAuthGuard)
  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser() user: RequestUser) {
    const userId = +id;
    if (user.role !== 'admin' && user.userId !== userId) {
      throw new ForbiddenException('You can only view your own profile');
    }
    return this.usersService.findOne(userId);
  }

  @UseGuards(JWTAuthGuard)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
    @CurrentUser() user: RequestUser,
  ) {
    const userId = +id;
    if (user.role !== 'admin' && user.userId !== userId) {
      throw new ForbiddenException('You cannot update');
    }
    if (updateUserDto.role && user.role !== 'admin') {
      throw new ForbiddenException('You cannot update');
    }
    return this.usersService.update(userId, updateUserDto);
  }

  @UseGuards(JWTAuthGuard, RolesGuard)
  @Roles('admin')
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}
