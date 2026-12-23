import { IsUUID, IsNumber, IsPositive } from 'class-validator';

export class AssignContractorDto {
  @IsUUID('4', { message: 'Invalid contractor profile ID' })
  contractorId: string;

  @IsNumber()
  @IsPositive({ message: 'Estimated cost must be a positive number' })
  estimatedCost: number;
}
