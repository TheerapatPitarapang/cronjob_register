import { IsEnum, IsInt, IsOptional, IsString, IsJSON } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Status, Type } from '../entities/cronjob.entity';

export class UpdateCronjobDto {
  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  sent_type?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  title_type?: string;

  @ApiProperty({ type: Object, required: false })
  @IsJSON()
  @IsOptional()
  data?: any;

  @ApiProperty({ required: false })
  @IsInt()
  @IsOptional()
  register_id?: number;

  @ApiProperty({ enum: Status, required: false })
  @IsEnum(Status)
  @IsOptional()
  status?: Status;

  @ApiProperty({ required: false })
  @IsInt()
  @IsOptional()
  num_sent?: number;

  @ApiProperty({ required: false })
  @IsInt()
  @IsOptional()
  num_sent_error?: number;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  log?: string;

  @ApiProperty({ enum: Type, required: false })
  @IsEnum(Type)
  @IsOptional()
  type?: Type;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  page?: string;
}
