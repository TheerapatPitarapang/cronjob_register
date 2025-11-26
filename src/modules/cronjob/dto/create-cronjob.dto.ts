import { IsEnum, IsOptional, IsString, IsInt, IsJSON } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Status, Type } from '../entities/cronjob.entity';

export class CreateCronjobDto {
  @ApiProperty()
  @IsString()
  sent_type: string;

  @ApiProperty()
  @IsString()
  title_type: string;

  @ApiProperty({ type: Object, required: true })
  @IsJSON()
  @IsOptional()
  data?: any;

  @ApiProperty()
  @IsInt()
  register_id: number;

  @ApiProperty({ enum: Status, required: true })
  @IsEnum(Status)
  @IsOptional()
  status?: Status;

  @ApiProperty({ required: false })
  @IsInt()
  @IsOptional()
  num_sent?: number;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  log?: string;

  @ApiProperty({ enum: Type, required: true })
  @IsEnum(Type)
  @IsOptional()
  type?: Type;

  @ApiProperty({ required: true })
  @IsString()
  page: string;
}
