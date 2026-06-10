import { Injectable } from '@nestjs/common';
import { v2 as cloudinary } from 'cloudinary';
import * as dotenv from 'dotenv';

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

@Injectable()
export class CloudinaryService {

  async uploadFile(filePath: string) {

    const result = await cloudinary.uploader.upload(
      filePath,
      {
        resource_type: 'raw',
        folder: 'ppts',
      },
    );

    return result.secure_url;

  }

}