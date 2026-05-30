import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const DatabaseConfig: TypeOrmModuleOptions = {
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'time-converter',
  password: 'root',
  database: 'time_converter',
  autoLoadEntities: true,
  synchronize: true,
  entities: [],
};
