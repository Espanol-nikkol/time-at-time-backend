import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, SelectQueryBuilder } from 'typeorm';
import { User } from '../../entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { SettingsService } from '../settings/settings.service';

// TODO: чек пароля внутри сервиса
// TODO: настроить сущность так, чтобы пароль не попадал в запрос по умолчанию
@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private settingsService: SettingsService,
  ) {}

  async create(data: CreateUserDto): Promise<User> {
    const user = this.usersRepository.create(data);
    user.settings = await this.settingsService.create();
    return this.usersRepository.save(user);
  }

  private getUsersQueryBuilder(): SelectQueryBuilder<User> {
    return this.usersRepository
      .createQueryBuilder('user')
      .leftJoinAndSelect('user.settings', 'settings');
  }

  async findById(id: number): Promise<User> {
    const user = await this.getUsersQueryBuilder().where({ id }).getOne();
    if (user === null) {
      throw new NotFoundException(`Юзера ${id} не существует`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<User> {
    const user = await this.getUsersQueryBuilder().where({ email }).getOne();
    if (user === null) {
      throw new NotFoundException(`Юзера с почтой ${email} не существует`);
    }
    return user;
  }
}
