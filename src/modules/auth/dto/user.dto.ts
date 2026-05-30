import { Settings } from '../../../entities/settings.entity';

export class UserDto {
  id: number;
  name: string | null;
  email: string;
  settings: Settings;
}
