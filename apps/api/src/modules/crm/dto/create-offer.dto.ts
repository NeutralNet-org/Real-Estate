import { IsUUID, IsNumber, IsPositive, IsOptional, IsEnum } from 'class-validator';

export class CreateOfferDto {
  @IsUUID('4', { message: 'Invalid listing ID' })
  listingId: string;

  @IsUUID('4', { message: 'Invalid buyer client profile ID' })
  buyerId: string;

  @IsNumber()
  @IsPositive()
  amount: number;

  @IsOptional()
  @IsEnum(['PENDING', 'ACCEPTED', 'REJECTED', 'WITHDRAWN'], { message: 'Status must be PENDING, ACCEPTED, REJECTED, or WITHDRAWN' })
  status?: string;
}
