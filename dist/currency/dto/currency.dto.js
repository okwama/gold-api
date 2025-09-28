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
Object.defineProperty(exports, "__esModule", { value: true });
exports.BatchConvertDto = exports.ExchangeRateDto = exports.ConvertCurrencyDto = void 0;
const class_validator_1 = require("class-validator");
const currency_validator_1 = require("../validators/currency.validator");
class ConvertCurrencyDto {
    amount;
    fromCurrency;
    toCurrency;
}
exports.ConvertCurrencyDto = ConvertCurrencyDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ConvertCurrencyDto.prototype, "amount", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, currency_validator_1.IsSupportedCurrency)(),
    __metadata("design:type", String)
], ConvertCurrencyDto.prototype, "fromCurrency", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, currency_validator_1.IsSupportedCurrency)(),
    __metadata("design:type", String)
], ConvertCurrencyDto.prototype, "toCurrency", void 0);
class ExchangeRateDto {
    fromCurrency;
    toCurrency;
}
exports.ExchangeRateDto = ExchangeRateDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, currency_validator_1.IsSupportedCurrency)(),
    __metadata("design:type", String)
], ExchangeRateDto.prototype, "fromCurrency", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, currency_validator_1.IsSupportedCurrency)(),
    __metadata("design:type", String)
], ExchangeRateDto.prototype, "toCurrency", void 0);
class BatchConvertDto {
    amounts;
    fromCurrency;
    toCurrency;
}
exports.BatchConvertDto = BatchConvertDto;
__decorate([
    (0, class_validator_1.IsNumber)({}, { each: true }),
    __metadata("design:type", Array)
], BatchConvertDto.prototype, "amounts", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, currency_validator_1.IsSupportedCurrency)(),
    __metadata("design:type", String)
], BatchConvertDto.prototype, "fromCurrency", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, currency_validator_1.IsSupportedCurrency)(),
    __metadata("design:type", String)
], BatchConvertDto.prototype, "toCurrency", void 0);
//# sourceMappingURL=currency.dto.js.map