import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';

export const typeOrmConfig = (configService: ConfigService): TypeOrmModuleOptions => ({
  type: 'mysql',
  host: configService.get('DB_HOST'),
  port: +configService.get('DB_PORT'),
  username: configService.get('DB_USERNAME'),
  password: configService.get('DB_PASSWORD'),
  database: configService.get('DB_NAME'),
  synchronize: false,
  entities: [__dirname + '/../modules/**/*.entity{.ts,.js}'],
  charset: 'utf8mb4',
  migrations: ['dist/migrations/*.js'], // ให้ใช้ migrations
  migrationsRun: false,
});
