import { IsEnum, IsOptional, IsNumber, IsString, IsDecimal, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';
import { ApplicationType, EmploymentStatus, CreditScoreRange } from '../entities/financing-application.entity';

export class CreateFinancingApplicationDto {
  @IsEnum(ApplicationType)
  application_type: ApplicationType;

  @IsOptional()
  @IsString()
  vehicle_id?: string;

  @IsOptional()
  @IsString()
  vehicle_make?: string;

  @IsOptional()
  @IsString()
  vehicle_model?: string;

  @IsOptional()
  @IsNumber()
  @Min(1900)
  @Max(new Date().getFullYear() + 1)
  vehicle_year?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  vehicle_price?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  loan_amount?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  down_payment?: number;

  @IsOptional()
  @IsNumber()
  @Min(12)
  @Max(84)
  loan_term_months?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  monthly_payment?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(30)
  interest_rate?: number;

  @IsEnum(EmploymentStatus)
  employment_status: EmploymentStatus;

  @IsOptional()
  @IsNumber()
  @Min(0)
  annual_income?: number;

  @IsOptional()
  @IsEnum(CreditScoreRange)
  credit_score_range?: CreditScoreRange;

  @IsOptional()
  @IsNumber()
  @Min(0)
  existing_debt?: number;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class UpdateFinancingApplicationDto {
  @IsOptional()
  @IsEnum(ApplicationType)
  application_type?: ApplicationType;

  @IsOptional()
  @IsString()
  vehicle_id?: string;

  @IsOptional()
  @IsString()
  vehicle_make?: string;

  @IsOptional()
  @IsString()
  vehicle_model?: string;

  @IsOptional()
  @IsNumber()
  @Min(1900)
  @Max(new Date().getFullYear() + 1)
  vehicle_year?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  vehicle_price?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  loan_amount?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  down_payment?: number;

  @IsOptional()
  @IsNumber()
  @Min(12)
  @Max(84)
  loan_term_months?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  monthly_payment?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(30)
  interest_rate?: number;

  @IsOptional()
  @IsEnum(EmploymentStatus)
  employment_status?: EmploymentStatus;

  @IsOptional()
  @IsNumber()
  @Min(0)
  annual_income?: number;

  @IsOptional()
  @IsEnum(CreditScoreRange)
  credit_score_range?: CreditScoreRange;

  @IsOptional()
  @IsNumber()
  @Min(0)
  existing_debt?: number;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class FinancingApplicationResponseDto {
  id: number;
  user_id: number;
  application_type: ApplicationType;
  vehicle_id?: string;
  vehicle_make?: string;
  vehicle_model?: string;
  vehicle_year?: number;
  vehicle_price?: number;
  loan_amount?: number;
  down_payment?: number;
  loan_term_months?: number;
  monthly_payment?: number;
  interest_rate?: number;
  employment_status: EmploymentStatus;
  annual_income?: number;
  credit_score_range?: CreditScoreRange;
  existing_debt?: number;
  status: string;
  approval_amount?: number;
  approved_rate?: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

