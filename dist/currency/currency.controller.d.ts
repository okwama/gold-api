import { CurrencyService } from './currency.service';
import { ConvertCurrencyDto, BatchConvertDto } from './dto/currency.dto';
import { ExchangeRate, ConvertedPrice, BatchConvertedPrices, SupportedCurrencies } from './interfaces/currency.interface';
export declare class CurrencyController {
    private readonly currencyService;
    private readonly logger;
    constructor(currencyService: CurrencyService);
    getExchangeRate(fromCurrency: string, toCurrency: string): Promise<ExchangeRate>;
    convertCurrency(convertDto: ConvertCurrencyDto): Promise<ConvertedPrice>;
    batchConvertCurrency(batchConvertDto: BatchConvertDto): Promise<BatchConvertedPrices>;
    getSupportedCurrencies(): Promise<SupportedCurrencies[]>;
    isCurrencySupported(currency: string): Promise<{
        supported: boolean;
    }>;
    quickConvert(amount: string, fromCurrency: string, toCurrency: string): Promise<ConvertedPrice>;
}
