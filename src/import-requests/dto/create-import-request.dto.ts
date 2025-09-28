import {
  IsString,
  IsNumber,
  IsOptional,
  IsEnum,
  IsDateString,
  IsBoolean,
  Min,
  Max,
  Length,
  IsUrl,
  IsEmail,
  ValidateNested,
  IsArray,
} from 'class-validator';
import { Type } from 'class-transformer';
import {
  RequestType,
  Priority,
  VehicleCondition,
  Transmission,
  FuelType,
  DriveType,
  DeliveryTime,
} from '../entities/import-request.entity';

export class CreateImportRequestDto {
  @IsEnum(RequestType)
  requestType: RequestType;

  @IsEnum(Priority)
  @IsOptional()
  priority?: Priority;

  // Vehicle Information
  @IsString()
  @Length(1, 100)
  vehicleMake: string;

  @IsString()
  @Length(1, 100)
  vehicleModel: string;

  @IsNumber()
  @Min(1900)
  @Max(new Date().getFullYear() + 1)
  vehicleYear: number;

  @IsString()
  @IsOptional()
  @Length(1, 100)
  vehicleVariant?: string;

  @IsString()
  @IsOptional()
  @Length(1, 50)
  vehicleColor?: string;

  @IsString()
  @IsOptional()
  @Length(1, 50)
  vehicleInteriorColor?: string;

  @IsEnum(VehicleCondition)
  @IsOptional()
  vehicleCondition?: VehicleCondition;

  @IsNumber()
  @IsOptional()
  @Min(0)
  vehicleMileage?: number;

  @IsEnum(Transmission)
  @IsOptional()
  vehicleTransmission?: Transmission;

  @IsEnum(FuelType)
  @IsOptional()
  vehicleFuelType?: FuelType;

  @IsString()
  @IsOptional()
  @Length(1, 20)
  vehicleEngineSize?: string;

  @IsEnum(DriveType)
  @IsOptional()
  vehicleDriveType?: DriveType;

  @IsString()
  @IsOptional()
  @Length(1, 50)
  vehicleBodyType?: string;

  @IsNumber()
  @IsOptional()
  @Min(2)
  @Max(6)
  vehicleDoors?: number;

  @IsNumber()
  @IsOptional()
  @Min(2)
  @Max(9)
  vehicleSeats?: number;

  // Import/Quote Details
  @IsString()
  @IsOptional()
  @Length(1, 100)
  sourceCountry?: string;

  @IsString()
  @IsOptional()
  @Length(1, 100)
  destinationCountry?: string;

  @IsNumber()
  @IsOptional()
  @Min(0)
  estimatedPrice?: number;

  @IsString()
  @IsOptional()
  @Length(3, 3)
  currency?: string;

  @IsNumber()
  @IsOptional()
  @Min(0)
  budgetRangeMin?: number;

  @IsNumber()
  @IsOptional()
  @Min(0)
  budgetRangeMax?: number;

  @IsEnum(DeliveryTime)
  @IsOptional()
  preferredDeliveryTime?: DeliveryTime;

  @IsString()
  @IsOptional()
  specialRequirements?: string;

  // Additional Information
  @IsString()
  @IsOptional()
  @Length(17, 17)
  vinNumber?: string;

  @IsString()
  @IsOptional()
  @Length(1, 50)
  registrationNumber?: string;

  @IsString()
  @IsOptional()
  @Length(1, 255)
  currentLocation?: string;

  @IsString()
  @IsOptional()
  @Length(1, 255)
  sellerContact?: string;

  @IsUrl()
  @IsOptional()
  sellerWebsite?: string;

  // Request Details
  @IsString()
  @IsOptional()
  requestNotes?: string;
}

export class UpdateImportRequestDto {
  @IsEnum(Priority)
  @IsOptional()
  priority?: Priority;

  @IsString()
  @IsOptional()
  @Length(1, 100)
  vehicleMake?: string;

  @IsString()
  @IsOptional()
  @Length(1, 100)
  vehicleModel?: string;

  @IsNumber()
  @IsOptional()
  @Min(1900)
  @Max(new Date().getFullYear() + 1)
  vehicleYear?: number;

