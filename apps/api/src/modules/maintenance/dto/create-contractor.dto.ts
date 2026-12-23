import { IsString, IsEmail, IsNotEmpty } from 'class-validator';

export class CreateContractorDto {
  @IsString()
  @IsNotEmpty({ message: 'Contractor name is required' })
  name: string;

  @IsString()
  @IsNotEmpty({ message: 'Specialty is required (e.g. Plumber, Electrician)' })
  specialty: string;

  @IsString()
  @IsNotEmpty({ message: 'Phone number is required' })
  phone: string;

  @IsEmail({}, { message: 'Provide a valid email address' })
  email: string;
}
