import { Injectable } from '@nestjs/common';
import { TimeService } from '../time/time.service';
import { PeriodDto } from '../time/dto/get-time-for-period.dto';
import { pipe } from 'fp-ts/function';
import * as A from 'fp-ts/Array';
import { StatisticDto } from './dto/statistic.dto';
import { Time, TimeType } from '../../entities/time.entity';

@Injectable()
export class StatisticService {
  constructor(private readonly timeService: TimeService) {}

  // TODO: rename
  private addTimeTo(dto: StatisticDto, data: Time): StatisticDto {
    if (data.type === TimeType.Rest) {
      return {
        ...dto,
        restTime: dto.restTime + data.time,
      };
    }
    return {
      ...dto,
      productiveTime: dto.productiveTime + data.time,
    };
  }

  public calculateStatistic(records: Time[], data: PeriodDto) {
    return pipe(
      records,
      A.reduce(
        {
          ...data,
          restTime: 0,
          productiveTime: 0,
          streak: 0,
          countRecords: 0,
        },
        this.addTimeTo,
      ),
    );
  }

  async get(data: PeriodDto, userId: number): Promise<StatisticDto> {
    const records = await this.timeService.getForPeriod(data, userId);
    return this.calculateStatistic(records, data);
  }
}
