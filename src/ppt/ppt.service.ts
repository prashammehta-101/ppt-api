import { Injectable } from '@nestjs/common';
import axios from 'axios';
import * as fs from 'fs';

import { CloudinaryService } from '../cloudinary/cloudinary.service';

@Injectable()
export class PptService {

  constructor(
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  async generatePpt(topic: string) {

    return {
      success: true,
      topic,
      message: 'API working correctly',
    };

  }

}