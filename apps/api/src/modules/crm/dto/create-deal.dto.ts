import { IsOptional, IsUUID, IsEnum, IsNumber, IsPositive } from 'class-validator';

export class CreateDealDto {
  @IsOptional()
  @IsUUID('4', { message: 'Invalid source offer ID' })
  offerId?: string;

  @IsEnum(['PIPELINE', 'UNDER_CONTRACT', 'CLOSED_WON', 'CLOSED_LOST'], { message: 'Stage must be PIPELINE, UNDER_CONTRACT, CLOSED_WON, or CLOSED_LOST' })
  stage: string;

  @IsNumber()
  @IsPositive()
  value: number;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  commission?: number;
}
