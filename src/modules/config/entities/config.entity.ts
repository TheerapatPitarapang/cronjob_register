import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('config')  // The table name is 'config'
export class Config {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'char', length: 1 })
  type: string;  // 'T' for Tax, 'S' for Setting

  @Column({ type: 'varchar', length: 100 })
  code: string;

  @Column({ type: 'varchar', length: 100 })
  name_th: string;

  @Column({ type: 'varchar', length: 100 })
  name_en: string;

  @Column({ type: 'varchar', length: 255 })
  value: string;

  @Column({ type: 'char', length: 1 })
  status: string;  // 'Y' = Yes, 'N' = No, 'D' = Delete

  @Column({ type: 'datetime' })
  created_on: Date;

  @Column({ type: 'varchar', length: 100 })
  created_by: string;

  @Column({ type: 'datetime' })
  updated_on: Date;

  @Column({ type: 'varchar', length: 100 })
  updated_by: string;
}
