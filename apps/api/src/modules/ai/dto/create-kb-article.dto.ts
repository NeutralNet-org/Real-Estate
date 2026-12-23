import { IsString, MinLength } from 'class-validator';

export class CreateKbArticleDto {
  @IsString()
  @MinLength(3, { message: 'Title must be at least 3 characters long' })
  title: string;

  @IsString()
  @MinLength(10, { message: 'Content must be at least 10 characters long' })
  content: string;
}
