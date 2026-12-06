import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service.js';
import { RegisterDTO } from './dtos/register.dto.js';
import { LoginDTO } from './dtos/login.dto.js';
import { AuthGaurd } from './guards/auth.guard.js';
import { CurrnetUser } from './decorators/current-user.decorator.js';
import type { JWTPayloadType } from '../utils/types.js';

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
  @Get('current-user')
  @UseGuards(AuthGaurd)
  public async getCurrentUser(@CurrnetUser() payload: JWTPayloadType) {
    return this.usersService.getCurrentUser(payload.id);
  }
}
