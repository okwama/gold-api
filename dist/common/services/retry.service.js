"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var RetryService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RetryService = void 0;
const common_1 = require("@nestjs/common");
let RetryService = RetryService_1 = class RetryService {
    logger = new common_1.Logger(RetryService_1.name);
    defaultConfig = {
        maxAttempts: 3,
        delay: 1000,
        backoffMultiplier: 2,
        maxDelay: 10000,
    };
    async executeWithRetry(operation, config, operationName) {
        const retryConfig = { ...this.defaultConfig, ...config };
        let lastError;
        for (let attempt = 1; attempt <= retryConfig.maxAttempts; attempt++) {
            try {
                if (attempt > 1) {
                    const delay = this.calculateDelay(attempt - 1, retryConfig);
                    this.logger.log(`${operationName || 'Operation'} - Retry attempt ${attempt}/${retryConfig.maxAttempts} after ${delay}ms delay`);
                    await this.sleep(delay);
                }
                const result = await operation();
                if (attempt > 1) {
                    this.logger.log(`${operationName || 'Operation'} succeeded on attempt ${attempt}`);
                }
                return result;
            }
            catch (error) {
                lastError = error;
                this.logger.warn(`${operationName || 'Operation'} failed on attempt ${attempt}/${retryConfig.maxAttempts}: ${error.message}`);
                if (this.isNonRetryableError(error)) {
                    this.logger.error(`Non-retryable error encountered: ${error.message}`);
                    throw error;
                }
                if (attempt === retryConfig.maxAttempts) {
                    this.logger.error(`${operationName || 'Operation'} failed after ${retryConfig.maxAttempts} attempts`);
                    throw lastError;
                }
            }
        }
        throw lastError;
    }
    calculateDelay(attempt, config) {
        let delay = config.delay * Math.pow(config.backoffMultiplier || 2, attempt - 1);
        if (config.maxDelay && delay > config.maxDelay) {
            delay = config.maxDelay;
        }
        return Math.floor(delay);
    }
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    isNonRetryableError(error) {
        if (error.message?.includes('ER_ACCESS_DENIED_ERROR')) {
            return true;
        }
        if (error.message?.includes('ER_BAD_FIELD_ERROR')) {
            return true;
        }
        if (error.message?.includes('ER_PARSE_ERROR')) {
            return true;
        }
        return false;
    }
    async retryDatabaseOperation(operation, operationName) {
        return this.executeWithRetry(operation, {
            maxAttempts: 3,
            delay: 2000,
            backoffMultiplier: 2,
            maxDelay: 8000,
        }, operationName);
    }
    async retryNetworkOperation(operation, operationName) {
        return this.executeWithRetry(operation, {
            maxAttempts: 5,
            delay: 1000,
            backoffMultiplier: 1.5,
            maxDelay: 5000,
        }, operationName);
    }
};
exports.RetryService = RetryService;
exports.RetryService = RetryService = RetryService_1 = __decorate([
    (0, common_1.Injectable)()
], RetryService);
//# sourceMappingURL=retry.service.js.map