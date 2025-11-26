import { Module } from '@nestjs/common';
import { LeadService } from './lead.service';
import { HttpModule } from '@nestjs/axios';
import { CronjobModule } from '../cronjob/cronjob.module';
import { RegisterModule } from '../register/register.module';

@Module({
  imports: [HttpModule, CronjobModule, RegisterModule],
  providers: [LeadService],
  exports: [LeadService],
})
export class LeadModule { }
