import {
  IsString,
  IsEmail,
  IsOptional,
  IsUUID,
  IsEnum,
  IsBoolean,
  IsInt,
  Max,
  Min,
  MinLength,
  MaxLength,
} from 'class-validator';

export class CreateEnquiryDto {
  @IsString()
  @MinLength(2, { message: 'Name must be at least 2 characters' })
  @MaxLength(120)
  name: string;

  @IsEmail({}, { message: 'Provide a valid email address' })
  email: string;

  @IsOptional()
  @IsString()
  @MaxLength(40)
  phone?: string;

  @IsString()
  @MinLength(10, { message: 'Message must be at least 10 characters' })
  @MaxLength(2000)
  message: string;

  @IsOptional()
  @IsUUID('4', { message: 'Invalid client profile ID' })
  clientId?: string;

  @IsOptional()
  @IsUUID('4', { message: 'Invalid property listing ID' })
  listingId?: string;

  @IsOptional()
  @IsEnum(['PENDING', 'IN_PROGRESS', 'RESOLVED'], {
    message: 'Status must be PENDING, IN_PROGRESS, or RESOLVED',
  })
  status?: string;

  @IsOptional()
  @IsBoolean()
  consentAccepted?: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(10)
  locale?: string;

  @IsOptional()
  @IsString()
  @MaxLength(180)
  attachmentName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  attachmentMime?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5 * 1024 * 1024, { message: 'Attachment size must not exceed 5 MB' })
  attachmentSize?: number;
}
