import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Time, TimeType } from '../../entities/time.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { AddTimeDto } from './dto/add-time.dto';
import { UserService } from '../user/user.service';
import { PeriodDto } from './dto/get-time-for-period.dto';
import { parseDate, parsePeriodDto } from '../../utils/date';
import { DeleteTimesDto } from './dto/delete-times.dto';
import { StatisticDto } from '../statistic/dto/statistic.dto';
import { pipe } from 'fp-ts/function';
import * as A from 'fp-ts/Array';

@Injectable()
export class TimeService {
  constructor(
    @InjectRepository(Time)
    private readonly timeRepository: Repository<Time>,
    private readonly userService: UserService,
  ) {}

  private filterByType(type?: TimeType) {
    return (item: Time) => type === undefined || item.type === type;
  }

  async create(data: AddTimeDto, userId: number): Promise<StatisticDto> {
    const { date: dateString, type, value } = data;
    const date = parseDate(dateString);
    const user = await this.userService.findById(userId);
    const { settings } = user;
    const time = this.timeRepository.create({ user, date, type });
    if (type === TimeType.Rest) {
      time.time = value;
    } else {
      time.time = value * settings.ratioProductiveTimeToRestTime;
    }
    await this.timeRepository.save(time);
    return this.getStatistic(data.period, userId);
  }

  async getForPeriod(data: PeriodDto, userId: number): Promise<Time[]> {
    console.log({ data });
    const { startDate, endDate } = parsePeriodDto(data);
    const user = await this.userService.findById(userId);
    return await this.timeRepository
      .createQueryBuilder('time')
      .where({ user })
      .andWhere('time.date >= :startDate', { startDate })
      .andWhere('time.date <= :endDate', { endDate })
      .getMany();
  }

  async deleteForPeriod(
    data: DeleteTimesDto,
    userId: number,
  ): Promise<StatisticDto> {
    const { endDate, startDate, type } = data;
    const records = await this.getForPeriod({ startDate, endDate }, userId);
    const filteredRecords = records.filter(this.filterByType(type));
    await this.timeRepository.remove(filteredRecords);
    return this.getStatistic(
      {
        startDate,
        endDate,
      },
      userId,
    );
  }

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

  private calculateStatistic(records: Time[], data: PeriodDto) {
    return pipe(
      records,
      A.reduce(
        {
          ...data,
          restTime: 0,
          productiveTime: 0,
        },
        this.addTimeTo,
      ),
    );
  }

  async getStatistic(data: PeriodDto, userId: number): Promise<StatisticDto> {
    const records = await this.getForPeriod(data, userId);
    return this.calculateStatistic(records, data);
  }
}
