import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { RegisterService } from './register.service';
import { Register } from './entities/register.entity';
import { CreateRegisterDto } from './dto/create-register.dto';
import { UpdateRegisterDto } from './dto/update-register.dto';

@Controller('register')
export class RegisterController {
  constructor(private readonly registerService: RegisterService) { }

  @Post()
  async create(@Body() createRegisterDto: CreateRegisterDto): Promise<Register> {
    return this.registerService.create(createRegisterDto);
  }

  @Get()
  async findAll(): Promise<Register[]> {
    return this.registerService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: number): Promise<Register | null> {
    return this.registerService.findOne(id);
  }

  // @Patch(':id')
  // async update(
  //   @Param('id') id: number,
  //   @Body() updateRegisterDto: UpdateRegisterDto,
  // ): Promise<Register | null> {
  //   return this.registerService.update(id, updateRegisterDto);
  // }

  // @Delete(':id')
  // async remove(@Param('id') id: number): Promise<void> {
  //   return this.registerService.remove(id);
  // }
}
