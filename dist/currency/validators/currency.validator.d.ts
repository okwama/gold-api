import { ValidationOptions, ValidatorConstraintInterface, ValidationArguments } from 'class-validator';
export declare class IsSupportedCurrencyConstraint implements ValidatorConstraintInterface {
    private static supportedCurrencies;
    validate(currency: string, args: ValidationArguments): Promise<boolean>;
    defaultMessage(args: ValidationArguments): string;
    static setSupportedCurrencies(currencies: string[]): void;
}
export declare function IsSupportedCurrency(validationOptions?: ValidationOptions): (object: Object, propertyName: string) => void;
