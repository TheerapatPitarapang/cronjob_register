import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Cronjob, Status } from '../cronjob/entities/cronjob.entity';
import { ProjectService } from '../project/project.service';
import { ConfigService } from '../config/config.service';
import { CronjobService } from '../cronjob/cronjob.service';
import * as ejs from 'ejs';
import * as path from 'path';
import { RegisterService } from '../register/register.service';

@Injectable()
export class MailService {
  private readonly mailUrl = process.env.MAIL_URL;
  private readonly mailKey = process.env.MAIL_KEY;
  private readonly mailSecretKey = process.env.MAIL_SECRET_KEY;
  private readonly mailName = process.env.MAIL_NAME;
  private readonly mailEmail = process.env.MAIL_EMAIL;
  private readonly mailEmailError = process.env.MAIL_EMAIL_ERROR;

  constructor(
    private readonly httpService: HttpService,
    private readonly projectService: ProjectService,
    private readonly configService: ConfigService,
    private readonly cronjobService: CronjobService,
    private readonly registerService: RegisterService
  ) { }

  async emailLogin(): Promise<string | null> {
    try {
      const response = await firstValueFrom(
        this.httpService.post(`${this.mailUrl}user/login`, {
          api_key: this.mailKey,
          secret_key: this.mailSecretKey,
        }).pipe(
          catchError((error) => {
            console.error('Error during email login:', error.message);
            return of(null);
          })
        )
      );
      return response?.data?.data?.session_id || null;
    } catch (error) {
      console.error('Error during email login:', error.message);
      return null;
    }
  }

  async sendEmail(cronjob: Cronjob, recipients: string[], subject: string, msgHtml: string): Promise<any> {
    try {
      const sessionId = await this.emailLogin();
      if (!sessionId) return { status: Status.FAILED, data: 'Login failed, no session_id received' };

      const responses: { status: number | Status; message: any }[] = [];

      for (const email of recipients) {
        try {
          const response = await firstValueFrom(
            this.httpService.post(`${this.mailUrl}transactional`, {
              session_id: sessionId,
              transactional_group_name: 'Default',
              subject,
              to_email: email,
              from_name: this.mailName,
              from_email: this.mailEmail,
              content_html: msgHtml,
            }).pipe(
              catchError(error => {
                console.error(`Error sending email to ${email}:`, error.message);
                return of({ status: Status.FAILED, data: error.message });
              })
            )
          );
          responses.push({ status: response.status, message: response.data || 'No message' });
        } catch (error) {
          responses.push({ status: Status.FAILED, message: error.message });
        }
      }

      await this.cronjobService.update(cronjob.id, { status: Status.SUCCESS, log: JSON.stringify(responses) });
      if (cronjob.title_type === 'mail_suggest_friends') {
        await this.registerService.update(cronjob.register_id, { suggest_log_email: JSON.stringify(responses) });
      } else {
        await this.registerService.update(cronjob.register_id, { log_email: JSON.stringify(responses) });
      }

      return { status: Status.SUCCESS, data: responses };
    } catch (error) {
      await this.cronjobService.update(cronjob.id, { status: Status.FAILED, log: error.message });
      if (cronjob.title_type === 'mail_suggest_friends') {
        await this.registerService.update(cronjob.register_id, { suggest_log_email: error.message });
      } else {
        await this.registerService.update(cronjob.register_id, { log_email: error.message });
      }

      return { status: Status.FAILED, data: error.message };
    }
  }



  async sendMailApi(cronjob: Cronjob) {
    try {
      const project = await this.projectService.findOne(cronjob.data.project);
      let recipients: string[] = project?.register_email?.split(',') || [];

      console.log(recipients);


      if (recipients.length === 0) {
        const config = await this.configService.findOne('email_register');
        if (config?.value) recipients = config.value.split(',');
      }

      const templateData = {
        title: '',
        subject: '',
        ...cronjob.data
      };

      let templateName = '';
      switch (cronjob.title_type) {
        case 'mail_register':
          templateData.title = cronjob.page === 'promotion' ? 'ลงทะเบียนรับสิทธิพิเศษวันนี้' : 'ลงทะเบียนรับเอกสิทธิ์พิเศษ';
          templateData.subject = `Major Development | New inquiry received via ${cronjob.page === 'promotion' ? 'Promotion' : 'Project'}`;
          templateName = cronjob.page === 'promotion' ? 'promotion' : 'project_register';
          break;
        case 'mail_suggest_friends':
          templateData.title = 'แนะนำเพื่อน';
          templateData.subject = 'Major Development | Get Friend';
          templateName = 'get_friend';
          break;
        case 'mail_thankyou':
          templateData.title = 'ขอบคุณสำหรับการลงทะเบียนกับเรา';
          templateData.subject = 'Major Development | Thank you for registering with us';
          templateName = 'thank_you';
          recipients = cronjob.data.email.split(',');
          break;
      }

      if (templateName) {
        const msgHtml = await this.renderTemplate(templateName, templateData);
        await this.sendEmail(cronjob, recipients, templateData.subject, msgHtml);
      }
    } catch (error) {
      console.error('Error in sendMailApi:', error.message);
    }
  }

  async renderTemplate(templateName: string, data: any): Promise<string> {
    const templatePath = path.join(__dirname, '..', '..', 'views', 'email', `${templateName}.ejs`);
    return new Promise((resolve, reject) => {
      ejs.renderFile(templatePath, { item: data }, {}, (err, str) => {
        if (err) {
          reject(err);
        } else {
          resolve(str);
        }
      });
    });
  }


  async sendErrorNotification(cronjobs: any[]): Promise<any> {
    try {
      const sessionId = await this.emailLogin();
      if (!sessionId) return { status: Status.FAILED, data: 'Login failed, no session_id received' };

      const subject = `Error in Cronjobs Processing`;

      // ส่งข้อมูลทั้งหมดใน template
      const msgHtml = await this.renderTemplate('project_register_error', cronjobs);

      const recipients = [this.mailEmailError];  // อีเมลผู้รับ

      const response = await firstValueFrom(
        this.httpService.post(`${this.mailUrl}transactional`, {
          session_id: sessionId,
          transactional_group_name: 'Default',
          subject,
          to_email: recipients[0],
          from_name: this.mailName,
          from_email: this.mailEmail,
          content_html: msgHtml,
        }).pipe(
          catchError(err => {
            console.error(`Error sending error notification email:`, err.message);
            return of({ status: Status.FAILED, data: err.message });
          })
        )
      );

      return {
        status: response.status,
        data: response.data || 'No message',
      };
    } catch (err) {
      console.error('Error sending error notification:', err.message);
      return { status: Status.FAILED, data: err.message };
    }
  }

}
