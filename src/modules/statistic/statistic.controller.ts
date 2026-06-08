import { Controller } from '@nestjs/common';
import { StatisticService } from './statistic.service';

@Controller('api/statistic')
export class StatisticController {
  constructor(private readonly statisticService: StatisticService) {}

  // @UseGuards(JwtAuthGuard)
  // @Post()
  // get(@Body() data: PeriodDto, @UserId() userId: number) {
  //   return this.statisticService.get(data, userId);
  // }
}
