import { IsUUID, IsDateString, IsNumber, IsPositive, IsInt, Min, Max } from 'class-validator';

export class CreateLeaseDto {
  @IsUUID('4', { message: 'Invalid property ID' })
  propertyId: string;

  @IsUUID('4', { message: 'Invalid tenant client profile ID' })
  tenantProfileId: string;

  @IsUUID('4', { message: 'Invalid landlord client profile ID' })
  landlordProfileId: string;

  @IsDateString({}, { message: 'Provide a valid ISO start date' })
  startDate: string;

  @IsDateString({}, { message: 'Provide a valid ISO end date' })
  endDate: string;

  @IsNumber()
  @IsPositive()
  rentAmount: number;

  @IsNumber()
  @IsPositive()
  depositAmount: number;

  @IsInt()
  @Min(1)
  @Max(31)
  rentDueDay: number;
}
