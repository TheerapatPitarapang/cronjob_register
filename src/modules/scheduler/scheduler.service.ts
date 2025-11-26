import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { CronjobService } from '../cronjob/cronjob.service';
import { LeadService } from '../lead/lead.service';
import { SmsService } from '../sms/sms.service';
import { MailService } from '../mail/mail.service';
import { ConfigService } from '@nestjs/config';


@Injectable()
export class SchedulerService {
  private isProcessing = false;  // ตัวแปรล็อกเพื่อไม่ให้ cronjob ทำงานซ้ำ
  private isProcessingError = false;

  constructor(
    private readonly cronjobService: CronjobService,
    private readonly leadService: LeadService,
    private readonly smsService: SmsService,
    private readonly mailService: MailService,
    private readonly configService: ConfigService,
  ) { }

  @Cron('*/5 * * * * *')
  async processCronjobs(): Promise<void> {
    const cronJobEnabled = this.configService.get<string>('CRON_JOB_ENABLED') === 'true';
    if (!cronJobEnabled) {
      console.log('Cron job is disabled.');
      return;
    }
    console.log('Cron job start.');
    if (this.isProcessing) {
      console.log('Cron job is already running.');
      return;
    }
    this.isProcessing = true;
    try {
      const cronjobs = await this.cronjobService.findCronjobsBySent(1);
      await Promise.all(
        cronjobs.map(async (cronjob) => {
          await this.cronjobService.update(cronjob.id, { num_sent: cronjob.num_sent + 1 });
          try {
            switch (cronjob.sent_type) {
              case 'lead':
                await this.leadService.sendLeadApi(cronjob);
                break;
              case 'sms':
                await this.smsService.sendSmsApi(cronjob);
                break;
              case 'mail':
                await this.mailService.sendMailApi(cronjob);
                break;
              default:
                console.warn(`Unknown sent_type: ${cronjob.sent_type}`);
            }
          } catch (error) {
            console.error(`Error processing cronjob ID ${cronjob.id}:`, error);
          }
        })
      );
    } catch (error) {
      console.error('Error while fetching cronjobs:', error);
    } finally {
      // ตั้งค่าการทำงานเสร็จแล้ว
      this.isProcessing = false;
    }
  }

  @Cron('0 */30 * * * *')
  async processCronjobsError(): Promise<void> {
    const cronJobEnabled = this.configService.get<string>('CRON_JOB_ENABLED') === 'true';
    if (!cronJobEnabled) {
      console.log('Cron job Error is disabled.');
      return;
    }
    console.log('Cron job Error start.');
  
    if (this.isProcessingError) {
      console.log('Cron job Error is already running.');
      return;
    }
  
    this.isProcessingError = true;
  
    try {
      // ดึงข้อมูล cronjobs ที่มี error
      const cronjobsError = await this.cronjobService.findCronjobsBySentError(10);
  
      // เช็คว่ามีข้อมูล cronjobsError หรือไม่ ถ้าไม่มี ก็ไม่ต้องส่งอีเมล
      if (cronjobsError.length === 0) {
        console.log('No cron jobs with errors found. No email will be sent.');
        return;  // ไม่มีข้อมูลให้ส่งอีเมล
      }
  
      // เตรียมข้อมูลที่จะส่งในอีเมล
      const emailData = cronjobsError.map(cronjob => ({
        cronjob_id: cronjob.id,
        sent_type: cronjob.sent_type,
        title_type: cronjob.title_type,
        num_sent: cronjob.num_sent,
        register_id: cronjob.register_id,
        log: cronjob.log,
        updated_at: cronjob.updated_at,
      }));
  
      // // อัพเดต cronjob ที่มีข้อผิดพลาด
      // await Promise.all(
      //   cronjobsError.map(async (cronjob) => {
      //     await this.cronjobService.update(cronjob.id, { num_sent_error: cronjob.num_sent_error + 1 });
      //   })
      // );

      for (const cronjob of cronjobsError) {
        try {
          await this.cronjobService.update(cronjob.id, { num_sent_error: cronjob.num_sent_error + 1 });
        } catch (error) {
          console.error(`Error updating cronjob with ID ${cronjob.id}:`, error);
          return;  // ถ้ามีข้อผิดพลาดในการอัพเดต cronjob ให้ออกจากฟังก์ชัน
        }
      }
  
      // ส่งอีเมลแจ้งเตือนถ้ามีข้อมูล cronjobsError
      await this.mailService.sendErrorNotification(emailData);
  
    } catch (error) {
      console.error('Error while processing cronjobsError:', error);
    } finally {
      this.isProcessingError = false;
    }
  }
}
