"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var IsSupportedCurrencyConstraint_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.IsSupportedCurrencyConstraint = void 0;
exports.IsSupportedCurrency = IsSupportedCurrency;
const class_validator_1 = require("class-validator");
let IsSupportedCurrencyConstraint = class IsSupportedCurrencyConstraint {
    static { IsSupportedCurrencyConstraint_1 = this; }
    static supportedCurrencies = [];
    async validate(currency, args) {
        if (IsSupportedCurrencyConstraint_1.supportedCurrencies.length === 0) {
            const commonCurrencies = ['KES', 'USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'CHF', 'SEK', 'NOK', 'DKK', 'ZAR', 'NGN', 'GHS', 'EGP'];
            return commonCurrencies.includes(currency);
        }
        return IsSupportedCurrencyConstraint_1.supportedCurrencies.includes(currency);
    }
    defaultMessage(args) {
        return `Currency must be one of the supported currencies`;
    }
    static setSupportedCurrencies(currencies) {
        IsSupportedCurrencyConstraint_1.supportedCurrencies = currencies;
    }
};
exports.IsSupportedCurrencyConstraint = IsSupportedCurrencyConstraint;
exports.IsSupportedCurrencyConstraint = IsSupportedCurrencyConstraint = IsSupportedCurrencyConstraint_1 = __decorate([
    (0, class_validator_1.ValidatorConstraint)({ async: true })
], IsSupportedCurrencyConstraint);
function IsSupportedCurrency(validationOptions) {
    return function (object, propertyName) {
        (0, class_validator_1.registerDecorator)({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: [],
            validator: IsSupportedCurrencyConstraint,
        });
    };
}
//# sourceMappingURL=currency.validator.js.map