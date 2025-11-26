import { Module } from '@nestjs/common';
import { MailService } from './mail.service';
import { HttpModule } from '@nestjs/axios';
import { ProjectModule } from '../project/project.module';
import { ConfigModule } from '../config/config.module';
import { CronjobModule } from '../cronjob/cronjob.module';
import { RegisterModule } from '../register/register.module';

@Module({
  imports: [HttpModule, ProjectModule, ConfigModule, CronjobModule, RegisterModule],
  providers: [MailService],
  exports: [MailService],
})
export class MailModule { }
