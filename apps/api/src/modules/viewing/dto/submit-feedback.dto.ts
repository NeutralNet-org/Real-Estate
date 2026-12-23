import { IsString, MinLength } from 'class-validator';

export class SubmitFeedbackDto {
  @IsString()
  @MinLength(5, { message: 'Feedback comments must be at least 5 characters long' })
  feedback: string;
}
