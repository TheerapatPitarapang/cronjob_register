import { Module } from '@nestjs/common';
import { SmsService } from './sms.service';
import { HttpModule } from '@nestjs/axios';
import { CronjobModule } from '../cronjob/cronjob.module';
import { RegisterModule } from '../register/register.module';

@Module({
  imports: [HttpModule, CronjobModule , RegisterModule],
  providers: [SmsService], 
  exports: [SmsService], 
})
export class SmsModule {}
