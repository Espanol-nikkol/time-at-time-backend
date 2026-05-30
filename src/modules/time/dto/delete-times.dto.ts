import { PeriodDto } from './get-time-for-period.dto';
import { TimeType } from '../../../entities/time.entity';

export class DeleteTimesDto extends PeriodDto {
  type?: TimeType;
}
