import { IsUUID, IsOptional, IsString, IsEnum } from 'class-validator';
import { MaintenancePriority } from '@hybo/shared';

export class CreateRequestDto {
  @IsUUID('4', { message: 'Invalid property ID' })
  propertyId: string;

  @IsOptional()
  @IsUUID('4', { message: 'Invalid lease ID' })
  leaseId?: string;

  @IsUUID('4', { message: 'Invalid reporter client profile ID' })
  reporterId: string;

  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsEnum(MaintenancePriority, { message: 'Priority must be LOW, MEDIUM, HIGH, or EMERGENCY' })
  priority: MaintenancePriority;
}
