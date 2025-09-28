export declare class ConvertCurrencyDto {
    amount: number;
    fromCurrency: string;
    toCurrency: string;
}
export declare class ExchangeRateDto {
    fromCurrency: string;
    toCurrency: string;
}
export declare class BatchConvertDto {
    amounts: number[];
    fromCurrency: string;
    toCurrency: string;
}
