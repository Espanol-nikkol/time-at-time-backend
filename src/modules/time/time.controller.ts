import {
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { TimeService } from './time.service';
import { JwtAuthGuard } from '../../guard/jwt-auth.guard';
import { AddTimeDto } from './dto/add-time.dto';
import { PeriodDto } from './dto/get-time-for-period.dto';
import { UserId } from '../../decorators/user.decorator';
import { TimeFormatter } from './formatters/time.formatter';
import { DeleteTimesDto } from './dto/delete-times.dto';

@Controller('api/time')
export class TimeController {
  constructor(private readonly timeService: TimeService) {}

  @UseGuards(JwtAuthGuard)
  @Post('/create')
  async add(@Body() data: AddTimeDto, @UserId() userId: number) {
    return this.timeService.create(data, userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('/get-for-period')
  async getForPeriod(@Body() data: PeriodDto, @UserId() userId: number) {
    return this.timeService
      .getForPeriod(data, userId)
      .then(TimeFormatter.formatList);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('/delete-for-period')
  async deleteForPeriod(
    @Body() data: DeleteTimesDto,
    @UserId() userId: number,
  ) {
    return await this.timeService.deleteForPeriod(data, userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('/statistic')
  get(
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
    @UserId() userId: number,
  ) {
    return this.timeService.getStatistic({ startDate, endDate }, userId);
  }
}
