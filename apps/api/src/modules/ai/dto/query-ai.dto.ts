import { IsString, MinLength } from 'class-validator';

export class QueryAiDto {
  @IsString()
  @MinLength(3, { message: 'Chatbot query must be at least 3 characters long' })
  query: string;
}
