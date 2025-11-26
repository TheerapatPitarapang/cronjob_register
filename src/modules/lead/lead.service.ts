import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { Cronjob, Status } from '../cronjob/entities/cronjob.entity';
import { CronjobService } from '../cronjob/cronjob.service';
import { RegisterService } from '../register/register.service';

@Injectable()
export class LeadService {
  constructor(
    private readonly httpService: HttpService,
    private readonly cronjobService: CronjobService,
    private readonly registerService: RegisterService
  ) { }


  async sendLeadApi(cronjob: Cronjob) {
    try {

      const tokenData = await this.getApiToken();
      if (tokenData.status === Status.FAILED) {
        throw new Error('Failed to get API token: ' + tokenData.data);
      }

      const leadData = {
        prefix: 'คุณ',
        fname: cronjob.data.first_name || '',
        lname: cronjob.data.last_name || '',
        email: cronjob.data.email || '',
        phone: cronjob.data.tel || '',
        project: cronjob.data.project || '',
        msg: cronjob.data.msg || null,
        source: 'major.co.th',
      };

      const response = await firstValueFrom(
        this.httpService.post(`${process.env.API_URL}lead/createlead`, leadData, {
          headers: { 'tokenkey': tokenData.data, 'Content-Type': 'application/json' }
        }).pipe(
          catchError((error) => of({ status: 'failed', data: error.message }))
        )
      );

      if (response?.data?.byret?.status !== 200) {
        throw new Error('Failed to create lead' + JSON.stringify(response.data));
      }

      await this.cronjobService.update(cronjob.id, { status: Status.SUCCESS, log: JSON.stringify(response.data) });
      await this.registerService.update(cronjob.register_id, { log_api: JSON.stringify(response.data) });
    } catch (error) {
      await this.cronjobService.update(cronjob.id, { status: Status.FAILED, log: error.message });
      await this.registerService.update(cronjob.register_id, { log_api: error.message });
    }
  }


  async getApiToken(): Promise<{ status: string, data: string }> {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${process.env.API_URL}crm/Get_api_token`, {
          headers: { 'tokenkey': process.env.API_TOKEN }
        }).pipe(
          catchError((error) => of({ status: 'failed', data: error.message }))
        )
      );
      if (response?.data?.byret?.status !== 200) {
        throw new Error('Failed to get API token');
      }
      return { status: Status.SUCCESS, data: response?.data.key };
    } catch (error) {
      return { status: Status.FAILED, data: error.message };
    }
  }

}
