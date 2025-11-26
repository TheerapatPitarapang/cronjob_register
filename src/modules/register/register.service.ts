import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, Repository } from 'typeorm';
import { Register } from './entities/register.entity';
import { CreateRegisterDto } from './dto/create-register.dto';
import { UpdateRegisterDto } from './dto/update-register.dto';

@Injectable()
export class RegisterService {
  constructor(
    @InjectRepository(Register)
    private readonly registerRepository: Repository<Register>,
  ) { }

  create(createRegisterDto: CreateRegisterDto): Promise<Register> {
    const register = this.registerRepository.create(createRegisterDto);
    return this.registerRepository.save(register);
  }

  findAll(): Promise<Register[]> {
    return this.registerRepository.find();
  }

  findOne(id: number): Promise<Register | null> {
    return this.registerRepository.findOne({ where: { id } });
  }

  // update(id: number, updateRegisterDto: UpdateRegisterDto) {
  //   const updateData: DeepPartial<Register> = {
  //     ...updateRegisterDto,
  //   };
  //   return this.registerRepository.update(id, updateData);
  // }

  async update(id: number, updateRegisterDto: UpdateRegisterDto) {
    const existingData = await this.registerRepository.preload({
      id,
      ...updateRegisterDto,
    });
  
    if (!existingData) {
      throw new NotFoundException(`Register with ID ${id} not found`);
    }
  
    return this.registerRepository.save(existingData);
  }
  

  


  // Delete register by ID
  // remove(id: number): Promise<void> {
  //   this.registerRepository.delete(id);
  // }
}
