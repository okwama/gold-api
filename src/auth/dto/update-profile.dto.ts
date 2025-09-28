import { IsString, IsEmail, IsOptional, IsPhoneNumber, MinLength, MaxLength, Matches } from 'class-validator';

export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  full_name?: string;

  @IsOptional()
  @IsEmail({}, { message: 'Please provide a valid email address' })
  email?: string;

  @IsOptional()
  @IsString()
  @MinLength(10)
  @MaxLength(20)
  @Matches(/^[+]?[\d\s\-\(\)]+$/, { message: 'Please provide a valid phone number' })
  phone_number?: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  location?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  bio?: string;
}
