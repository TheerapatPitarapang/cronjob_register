import { ApiProperty } from '@nestjs/swagger';

export class CreateRegisterDto {
  @ApiProperty()
  type: string;

  @ApiProperty()
  project: string;

  @ApiProperty()
  first_name: string;

  @ApiProperty()
  last_name: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  tel: string;

  @ApiProperty({ required: false })
  utm_url?: string;

  @ApiProperty({ required: false })
  msg?: string;

  @ApiProperty({ required: false })
  status?: string;

  @ApiProperty({ required: false })
  created_on?: Date;

  @ApiProperty({ required: false })
  log_api?: string;

  @ApiProperty({ required: false })
  log_email?: string;

  @ApiProperty({ required: false })
  log_sms?: string;

  @ApiProperty({ required: false })
  suggest_log_email?: string;

  @ApiProperty({ required: false })
  line_id?: string;

  @ApiProperty({ required: false })
  date?: string;

  @ApiProperty({ required: false })
  time?: string;

  @ApiProperty({ required: false })
  utm_source?: string;

  @ApiProperty({ required: false })
  utm_medium?: string;

  @ApiProperty({ required: false })
  utm_campaign?: string;

  @ApiProperty({ required: false })
  created_by?: string;

  @ApiProperty({ required: false })
  suggest_first_name?: string;

  @ApiProperty({ required: false })
  suggest_last_name?: string;

  @ApiProperty({ required: false })
  suggest_email?: string;

  @ApiProperty({ required: false })
  suggest_tel?: string;

  @ApiProperty({ required: false })
  suggest_line_id?: string;
}
