import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('project')
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  slug: string;

  @Column({ type: 'tinyint', default: 1 })
  banner_type: number;

  @Column({ type: 'int' })
  project_brand_id: number;

  @Column({ type: 'int' })
  project_type_id: number;

  @Column({ type: 'int' })
  project_status_id: number;

  @Column({ type: 'int' })
  project_location_id: number;

  @Column({ type: 'int', nullable: true })
  promotion_id: number;

  @Column({ type: 'varchar', length: 200 })
  image: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  distance: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  cover_image: string;

  @Column({ type: 'varchar', length: 10, nullable: true })
  vdo_type: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  vdo_upload: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  vdo_image: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  vdo_url: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  map_lat: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  map_lng: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  map_url: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  map_graphic: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  map_marker: string;

  @Column({ type: 'char', length: 1 })
  status: string;

  @CreateDateColumn()
  created_on: Date;

  @Column({ type: 'varchar', length: 100 })
  created_by: string;

  @UpdateDateColumn()
  updated_on: Date;

  @Column({ type: 'varchar', length: 100, nullable: true })
  updated_by: string;

  @Column({ type: 'date', nullable: true })
  start_date: string;

  @Column({ type: 'date', nullable: true })
  end_date: string;

  @Column({ type: 'longtext', nullable: true })
  insert_log: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  title: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  meta_title: string;

  @Column({ type: 'text', nullable: true })
  meta_description: string;

  @Column({ type: 'text', nullable: true })
  meta_keyword: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  logo: string;

  @Column({ type: 'char', length: 1, default: 'N' })
  is_home: string;

  @Column({ type: 'char', length: 1, default: 'N' })
  is_private_url: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  code: string;

  @Column({ type: 'text', nullable: true })
  register_email: string;
}
