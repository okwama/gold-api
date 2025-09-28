import { IsString, IsNumber, IsOptional, IsIn } from 'class-validator';
import { IsSupportedCurrency } from '../validators/currency.validator';

export class ConvertCurrencyDto {
  @IsNumber()
  amount: number;

  @IsString()
  @IsSupportedCurrency()
  fromCurrency: string;

  @IsString()
  @IsSupportedCurrency()
  toCurrency: string;
}

export class ExchangeRateDto {
  @IsString()
  @IsSupportedCurrency()
  fromCurrency: string;

  @IsString()
  @IsSupportedCurrency()
  toCurrency: string;
}

export class BatchConvertDto {
  @IsNumber({}, { each: true })
  amounts: number[];

  @IsString()
  @IsSupportedCurrency()
  fromCurrency: string;

  @IsString()
  @IsSupportedCurrency()
  toCurrency: string;
}
