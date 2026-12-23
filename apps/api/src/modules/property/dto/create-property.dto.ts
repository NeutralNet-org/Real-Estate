import { IsString, IsOptional, IsEnum, IsNumber, IsPositive, IsInt, Min, IsUUID } from 'class-validator';
import { PropertyType, PropertyStatus } from '@hybo/shared';

export class CreatePropertyDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsEnum(PropertyType, { message: 'Invalid property type' })
  propertyType: PropertyType;

  @IsOptional()
  @IsEnum(PropertyStatus, { message: 'Invalid property status' })
  status?: PropertyStatus;

  @IsNumber()
  @IsPositive()
  price: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  bedrooms?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  bathrooms?: number;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  sizeSqft?: number;

  @IsString()
  address: string;

  @IsUUID('4', { message: 'Invalid branch ID' })
  branchId: string;

  @IsOptional()
  @IsUUID('4', { message: 'Invalid owner ID' })
  ownerId?: string;

  @IsOptional()
  @IsUUID('4', { message: 'Invalid assigned agent ID' })
  assignedAgentId?: string;
}
