import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { StatisticService } from './statistic.service';
import { JwtAuthGuard } from '../../guard/jwt-auth.guard';
import { PeriodDto } from '../time/dto/get-time-for-period.dto';
import { UserId } from '../../decorators/user.decorator';

@Controller('api/statistic')
export class StatisticController {
  constructor(private readonly statisticService: StatisticService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  get(@Body() data: PeriodDto, @UserId() userId: number) {
    return this.statisticService.get(data, userId);
  }
}
