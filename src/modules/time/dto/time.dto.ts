import { TimeType } from '../../../entities/time.entity';

export class TimeDto {
  id: number;
  date: string;
  value: number;
  type: TimeType;
}
