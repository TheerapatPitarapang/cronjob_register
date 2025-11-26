// project.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from './entities/project.entity';

@Injectable()
export class ProjectService {
    constructor(
        @InjectRepository(Project)
        private readonly projectRepository: Repository<Project>,
    ) { }

    findAll(): Promise<Project[]> {
        return this.projectRepository.find();
    }

    findOne(code: string): Promise<Project | null> {
        return this.projectRepository.findOne({ where: { code } });
    }
}