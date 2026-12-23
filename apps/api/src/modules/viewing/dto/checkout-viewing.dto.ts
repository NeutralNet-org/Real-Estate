import { IsString, MinLength } from 'class-validator';

export class CheckoutViewingDto {
  @IsString()
  @MinLength(5, { message: 'Agent follow-up notes must be at least 5 characters long' })
  notes: string;
}
