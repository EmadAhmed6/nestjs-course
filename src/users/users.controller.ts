import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { RegisterDTO } from './dtos/register.dto.js';

@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  @Get('/api/users')
  public getAllUsers() {}

  @Post('auth/register')
  public register(@Body() body: RegisterDTO) {
    return this.usersService.register(body);
  }
}
