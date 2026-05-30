import { Module } from '@nestjs/common';
import { UserModule } from './modules/user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseConfig } from './config/database';
import { SettingsModule } from './modules/settings/settings.module';
import { AuthModule } from './modules/auth/auth.module';
import { TimeModule } from './modules/time/time.module';
import { StatisticModule } from './modules/statistic/statistic.module';

@Module({
  imports: [
    UserModule,
    TypeOrmModule.forRoot(DatabaseConfig),
    SettingsModule,
    AuthModule,
    TimeModule,
    StatisticModule,
  ],
})
export class AppModule {}
