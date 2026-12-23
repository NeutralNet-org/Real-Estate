import { IsString, MinLength } from 'class-validator';

export class CompleteInspectionDto {
  @IsString()
  @MinLength(5, { message: 'Notes must be at least 5 characters long' })
  notes: string;

  @IsString()
  @MinLength(5, { message: 'Findings must be at least 5 characters long' })
  findings: string;
}
