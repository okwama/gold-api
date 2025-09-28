import { Injectable, Logger, BadRequestException, Inject } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { firstValueFrom } from 'rxjs';
import {
  ExchangeRate,
  ExchangeRateResponse,
  ConvertedPrice,
  BatchConvertedPrices,
  SupportedCurrencies,
} from './interfaces/currency.interface';
import { IsSupportedCurrencyConstraint } from './validators/currency.validator';

@Injectable()
export class CurrencyService {
  private readonly logger = new Logger(CurrencyService.name);
  private supportedCurrencies: SupportedCurrencies[] = [];
  private currenciesLoaded: boolean = false;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  /**
   * Get exchange rate between two currencies
   */
  async getExchangeRate(fromCurrency: string, toCurrency: string): Promise<ExchangeRate> {
    if (fromCurrency === toCurrency) {
      return {
        fromCurrency,
        toCurrency,
        rate: 1,
        timestamp: new Date(),
        source: 'same-currency',
      };
    }

    const cacheKey = `exchange_rate_${fromCurrency}_${toCurrency}`;
    
    try {
      // Try to get from cache first
      const cachedRate = await this.cacheManager.get<ExchangeRate>(cacheKey);
      if (cachedRate) {
        this.logger.debug(`Cache hit for ${fromCurrency} to ${toCurrency}`);
        return cachedRate;
      }

      // Fetch from API
      const rate = await this.fetchExchangeRate(fromCurrency, toCurrency);
      
      // Cache the result for 1 hour
      await this.cacheManager.set(cacheKey, rate, 3600000);
      
      this.logger.log(`Exchange rate fetched: ${fromCurrency} to ${toCurrency} = ${rate.rate}`);
      return rate;
    } catch (error) {
      this.logger.error(`Failed to get exchange rate: ${error.message}`);
      throw new BadRequestException(`Unable to get exchange rate for ${fromCurrency} to ${toCurrency}`);
    }
  }

  /**
   * Convert amount from one currency to another
   */
  async convertCurrency(
    amount: number,
    fromCurrency: string,
    toCurrency: string,
  ): Promise<ConvertedPrice> {
    if (amount < 0) {
      throw new BadRequestException('Amount cannot be negative');
    }

    const exchangeRate = await this.getExchangeRate(fromCurrency, toCurrency);
    const convertedAmount = amount * exchangeRate.rate;

    return {
      originalAmount: amount,
      convertedAmount: Math.round(convertedAmount * 100) / 100, // Round to 2 decimal places
      fromCurrency,
      toCurrency,
      exchangeRate: exchangeRate.rate,
      timestamp: exchangeRate.timestamp,
    };
  }

  /**
   * Convert multiple amounts at once (batch conversion)
   */
  async batchConvertCurrency(
    amounts: number[],
    fromCurrency: string,
    toCurrency: string,
  ): Promise<BatchConvertedPrices> {
    if (amounts.some(amount => amount < 0)) {
      throw new BadRequestException('Amounts cannot be negative');
    }

    const exchangeRate = await this.getExchangeRate(fromCurrency, toCurrency);
    const convertedAmounts = amounts.map(amount => 
      Math.round(amount * exchangeRate.rate * 100) / 100
    );

    return {
      originalAmounts: amounts,
      convertedAmounts,
      fromCurrency,
      toCurrency,
      exchangeRate: exchangeRate.rate,
      timestamp: exchangeRate.timestamp,
    };
  }

  /**
   * Get all supported currencies from database
   */
  async getSupportedCurrencies(): Promise<SupportedCurrencies[]> {
    if (!this.currenciesLoaded) {
      await this.loadSupportedCurrencies();
    }
    return this.supportedCurrencies;
  }

