import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { catchError } from 'rxjs/operators';
import { firstValueFrom } from 'rxjs';
import * as CryptoJS from 'crypto-js';
import { Cronjob, Status } from '../cronjob/entities/cronjob.entity';
import { CronjobService } from '../cronjob/cronjob.service';
import { RegisterService } from '../register/register.service';

@Injectable()
export class SmsService {
  constructor(
    private readonly httpService: HttpService,
    private readonly cronjobService: CronjobService,
    private readonly registerService: RegisterService
  ) { }

  async sendSmsApi(cronjob: Cronjob): Promise<any> {
    try {

      const smsMessage = `ขอขอบคุณที่ให้ความสนใจลงทะเบียนกับโครงการ ${cronjob.data.project_name} ${cronjob.data.project_url} เจ้าหน้าที่จะติดต่อกลับตามหมายเลขที่ท่านให้ไว้ หรือโทร 021161111`;

      const dataSms = new URLSearchParams();
      dataSms.append('username', process.env.SMS_USERNAME || '');
      dataSms.append('password', this.generateMD5Hash(process.env.SMS_PASSWORD || ''));
      dataSms.append('sender', process.env.SMS_SENDER || '');
      dataSms.append('msisdn', cronjob.data.tel);
      dataSms.append('msg', smsMessage);
      dataSms.append('smstype', 'sms');
      dataSms.append('ntype', 'in');

      const response = await firstValueFrom(
        this.httpService.post(`${process.env.SMS_URL}APIConnect.php`, dataSms.toString(), {
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        }).pipe(
          catchError((error) => {
            throw new Error(`Error in SMS API: ${error.message}`);
          })
        )
      );

      if (response.data === false) {
        throw new Error(`Error in SMS API: ${response.data}`);
      }

      await this.cronjobService.update(cronjob.id, {
        status: Status.SUCCESS,
        log: JSON.stringify(response.data),
      });
      await this.registerService.update(cronjob.register_id, { log_sms: JSON.stringify(response.data) });
    } catch (error) {
      await this.cronjobService.update(cronjob.id, {
        status: Status.FAILED,
        log: error.message,
      });
      await this.registerService.update(cronjob.register_id, { log_sms: error.message });
    }
  }

  generateMD5Hash(input: string): string {
    return CryptoJS.MD5(input).toString(CryptoJS.enc.Hex);
  }
}
