import { IsString } from 'class-validator';

export class CreatePptDto {
  @IsString()
    topic!: string;
}