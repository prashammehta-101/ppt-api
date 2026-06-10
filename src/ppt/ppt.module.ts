import { Module } from '@nestjs/common';
import { PptController } from './ppt.controller';
import { PptService } from './ppt.service';

import { CloudinaryModule } from '../cloudinary/cloudinary.module';
import { CloudinaryService } from '../cloudinary/cloudinary.service';

@Module({
  imports: [CloudinaryModule],
  controllers: [PptController],
  providers: [PptService, CloudinaryService],
})
export class PptModule {}