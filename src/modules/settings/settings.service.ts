import { Injectable } from '@nestjs/common';
import { UpdateSettingDto } from './dto/update-setting.dto';
import { Repository } from 'typeorm';
import { Settings } from '../../entities/settings.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class SettingsService {
  constructor(
    @InjectRepository(Settings)
    private settingsRepository: Repository<Settings>,
  ) {}
  create() {
    const settings = this.settingsRepository.create();
    return this.settingsRepository.save(settings);
  }

  findOne(id: number) {
    return this.settingsRepository.findOneBy({ id });
  }

  update(id: number, updateSettingDto: UpdateSettingDto) {
    return this.settingsRepository.update(id, updateSettingDto);
  }
}
