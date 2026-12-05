import { BadRequestException, Injectable } from '@nestjs/common';
import { RegisterDTO } from './dtos/register.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity.js';
import bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly usersRepository: Repository<User>,
  ) {}
  public async register(registerDto: RegisterDTO) {
    const { email, password, username } = registerDto;
    const userFromDB = await this.usersRepository.find({ where: { email } });
    if (!userFromDB) throw new BadRequestException('User already exist');
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    let newUser = this.usersRepository.create({
      email,
      username,
      password: hashedPassword,
    });
    newUser = await this.usersRepository.save(newUser);
    return newUser;
  }
}
