import { Controller, Get, Post, Body, Patch, Param, Delete, BadRequestException, ParseEnumPipe, Query } from '@nestjs/common';
import { CronjobService } from './cronjob.service';
import { CreateCronjobDto } from './dto/create-cronjob.dto';
import { UpdateCronjobDto } from './dto/update-cronjob.dto';
import { Status } from './entities/cronjob.entity';

@Controller('cronjob')
export class CronjobController {
  constructor(private readonly cronjobService: CronjobService) {}

  @Post()
  create(@Body() createCronjobDto: CreateCronjobDto) {
    return this.cronjobService.create(createCronjobDto);
  }

  @Get()
  findAll() {
    return this.cronjobService.findAll();
  }

  // @Get('/status')
  // async getCronjobsByStatus(@Query('status') status: Status) {
  //   return this.cronjobService.findCronjobsBySent(1);
  // }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cronjobService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCronjobDto: UpdateCronjobDto) {
    const cronjobId = parseInt(id, 10);
    if (isNaN(cronjobId)) {
      throw new BadRequestException('Invalid ID format');
    }
    return this.cronjobService.update(cronjobId, updateCronjobDto);
  }
  

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.cronjobService.remove(+id);
  // }
}
