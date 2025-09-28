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
var CurrencyController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrencyController = void 0;
const common_1 = require("@nestjs/common");
const currency_service_1 = require("./currency.service");
const currency_dto_1 = require("./dto/currency.dto");
let CurrencyController = CurrencyController_1 = class CurrencyController {
    currencyService;
    logger = new common_1.Logger(CurrencyController_1.name);
    constructor(currencyService) {
        this.currencyService = currencyService;
    }
    async getExchangeRate(fromCurrency, toCurrency) {
        this.logger.log(`Getting exchange rate: ${fromCurrency} to ${toCurrency}`);
        return this.currencyService.getExchangeRate(fromCurrency, toCurrency);
    }
    async convertCurrency(convertDto) {
        this.logger.log(`Converting ${convertDto.amount} ${convertDto.fromCurrency} to ${convertDto.toCurrency}`);
        return this.currencyService.convertCurrency(convertDto.amount, convertDto.fromCurrency, convertDto.toCurrency);
    }
    async batchConvertCurrency(batchConvertDto) {
        this.logger.log(`Batch converting ${batchConvertDto.amounts.length} amounts from ${batchConvertDto.fromCurrency} to ${batchConvertDto.toCurrency}`);
        return this.currencyService.batchConvertCurrency(batchConvertDto.amounts, batchConvertDto.fromCurrency, batchConvertDto.toCurrency);
    }
    async getSupportedCurrencies() {
        this.logger.log('Getting supported currencies');
        return await this.currencyService.getSupportedCurrencies();
    }
    async isCurrencySupported(currency) {
        this.logger.log(`Checking if currency ${currency} is supported`);
        const supported = await this.currencyService.isCurrencySupported(currency);
        return { supported };
    }
    async quickConvert(amount, fromCurrency, toCurrency) {
        const numericAmount = parseFloat(amount);
        if (isNaN(numericAmount)) {
            throw new Error('Amount must be a valid number');
        }
        this.logger.log(`Quick converting ${numericAmount} ${fromCurrency} to ${toCurrency}`);
        return this.currencyService.convertCurrency(numericAmount, fromCurrency, toCurrency);
    }
};
exports.CurrencyController = CurrencyController;
__decorate([
    (0, common_1.Get)('rate'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Query)('from')),
    __param(1, (0, common_1.Query)('to')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], CurrencyController.prototype, "getExchangeRate", null);
__decorate([
    (0, common_1.Post)('convert'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [currency_dto_1.ConvertCurrencyDto]),
    __metadata("design:returntype", Promise)
], CurrencyController.prototype, "convertCurrency", null);
__decorate([
    (0, common_1.Post)('batch-convert'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [currency_dto_1.BatchConvertDto]),
    __metadata("design:returntype", Promise)
], CurrencyController.prototype, "batchConvertCurrency", null);
__decorate([
    (0, common_1.Get)('supported'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CurrencyController.prototype, "getSupportedCurrencies", null);
__decorate([
    (0, common_1.Get)('supported/:currency'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('currency')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CurrencyController.prototype, "isCurrencySupported", null);
__decorate([
    (0, common_1.Get)('quick-convert'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Query)('amount')),
    __param(1, (0, common_1.Query)('from')),
    __param(2, (0, common_1.Query)('to')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], CurrencyController.prototype, "quickConvert", null);
exports.CurrencyController = CurrencyController = CurrencyController_1 = __decorate([
    (0, common_1.Controller)('currency'),
    __metadata("design:paramtypes", [currency_service_1.CurrencyService])
], CurrencyController);
//# sourceMappingURL=currency.controller.js.map