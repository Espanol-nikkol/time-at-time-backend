import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const DatabaseConfig: TypeOrmModuleOptions = {
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost', // Используем переменную окружения
  port:
    process.env.DB_PORT !== undefined ? parseInt(process.env.DB_PORT) : 3306,
  username: process.env.DB_USERNAME || 'time-converter',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_DATABASE || 'time_converter',
  autoLoadEntities: true,
  synchronize: true, // Только для разработки!
  entities: [],
};
