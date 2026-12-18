import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Request,
  UsePipes,
  ValidationPipe,
  NotFoundException,
  ClassSerializerInterceptor,
  UseInterceptors,
  ConflictException,
  InternalServerErrorException,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { error } from 'console';
import { QueryFailedError, TypeORMError } from 'typeorm';
import { isInstance } from 'class-validator';
import { AuthGuard } from 'src/auth/guards/auth.guards';
import { Roles } from 'src/auth/decorators/role.decorator';
import { RolesGuard } from 'src/auth/guards/role.guards';
import { Role } from './role.enum';

@UseInterceptors(ClassSerializerInterceptor)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @UsePipes(new ValidationPipe())
  async registerNewUser(@Body() createUserDto: CreateUserDto) {
    try {
      return await this.usersService.registerNewUser(createUserDto);
    } catch (err) {
      if (err.code === '23505') {
        // Unique violation (e.g., duplicate email)
        throw new ConflictException('Email already exists');
      }

      throw new InternalServerErrorException('Something went wrong');
    }
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles(Role.Admin)
  @Get('/admin')
  getAllUsers() {
    return this.usersService.getAllUsers();
  }

  @UseGuards(AuthGuard)
  @Get('details')
  async getUserById(@Request() req) {
    const user = await this.usersService.getUserById(+req.user.sub);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  @Patch(':id')
  updateUser(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.updateUser(+id, updateUserDto);
  }

  
  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    return this.usersService.deleteUser(+id);
  }
}
