import { IsEmail, IsString, MinLength, IsEnum, IsOptional } from 'class-validator';
import { UserRole, ClientType } from '@hybo/shared';

export class RegisterDto {
  @IsEmail({}, { message: 'Provide a valid email address' })
  email: string;

  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters long' })
  password: string;

  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsEnum(UserRole, { message: 'Invalid user role' })
  role: UserRole;

  @IsOptional()
  @IsEnum(ClientType, { message: 'Invalid client type' })
  clientType?: ClientType;
}
