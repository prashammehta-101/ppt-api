import { Body, Controller, Post } from '@nestjs/common';
import { PptService } from './ppt.service';
import { CreatePptDto } from './dto/create-ppt.dto';

@Controller('ppt')
export class PptController {
  constructor(private readonly pptService: PptService) {}

  @Post('generate')
  async generate(@Body() dto: CreatePptDto) {
    return this.pptService.generatePpt(dto.topic);
  }
}