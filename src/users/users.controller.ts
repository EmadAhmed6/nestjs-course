import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { UsersService } from './users.service.js';
import { RegisterDTO } from './dtos/register.dto.js';
import { LoginDTO } from './dtos/login.dto.js';

@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  @Get('/api/users')
  public getAllUsers() {}

  @Post('auth/register')
  public register(@Body() body: RegisterDTO) {
    return this.usersService.register(body);
  }

  @Post('auth/login')
  @HttpCode(HttpStatus.OK)
  public login(@Body() body: LoginDTO) {
    return this.usersService.login(body);
  }
}
