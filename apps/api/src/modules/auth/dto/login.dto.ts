import { IsEmail, IsString } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Provide a valid email address' })
  email: string;

  @IsString()
  password: string;
}
