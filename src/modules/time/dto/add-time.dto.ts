import { TimeType } from '../../../entities/time.entity';
import { PeriodDto } from './get-time-for-period.dto';

export class AddTimeDto {
  type: TimeType;
  value: number;
  date: string;
  period: PeriodDto;
}
