"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var CurrencyService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrencyService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const axios_1 = require("@nestjs/axios");
const cache_manager_1 = require("@nestjs/cache-manager");
const rxjs_1 = require("rxjs");
const currency_validator_1 = require("./validators/currency.validator");
let CurrencyService = CurrencyService_1 = class CurrencyService {
    httpService;
    configService;
    cacheManager;
    logger = new common_1.Logger(CurrencyService_1.name);
    supportedCurrencies = [];
    currenciesLoaded = false;
    constructor(httpService, configService, cacheManager) {
        this.httpService = httpService;
        this.configService = configService;
        this.cacheManager = cacheManager;
    }
    async getExchangeRate(fromCurrency, toCurrency) {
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
            const cachedRate = await this.cacheManager.get(cacheKey);
            if (cachedRate) {
                this.logger.debug(`Cache hit for ${fromCurrency} to ${toCurrency}`);
                return cachedRate;
            }
            const rate = await this.fetchExchangeRate(fromCurrency, toCurrency);
            await this.cacheManager.set(cacheKey, rate, 3600000);
            this.logger.log(`Exchange rate fetched: ${fromCurrency} to ${toCurrency} = ${rate.rate}`);
            return rate;
        }
        catch (error) {
            this.logger.error(`Failed to get exchange rate: ${error.message}`);
            throw new common_1.BadRequestException(`Unable to get exchange rate for ${fromCurrency} to ${toCurrency}`);
        }
    }
    async convertCurrency(amount, fromCurrency, toCurrency) {
        if (amount < 0) {
            throw new common_1.BadRequestException('Amount cannot be negative');
        }
        const exchangeRate = await this.getExchangeRate(fromCurrency, toCurrency);
        const convertedAmount = amount * exchangeRate.rate;
        return {
            originalAmount: amount,
            convertedAmount: Math.round(convertedAmount * 100) / 100,
            fromCurrency,
            toCurrency,
            exchangeRate: exchangeRate.rate,
            timestamp: exchangeRate.timestamp,
        };
    }
    async batchConvertCurrency(amounts, fromCurrency, toCurrency) {
        if (amounts.some(amount => amount < 0)) {
            throw new common_1.BadRequestException('Amounts cannot be negative');
        }
        const exchangeRate = await this.getExchangeRate(fromCurrency, toCurrency);
        const convertedAmounts = amounts.map(amount => Math.round(amount * exchangeRate.rate * 100) / 100);
        return {
            originalAmounts: amounts,
            convertedAmounts,
            fromCurrency,
            toCurrency,
            exchangeRate: exchangeRate.rate,
            timestamp: exchangeRate.timestamp,
        };
    }
    async getSupportedCurrencies() {
        if (!this.currenciesLoaded) {
            await this.loadSupportedCurrencies();
        }
        return this.supportedCurrencies;
    }
    async loadSupportedCurrencies() {
        try {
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
            const currencyCodes = this.supportedCurrencies.map(c => c.code);
            currency_validator_1.IsSupportedCurrencyConstraint.setSupportedCurrencies(currencyCodes);
        }
        catch (error) {
            this.logger.error('Failed to load supported currencies:', error);
            this.supportedCurrencies = [
                { code: 'KES', name: 'Kenyan Shilling', symbol: 'KSh', locale: 'en-KE' },
                { code: 'USD', name: 'US Dollar', symbol: '$', locale: 'en-US' },
            ];
            this.currenciesLoaded = true;
            const currencyCodes = this.supportedCurrencies.map(c => c.code);
            currency_validator_1.IsSupportedCurrencyConstraint.setSupportedCurrencies(currencyCodes);
        }
    }
    async isCurrencySupported(currency) {
        if (!this.currenciesLoaded) {
            await this.loadSupportedCurrencies();
        }
        return this.supportedCurrencies.some(curr => curr.code === currency);
    }
    async fetchExchangeRate(fromCurrency, toCurrency) {
        const apiKey = this.configService.get('EXCHANGE_RATE_API_KEY');
        const apiUrl = this.configService.get('EXCHANGE_RATE_API_URL', 'https://api.exchangerate-api.com/v4');
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${apiUrl}/latest/${fromCurrency}`));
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
        }
        catch (error) {
            this.logger.error(`Primary API fetch failed: ${error.message}`);
            try {
                const fallbackResponse = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`https://api.fixer.io/latest?access_key=${apiKey}&base=${fromCurrency}&symbols=${toCurrency}`));
                const rate = fallbackResponse.data.rates[toCurrency];
                this.logger.log(`Successfully fetched rate from fallback API: ${fromCurrency} to ${toCurrency} = ${rate}`);
                return {
                    fromCurrency,
                    toCurrency,
                    rate,
                    timestamp: new Date(),
                    source: 'fixer.io',
                };
            }
            catch (fallbackError) {
                this.logger.error(`Fallback API also failed: ${fallbackError.message}`);
                try {
                    const finalFallbackResponse = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`https://api.exchangerate.host/latest?base=${fromCurrency}&symbols=${toCurrency}`));
                    const rate = finalFallbackResponse.data.rates[toCurrency];
                    this.logger.log(`Successfully fetched rate from final fallback API: ${fromCurrency} to ${toCurrency} = ${rate}`);
                    return {
                        fromCurrency,
                        toCurrency,
                        rate,
                        timestamp: new Date(),
                        source: 'exchangerate.host',
                    };
                }
                catch (finalError) {
                    this.logger.error(`All APIs failed: ${finalError.message}`);
                    throw new common_1.BadRequestException(`Unable to fetch exchange rate for ${fromCurrency} to ${toCurrency}. All APIs are currently unavailable.`);
                }
            }
        }
    }
};
exports.CurrencyService = CurrencyService;
exports.CurrencyService = CurrencyService = CurrencyService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [axios_1.HttpService,
        config_1.ConfigService, Object])
], CurrencyService);
//# sourceMappingURL=currency.service.js.map