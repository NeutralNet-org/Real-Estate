import { IsUUID, IsNumber, IsPositive, IsOptional } from 'class-validator';

export class CreateCommissionDto {
  @IsUUID('4', { message: 'Invalid agent profile ID' })
  agentId: string;

  @IsOptional()
  @IsUUID('4', { message: 'Invalid deal ID' })
  dealId?: string;

  @IsOptional()
  @IsUUID('4', { message: 'Invalid lease ID' })
  leaseId?: string;

  @IsNumber()
  @IsPositive({ message: 'Commission amount must be positive' })
  amount: number;
}
