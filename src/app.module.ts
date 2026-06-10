import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PptModule } from './ppt/ppt.module';
import { CloudinaryService } from './cloudinary/cloudinary.service';
import { CloudinaryModule } from './cloudinary/cloudinary.module';

@Module({
  imports: [PptModule, CloudinaryModule],
  controllers: [AppController],
  providers: [AppService, CloudinaryService],
})
export class AppModule {}