  @IsString()
  @IsOptional()
  @Length(1, 100)
  vehicleVariant?: string;

  @IsString()
  @IsOptional()
  @Length(1, 50)
  vehicleColor?: string;

  @IsString()
  @IsOptional()
  @Length(1, 50)
  vehicleInteriorColor?: string;

  @IsEnum(VehicleCondition)
  @IsOptional()
  vehicleCondition?: VehicleCondition;

  @IsNumber()
  @IsOptional()
  @Min(0)
  vehicleMileage?: number;

  @IsEnum(Transmission)
  @IsOptional()
  vehicleTransmission?: Transmission;

  @IsEnum(FuelType)
  @IsOptional()
  vehicleFuelType?: FuelType;

  @IsString()
  @IsOptional()
  @Length(1, 20)
  vehicleEngineSize?: string;

  @IsEnum(DriveType)
  @IsOptional()
  vehicleDriveType?: DriveType;

  @IsString()
  @IsOptional()
  @Length(1, 50)
  vehicleBodyType?: string;

  @IsNumber()
  @IsOptional()
  @Min(2)
  @Max(6)
  vehicleDoors?: number;

  @IsNumber()
  @IsOptional()
  @Min(2)
  @Max(9)
  vehicleSeats?: number;

  @IsString()
  @IsOptional()
  @Length(1, 100)
  sourceCountry?: string;

  @IsString()
  @IsOptional()
  @Length(1, 100)
  destinationCountry?: string;

  @IsNumber()
  @IsOptional()
  @Min(0)
  estimatedPrice?: number;

  @IsString()
  @IsOptional()
  @Length(3, 3)
  currency?: string;

  @IsNumber()
  @IsOptional()
  @Min(0)
  budgetRangeMin?: number;

  @IsNumber()
  @IsOptional()
  @Min(0)
  budgetRangeMax?: number;

  @IsEnum(DeliveryTime)
  @IsOptional()
  preferredDeliveryTime?: DeliveryTime;

  @IsString()
  @IsOptional()
  specialRequirements?: string;

  @IsString()
  @IsOptional()
  @Length(17, 17)
  vinNumber?: string;

  @IsString()
  @IsOptional()
  @Length(1, 50)
  registrationNumber?: string;

  @IsString()
  @IsOptional()
  @Length(1, 255)
  currentLocation?: string;

  @IsString()
  @IsOptional()
  @Length(1, 255)
  sellerContact?: string;

  @IsUrl()
  @IsOptional()
  sellerWebsite?: string;

  @IsString()
  @IsOptional()
  requestNotes?: string;
}

export class QuoteRequestDto {
  @IsNumber()
  @Min(0)
  quotedPrice: number;

  @IsString()
  @IsOptional()
  @Length(3, 3)
  currency?: string;

  @IsString()
  @IsOptional()
  adminNotes?: string;

  @IsString()
  @IsOptional()
  changeReason?: string;
}

export class StatusUpdateDto {
  @IsEnum(['pending', 'in_progress', 'quoted', 'approved', 'rejected', 'cancelled'])
  status: string;

  @IsString()
  @IsOptional()
  changeReason?: string;

  @IsString()
  @IsOptional()
  notes?: string;
}

export class CreateCommunicationDto {
  @IsString()
  message: string;

  @IsEnum(['text', 'quote', 'status_update', 'document', 'system'])
  @IsOptional()
  messageType?: string;

  @IsBoolean()
  @IsOptional()
  isInternal?: boolean;
}

export class ImportRequestFiltersDto {
  @IsOptional()
  @IsEnum(RequestType)
  requestType?: RequestType;

  @IsOptional()
  @IsEnum(['pending', 'in_progress', 'quoted', 'approved', 'rejected', 'cancelled'])
  status?: string;

  @IsOptional()
  @IsEnum(Priority)
  priority?: Priority;

  @IsOptional()
  @IsString()
  vehicleMake?: string;

  @IsOptional()
  @IsString()
  vehicleModel?: string;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  vehicleYear?: number;

  @IsOptional()
  @IsString()
  sourceCountry?: string;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  page?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  limit?: number;

  @IsOptional()
  @IsString()
  search?: string;
}
