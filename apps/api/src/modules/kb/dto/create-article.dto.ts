import { IsString, MinLength, IsOptional, IsEnum, IsNumber, IsPositive } from 'class-validator';

export class CreateArticleDto {
  @IsString()
  @MinLength(3, { message: 'Title must be at least 3 characters long' })
  title: string;

  @IsString()
  @MinLength(10, { message: 'Content must be at least 10 characters long' })
  content: string;

  @IsOptional()
  @IsEnum(['POLICY', 'FAQ', 'LEGAL'], { message: 'Category must be POLICY, FAQ, or LEGAL' })
  category?: string;

  @IsOptional()
  @IsString()
  fileUrl?: string;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  fileSize?: number;

  @IsOptional()
  @IsString()
  fileType?: string;
}
