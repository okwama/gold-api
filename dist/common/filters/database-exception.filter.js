"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var DatabaseExceptionFilter_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseExceptionFilter = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
let DatabaseExceptionFilter = DatabaseExceptionFilter_1 = class DatabaseExceptionFilter {
    logger = new common_1.Logger(DatabaseExceptionFilter_1.name);
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        let status = common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        let message = 'Internal server error';
        let errorCode = 'DATABASE_ERROR';
        if (exception.message.includes('ETIMEDOUT') || exception.message.includes('ENETDOWN')) {
            status = common_1.HttpStatus.SERVICE_UNAVAILABLE;
            message = 'Database connection timeout. Please try again later.';
            errorCode = 'DATABASE_TIMEOUT';
            this.logger.error('Database connection timeout:', {
                url: request.url,
                method: request.method,
                error: exception.message,
            });
        }
        else if (exception.message.includes('ECONNREFUSED')) {
            status = common_1.HttpStatus.SERVICE_UNAVAILABLE;
            message = 'Database service is unavailable. Please try again later.';
            errorCode = 'DATABASE_UNAVAILABLE';
            this.logger.error('Database connection refused:', {
                url: request.url,
                method: request.method,
                error: exception.message,
            });
        }
        else if (exception.message.includes('ER_ACCESS_DENIED_ERROR')) {
            status = common_1.HttpStatus.INTERNAL_SERVER_ERROR;
            message = 'Database access denied. Please contact support.';
            errorCode = 'DATABASE_ACCESS_DENIED';
            this.logger.error('Database access denied:', {
                url: request.url,
                method: request.method,
                error: exception.message,
            });
        }
        else {
            this.logger.error('Database query failed:', {
                url: request.url,
                method: request.method,
                error: exception.message,
                query: exception.query,
                parameters: exception.parameters,
            });
        }
        const errorResponse = {
            statusCode: status,
            timestamp: new Date().toISOString(),
            path: request.url,
            method: request.method,
            error: {
                code: errorCode,
                message,
                details: process.env.NODE_ENV === 'development' ? exception.message : undefined,
            },
        };
        response.status(status).json(errorResponse);
    }
};
exports.DatabaseExceptionFilter = DatabaseExceptionFilter;
exports.DatabaseExceptionFilter = DatabaseExceptionFilter = DatabaseExceptionFilter_1 = __decorate([
    (0, common_1.Catch)(typeorm_1.QueryFailedError)
], DatabaseExceptionFilter);
//# sourceMappingURL=database-exception.filter.js.map