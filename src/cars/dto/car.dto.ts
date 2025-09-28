import { IsString, IsNumber, IsOptional, IsIn, IsArray, IsBoolean } from 'class-validator';

export class CreateCarDto {
  // Required fields based on database
  @IsString()
  name: string;

  @IsNumber()
  price: number;

  @IsNumber()
  categoryId: number;

  @IsNumber()
  year: number;

  @IsString()
  model: string;

  @IsNumber()
  modelId: number;

  @IsNumber()
  brandId: number;

  @IsNumber()
  @IsOptional()
  stock?: number = 1;

  // Optional basic info
  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @IsOptional()
  originalPrice?: number;

  @IsString()
  @IsOptional()
  origin?: string;

  @IsString()
  @IsOptional()
  image?: string; // Main image URL

  // Car specific details
  @IsString()
  @IsIn(['local', 'international'])
  @IsOptional()
  stock_location?: 'local' | 'international' = 'local';

  @IsString()
  @IsIn(['available', 'pending', 'in-transit', 'clearing'])
  @IsOptional()
  import_status?: 'available' | 'pending' | 'in-transit' | 'clearing' = 'available';

  @IsString()
  @IsIn(['new', 'used', 'certified'])
  @IsOptional()
  car_condition?: 'new' | 'used' | 'certified' = 'new';

  @IsNumber()
  @IsOptional()
  mileage?: number;

  @IsString()
  @IsOptional()
  color?: string;

  @IsString()
  @IsOptional()
  interior_color?: string;

  @IsString()
  @IsOptional()
  vin_number?: string;

  @IsString()
  @IsOptional()
  registration_number?: string;

  // Dealer information
  @IsString()
  @IsOptional()
  dealer_name?: string = 'Gold Standard Cars';

  @IsString()
  @IsOptional()
  dealer_contact?: string;

  @IsString()
  @IsOptional()
  dealer_email?: string = 'dealer@goldstandardcars.com';

  @IsString()
  @IsOptional()
  dealer_phone?: string = '+254 712 345678';

  // Metadata
  @IsString()
  @IsIn(['KES', 'USD', 'EUR', 'GBP'])
  @IsOptional()
  currency?: string = 'KES';

  @IsBoolean()
  @IsOptional()
  isActive?: boolean = true;

  @IsBoolean()
  @IsOptional()
  isFeatured?: boolean = false;

  @IsBoolean()
  @IsOptional()
  negotiable?: boolean = true;

  @IsString()
  @IsIn(['fixed', 'negotiable', 'auction', 'quote_only'])
  @IsOptional()
  priceType?: string = 'negotiable';

  @IsNumber()
  @IsOptional()
  rating?: number = 0;

  @IsNumber()
  @IsOptional()
  reviewCount?: number = 0;

  @IsOptional()
  tags?: string[];
}

export class UpdateCarDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsNumber()
  @IsOptional()
  price?: number;

  @IsNumber()
  @IsOptional()
  categoryId?: number;

  @IsNumber()
  @IsOptional()
  year?: number;

  @IsString()
  @IsOptional()
  model?: string;

  @IsNumber()
  @IsOptional()
  modelId?: number;

  @IsNumber()
  @IsOptional()
  stock?: number;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @IsOptional()
  originalPrice?: number;


  @IsNumber()
  @IsOptional()
  brandId?: number;

  @IsString()
  @IsOptional()
  origin?: string;

  @IsString()
  @IsOptional()
  image?: string;

  @IsString()
  @IsIn(['local', 'international'])
  @IsOptional()
  stock_location?: 'local' | 'international';

  @IsString()
  @IsIn(['available', 'pending', 'in-transit', 'clearing'])
  @IsOptional()
  import_status?: 'available' | 'pending' | 'in-transit' | 'clearing';

  @IsString()
  @IsIn(['new', 'used', 'certified'])
  @IsOptional()
  car_condition?: 'new' | 'used' | 'certified';

  @IsNumber()
  @IsOptional()
  mileage?: number;

  @IsString()
  @IsOptional()
  color?: string;

  @IsString()
  @IsOptional()
  interior_color?: string;

  @IsString()
  @IsOptional()
  vin_number?: string;

  @IsString()
  @IsOptional()
  registration_number?: string;

  @IsString()
  @IsOptional()
  dealer_name?: string;

  @IsString()
  @IsOptional()
  dealer_contact?: string;

  @IsString()
  @IsOptional()
  dealer_email?: string;

  @IsString()
  @IsOptional()
  dealer_phone?: string;

  @IsString()
  @IsIn(['KES', 'USD', 'EUR', 'GBP'])
  @IsOptional()
  currency?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @IsBoolean()
  @IsOptional()
  isFeatured?: boolean;

  @IsNumber()
  @IsOptional()
  rating?: number;

  @IsNumber()
  @IsOptional()
  reviewCount?: number;

  @IsArray()
  @IsOptional()
  tags?: string[];

}

export class CarQueryDto {
  @IsString()
  @IsOptional()
  make?: string;

  @IsString()
  @IsOptional()
  model?: string;

  @IsString()
  @IsOptional()
  variant?: string;

  @IsNumber()
  @IsOptional()
  minPrice?: number;

  @IsNumber()
  @IsOptional()
  maxPrice?: number;

  @IsString()
  @IsOptional()
  @IsIn(['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'CHF', 'SEK', 'NOK', 'DKK'])
  targetCurrency?: string;

  @IsNumber()
  @IsOptional()
  minYear?: number;

  @IsNumber()
  @IsOptional()
  maxYear?: number;

  @IsNumber()
  @IsOptional()
  maxMileage?: number;

  @IsString()
  @IsOptional()
  @IsIn(['new', 'used'])
  condition?: 'new' | 'used';

  @IsString()
  @IsOptional()
  fuelType?: string;

  @IsString()
  @IsOptional()
  transmission?: string;

  @IsString()
  @IsOptional()
  @IsIn(['local', 'international'])
  stockType?: 'local' | 'international';

  @IsString()
  @IsOptional()
  location?: string;

  @IsNumber()
  @IsOptional()
  page?: number;

  @IsNumber()
  @IsOptional()
  limit?: number;
}
