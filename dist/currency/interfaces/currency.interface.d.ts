export interface ExchangeRate {
    fromCurrency: string;
    toCurrency: string;
    rate: number;
    timestamp: Date;
    source: string;
}
export interface ExchangeRateResponse {
    success: boolean;
    rates: Record<string, number>;
    base: string;
    date: string;
}
export interface ConvertedPrice {
    originalAmount: number;
    convertedAmount: number;
    fromCurrency: string;
    toCurrency: string;
    exchangeRate: number;
    timestamp: Date;
}
export interface BatchConvertedPrices {
    originalAmounts: number[];
    convertedAmounts: number[];
    fromCurrency: string;
    toCurrency: string;
    exchangeRate: number;
    timestamp: Date;
}
export interface SupportedCurrencies {
    code: string;
    name: string;
    symbol: string;
    locale: string;
}
