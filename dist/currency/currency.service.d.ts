import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import type { Cache } from 'cache-manager';
import { ExchangeRate, ConvertedPrice, BatchConvertedPrices, SupportedCurrencies } from './interfaces/currency.interface';
export declare class CurrencyService {
    private readonly httpService;
    private readonly configService;
    private cacheManager;
    private readonly logger;
    private supportedCurrencies;
    private currenciesLoaded;
    constructor(httpService: HttpService, configService: ConfigService, cacheManager: Cache);
    getExchangeRate(fromCurrency: string, toCurrency: string): Promise<ExchangeRate>;
    convertCurrency(amount: number, fromCurrency: string, toCurrency: string): Promise<ConvertedPrice>;
    batchConvertCurrency(amounts: number[], fromCurrency: string, toCurrency: string): Promise<BatchConvertedPrices>;
    getSupportedCurrencies(): Promise<SupportedCurrencies[]>;
    private loadSupportedCurrencies;
    isCurrencySupported(currency: string): Promise<boolean>;
    private fetchExchangeRate;
}
