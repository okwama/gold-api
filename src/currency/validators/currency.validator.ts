import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from 'class-validator';

@ValidatorConstraint({ async: true })
export class IsSupportedCurrencyConstraint implements ValidatorConstraintInterface {
  private static supportedCurrencies: string[] = [];

  async validate(currency: string, args: ValidationArguments) {
    // If we don't have the currencies loaded yet, allow common currencies
    if (IsSupportedCurrencyConstraint.supportedCurrencies.length === 0) {
      const commonCurrencies = ['KES', 'USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'CHF', 'SEK', 'NOK', 'DKK', 'ZAR', 'NGN', 'GHS', 'EGP'];
      return commonCurrencies.includes(currency);
    }
    
    return IsSupportedCurrencyConstraint.supportedCurrencies.includes(currency);
  }

  defaultMessage(args: ValidationArguments) {
    return `Currency must be one of the supported currencies`;
  }

  static setSupportedCurrencies(currencies: string[]) {
    IsSupportedCurrencyConstraint.supportedCurrencies = currencies;
  }
}

export function IsSupportedCurrency(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsSupportedCurrencyConstraint,
    });
  };
}