  /**
   * Load supported currencies from database or API
   */
  private async loadSupportedCurrencies(): Promise<void> {
    try {
      // TODO: Replace with actual database query when DB is set up
      // For now, use a comprehensive list including KES
      this.supportedCurrencies = [
        { code: 'KES', name: 'Kenyan Shilling', symbol: 'KSh', locale: 'en-KE' },
        { code: 'USD', name: 'US Dollar', symbol: '$', locale: 'en-US' },
        { code: 'EUR', name: 'Euro', symbol: '€', locale: 'de-DE' },
        { code: 'GBP', name: 'British Pound', symbol: '£', locale: 'en-GB' },
        { code: 'JPY', name: 'Japanese Yen', symbol: '¥', locale: 'ja-JP' },
        { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', locale: 'en-CA' },
        { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', locale: 'en-AU' },
        { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', locale: 'de-CH' },
        { code: 'SEK', name: 'Swedish Krona', symbol: 'kr', locale: 'sv-SE' },
        { code: 'NOK', name: 'Norwegian Krone', symbol: 'kr', locale: 'nb-NO' },
        { code: 'DKK', name: 'Danish Krone', symbol: 'kr', locale: 'da-DK' },
        { code: 'ZAR', name: 'South African Rand', symbol: 'R', locale: 'en-ZA' },
        { code: 'NGN', name: 'Nigerian Naira', symbol: '₦', locale: 'en-NG' },
        { code: 'GHS', name: 'Ghanaian Cedi', symbol: '₵', locale: 'en-GH' },
        { code: 'EGP', name: 'Egyptian Pound', symbol: '£', locale: 'en-EG' },
      ];
      
      this.currenciesLoaded = true;
      this.logger.log(`Loaded ${this.supportedCurrencies.length} supported currencies from configuration`);
      
      // Update the validator with supported currencies
      const currencyCodes = this.supportedCurrencies.map(c => c.code);
      IsSupportedCurrencyConstraint.setSupportedCurrencies(currencyCodes);
    } catch (error) {
      this.logger.error('Failed to load supported currencies:', error);
      // Fallback to minimal set
      this.supportedCurrencies = [
        { code: 'KES', name: 'Kenyan Shilling', symbol: 'KSh', locale: 'en-KE' },
        { code: 'USD', name: 'US Dollar', symbol: '$', locale: 'en-US' },
      ];
      this.currenciesLoaded = true;
      
      // Update the validator with fallback currencies
      const currencyCodes = this.supportedCurrencies.map(c => c.code);
      IsSupportedCurrencyConstraint.setSupportedCurrencies(currencyCodes);
    }
  }

  /**
   * Check if currency is supported
   */
  async isCurrencySupported(currency: string): Promise<boolean> {
    if (!this.currenciesLoaded) {
      await this.loadSupportedCurrencies();
    }
    return this.supportedCurrencies.some(curr => curr.code === currency);
  }

  /**
   * Fetch exchange rate from external API
   */
  private async fetchExchangeRate(fromCurrency: string, toCurrency: string): Promise<ExchangeRate> {
    const apiKey = this.configService.get<string>('EXCHANGE_RATE_API_KEY');
    const apiUrl = this.configService.get<string>('EXCHANGE_RATE_API_URL', 'https://api.exchangerate-api.com/v4');

    try {
      // Using the configured API with your API key
      const response = await firstValueFrom(
        this.httpService.get<ExchangeRateResponse>(
          `${apiUrl}/latest/${fromCurrency}`
        )
      );

      const rate = response.data.rates[toCurrency];
      if (!rate) {
        throw new Error(`Currency ${toCurrency} not found in response`);
      }

      this.logger.log(`Successfully fetched rate from API: ${fromCurrency} to ${toCurrency} = ${rate}`);
      return {
        fromCurrency,
        toCurrency,
        rate,
        timestamp: new Date(),
        source: 'exchangerate-api.com',
      };
    } catch (error) {
      this.logger.error(`Primary API fetch failed: ${error.message}`);
      
      // Fallback to Fixer.io API if the first one fails
      try {
        const fallbackResponse = await firstValueFrom(
          this.httpService.get(
            `https://api.fixer.io/latest?access_key=${apiKey}&base=${fromCurrency}&symbols=${toCurrency}`
          )
        );
        
        const rate = fallbackResponse.data.rates[toCurrency];
        this.logger.log(`Successfully fetched rate from fallback API: ${fromCurrency} to ${toCurrency} = ${rate}`);
        return {
          fromCurrency,
          toCurrency,
          rate,
          timestamp: new Date(),
          source: 'fixer.io',
        };
      } catch (fallbackError) {
        this.logger.error(`Fallback API also failed: ${fallbackError.message}`);
        
        // Try one more API as final fallback
        try {
          const finalFallbackResponse = await firstValueFrom(
            this.httpService.get(
              `https://api.exchangerate.host/latest?base=${fromCurrency}&symbols=${toCurrency}`
            )
          );
          
          const rate = finalFallbackResponse.data.rates[toCurrency];
          this.logger.log(`Successfully fetched rate from final fallback API: ${fromCurrency} to ${toCurrency} = ${rate}`);
          return {
            fromCurrency,
            toCurrency,
            rate,
            timestamp: new Date(),
            source: 'exchangerate.host',
          };
        } catch (finalError) {
          this.logger.error(`All APIs failed: ${finalError.message}`);
          throw new BadRequestException(`Unable to fetch exchange rate for ${fromCurrency} to ${toCurrency}. All APIs are currently unavailable.`);
        }
      }
    }
  }

}
