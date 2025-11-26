import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, Repository } from 'typeorm';
import { Cronjob, Status } from './entities/cronjob.entity';
import { CreateCronjobDto } from './dto/create-cronjob.dto';
import { UpdateCronjobDto } from './dto/update-cronjob.dto';

@Injectable()
export class CronjobService {
  constructor(
    @InjectRepository(Cronjob)
    private readonly cronjobRepository: Repository<Cronjob>,
  ) { }

  create(createCronjobDto: CreateCronjobDto) {
    const newJob = this.cronjobRepository.create(createCronjobDto);
    return this.cronjobRepository.save(newJob);
  }

  findAll() {
    return this.cronjobRepository.find();
  }

  findOne(id: number) {
    return this.cronjobRepository.findOne({ where: { id } });
  }

  // update(id: number, updateCronJobDto: UpdateCronjobDto) {
  //   const updateData: DeepPartial<Cronjob> = {
  //     ...updateCronJobDto,
  //   };
  //   return this.cronjobRepository.update(id, updateData);
  // }

  async update(id: number, updateCronjobDto: UpdateCronjobDto) {
    const existingData = await this.cronjobRepository.preload({
      id,
      ...updateCronjobDto,
    });

    if (!existingData) {
      throw new NotFoundException(`Register with ID ${id} not found`);
    }

    return this.cronjobRepository.save(existingData);
  }

  async findCronjobsBySent(limit: number): Promise<Cronjob[]> {
    return this.cronjobRepository.createQueryBuilder('cronjob')
      .where('cronjob.num_sent < 2')
      .andWhere('cronjob.status IN (:...statuses)', { statuses: [Status.PENDING, Status.FAILED] })
      .take(limit)
      .getMany();
  }

  async findCronjobsBySentError(limit: number): Promise<Cronjob[]> {
    return this.cronjobRepository.createQueryBuilder('cronjob')
      .where('cronjob.num_sent = 2')
      .andWhere('cronjob.num_sent_error = 0')
      .andWhere('cronjob.status IN (:...statuses)', { statuses: [Status.FAILED] })
      .take(limit)
      .getMany();
  }

}
