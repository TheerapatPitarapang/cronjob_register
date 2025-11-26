import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('register')
export class Register {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'char', length: 1 })
  type: string;

  @Column()
  project: string;

  @Column()
  first_name: string;

  @Column()
  last_name: string;

  @Column()
  email: string;

  @Column()
  tel: string;

  @Column({ nullable: true })
  line_id?: string;

  @Column({ nullable: true })
  date?: string;

  @Column({ nullable: true })
  time?: string;

  @Column({ nullable: true })
  utm_url?: string;

  @Column({ nullable: true })
  utm_source?: string;

  @Column({ nullable: true })
  utm_medium?: string;

  @Column({ nullable: true })
  utm_campaign?: string;

  @Column({ type: 'longtext', nullable: true })
  msg?: string;

  @Column({ type: 'char', length: 1 })
  status: string;

  @Column()
  created_on: Date;

  @Column()
  created_by: string;

  @Column({ type: 'longtext', nullable: true })
  log_api?: string;

  @Column({ type: 'longtext', nullable: true })
  log_email?: string;

  @Column({ type: 'longtext', nullable: true })
  log_sms?: string;

  @Column({ nullable: true })
  suggest_first_name?: string;

  @Column({ nullable: true })
  suggest_last_name?: string;

  @Column({ nullable: true })
  suggest_email?: string;

  @Column({ nullable: true })
  suggest_tel?: string;

  @Column({ nullable: true })
  suggest_line_id?: string;

  @Column({ type: 'longtext', nullable: true })
  suggest_log_email?: string;
}
