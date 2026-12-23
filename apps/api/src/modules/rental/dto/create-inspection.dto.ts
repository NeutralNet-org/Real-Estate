import { IsUUID, IsOptional, IsEnum, IsDateString } from 'class-validator';

export class CreateInspectionDto {
  @IsUUID('4', { message: 'Invalid property ID' })
  propertyId: string;

  @IsOptional()
  @IsUUID('4', { message: 'Invalid lease ID' })
  leaseId?: string;

  @IsUUID('4', { message: 'Invalid inspector agent profile ID' })
  inspectorId: string;

  @IsEnum(['MOVE_IN', 'MOVE_OUT', 'ROUTINE'], { message: 'Type must be MOVE_IN, MOVE_OUT, or ROUTINE' })
  inspectionType: string;

  @IsDateString({}, { message: 'Provide a valid ISO date for the audit' })
  inspectionDate: string;
}
