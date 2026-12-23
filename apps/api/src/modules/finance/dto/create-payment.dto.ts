import { IsUUID, IsNumber, IsPositive, IsString, IsOptional, IsEnum } from 'class-validator';

export class CreatePaymentDto {
  @IsOptional()
  @IsUUID('4', { message: 'Invalid lease ID' })
  leaseId?: string;

  @IsNumber()
  @IsPositive({ message: 'Amount must be positive' })
  amount: number;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsEnum(['CARD', 'BANK_TRANSFER', 'CASH'], { message: 'Payment method must be CARD, BANK_TRANSFER, or CASH' })
  paymentMethod: string;

  @IsOptional()
  @IsEnum(['PENDING', 'COMPLETED', 'FAILED'], { message: 'Status must be PENDING, COMPLETED, or FAILED' })
  status?: string;

  @IsOptional()
  @IsString()
  transactionRef?: string;

  @IsOptional()
  @IsUUID('4', { message: 'Invalid rent schedule ID' })
  rentScheduleId?: string;
}
