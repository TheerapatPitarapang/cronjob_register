import { Module } from '@nestjs/common';
import { CronjobService } from './cronjob.service';
import { CronjobController } from './cronjob.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cronjob } from './entities/cronjob.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Cronjob])], 
  controllers: [CronjobController],
  providers: [CronjobService],
  exports: [CronjobService], 
})
export class CronjobModule {}
