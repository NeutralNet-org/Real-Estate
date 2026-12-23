import { IsUUID, IsString, IsEnum, IsNumber, IsPositive, IsOptional, IsBoolean } from 'class-validator';
import { ListingStatus } from '@hybo/shared';

export class CreateListingDto {
  @IsUUID('4', { message: 'Invalid property ID' })
  propertyId: string;

  @IsString()
  @IsEnum(['Sale', 'Rent'], { message: 'Listing type must be either Sale or Rent' })
  listingType: string;

  @IsNumber()
  @IsPositive()
  price: number;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  deposit?: number;

  @IsOptional()
  @IsString()
  @IsEnum(['Monthly', 'Weekly', 'Daily'], { message: 'Rent period must be Monthly, Weekly, or Daily' })
  rentPeriod?: string;

  @IsOptional()
  @IsEnum(ListingStatus, { message: 'Invalid listing status' })
  status?: ListingStatus;

  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;
}
