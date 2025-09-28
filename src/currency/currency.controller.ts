import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  HttpStatus,
  HttpCode,
  UseGuards,
  Logger,
} from '@nestjs/common';
import { CurrencyService } from './currency.service';
import {
  ConvertCurrencyDto,
  ExchangeRateDto,
  BatchConvertDto,
} from './dto/currency.dto';
import {
  ExchangeRate,
  ConvertedPrice,
  BatchConvertedPrices,
  SupportedCurrencies,
} from './interfaces/currency.interface';

@Controller('currency')
export class CurrencyController {
  private readonly logger = new Logger(CurrencyController.name);

  constructor(private readonly currencyService: CurrencyService) {}

  /**
   * Get exchange rate between two currencies
   * GET /currency/rate?from=USD&to=EUR
   */
  @Get('rate')
  @HttpCode(HttpStatus.OK)
  async getExchangeRate(
    @Query('from') fromCurrency: string,
    @Query('to') toCurrency: string,
  ): Promise<ExchangeRate> {
    this.logger.log(`Getting exchange rate: ${fromCurrency} to ${toCurrency}`);
    return this.currencyService.getExchangeRate(fromCurrency, toCurrency);
  }

  /**
   * Convert amount from one currency to another
   * POST /currency/convert
   */
  @Post('convert')
  @HttpCode(HttpStatus.OK)
  async convertCurrency(@Body() convertDto: ConvertCurrencyDto): Promise<ConvertedPrice> {
    this.logger.log(`Converting ${convertDto.amount} ${convertDto.fromCurrency} to ${convertDto.toCurrency}`);
    return this.currencyService.convertCurrency(
      convertDto.amount,
      convertDto.fromCurrency,
      convertDto.toCurrency,
    );
  }

  /**
   * Convert multiple amounts at once
   * POST /currency/batch-convert
   */
  @Post('batch-convert')
  @HttpCode(HttpStatus.OK)
  async batchConvertCurrency(@Body() batchConvertDto: BatchConvertDto): Promise<BatchConvertedPrices> {
    this.logger.log(`Batch converting ${batchConvertDto.amounts.length} amounts from ${batchConvertDto.fromCurrency} to ${batchConvertDto.toCurrency}`);
    return this.currencyService.batchConvertCurrency(
      batchConvertDto.amounts,
      batchConvertDto.fromCurrency,
      batchConvertDto.toCurrency,
    );
  }

  /**
   * Get all supported currencies
   * GET /currency/supported
   */
  @Get('supported')
  @HttpCode(HttpStatus.OK)
  async getSupportedCurrencies(): Promise<SupportedCurrencies[]> {
    this.logger.log('Getting supported currencies');
    return await this.currencyService.getSupportedCurrencies();
  }

  /**
   * Check if currency is supported
   * GET /currency/supported/:currency
   */
  @Get('supported/:currency')
  @HttpCode(HttpStatus.OK)
  async isCurrencySupported(@Param('currency') currency: string): Promise<{ supported: boolean }> {
    this.logger.log(`Checking if currency ${currency} is supported`);
    const supported = await this.currencyService.isCurrencySupported(currency);
    return { supported };
  }

  /**
   * Quick convert endpoint with query parameters
   * GET /currency/quick-convert?amount=100&from=USD&to=EUR
   */
  @Get('quick-convert')
  @HttpCode(HttpStatus.OK)
  async quickConvert(
    @Query('amount') amount: string,
    @Query('from') fromCurrency: string,
    @Query('to') toCurrency: string,
  ): Promise<ConvertedPrice> {
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount)) {
      throw new Error('Amount must be a valid number');
    }

    this.logger.log(`Quick converting ${numericAmount} ${fromCurrency} to ${toCurrency}`);
    return this.currencyService.convertCurrency(numericAmount, fromCurrency, toCurrency);
  }
}
