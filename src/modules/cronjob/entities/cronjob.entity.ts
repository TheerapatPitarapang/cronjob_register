import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export enum Status {
  PENDING = 'pending',
  SUCCESS = 'success',
  FAILED = 'failed',
}

export enum Type {
  REGISTER = 'register',
  APPOINTMENT = 'appointment',
}

@Entity('cronjobs')
export class Cronjob {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  sent_type: string;

  @Column({ type: 'varchar', length: 255 })
  title_type: string;

  @Column({ type: 'json', nullable: true })
  data: any;

  @Column({ type: 'int' })
  register_id: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updated_at: Date;

  @Column({ type: 'enum', enum: Status, default: Status.PENDING })
  status: Status;

  @Column({ type: 'int', default: 0 })
  num_sent: number;

  @Column({ type: 'int', default: 0 })
  num_sent_error: number;

  @Column({ type: 'text', nullable: true })
  log: string;

  @Column({ type: 'enum', enum: Type, nullable: true })
  type: Type;

  @Column({ type: 'varchar', length: 255 })
  page: string;
}
