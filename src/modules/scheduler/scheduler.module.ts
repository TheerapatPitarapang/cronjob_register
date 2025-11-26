import { Module } from '@nestjs/common';
import { SchedulerService } from './scheduler.service';
import { SchedulerController } from './scheduler.controller';
import { ScheduleModule } from '@nestjs/schedule';
import { LeadModule } from '../lead/lead.module';
import { CronjobModule } from '../cronjob/cronjob.module';
import { HttpModule } from '@nestjs/axios';
import { SmsModule } from '../sms/sms.module';
import { MailModule } from '../mail/mail.module';
import { ProjectModule } from '../project/project.module';

@Module({
  imports: [ScheduleModule.forRoot(), HttpModule, LeadModule, CronjobModule, SmsModule, MailModule, ProjectModule],
  controllers: [SchedulerController],
  providers: [SchedulerService],
})
export class SchedulerModule { }
