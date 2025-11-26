import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Config } from './entities/config.entity';

@Injectable()
export class ConfigService {
    constructor(
        @InjectRepository(Config)
        private readonly ConfigRepository: Repository<Config>,
    ) { }

    findAll(): Promise<Config[]> {
        return this.ConfigRepository.find();
    }

    findOne(code: string): Promise<Config | null> {
        return this.ConfigRepository.findOne({ where: { code } });
    }
}