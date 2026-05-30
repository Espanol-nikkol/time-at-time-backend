import { forwardRef, Module } from '@nestjs/common';
import { StatisticService } from './statistic.service';
import { StatisticController } from './statistic.controller';
import { TimeModule } from '../time/time.module';

@Module({
  imports: [forwardRef(() => TimeModule)],
  controllers: [StatisticController],
  providers: [StatisticService],
  exports: [StatisticService],
})
export class StatisticModule {}
