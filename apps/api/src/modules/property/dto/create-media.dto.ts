import { IsEnum, IsUrl, IsInt, IsOptional } from 'class-validator';

export enum MediaType {
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
  VR_TOUR = 'VR_TOUR',
  DOCUMENT = 'DOCUMENT',
  FLOOR_PLAN = 'FLOOR_PLAN',
}

export class CreateMediaDto {
  @IsEnum(MediaType, { message: 'Invalid media type' })
  mediaType: MediaType;

  @IsUrl({}, { message: 'Provide a valid asset URL link' })
  url: string;

  @IsOptional()
  @IsInt()
  sortOrder?: number;
}
