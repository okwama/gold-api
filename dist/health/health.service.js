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
var HealthService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.HealthService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
let HealthService = HealthService_1 = class HealthService {
    dataSource;
    logger = new common_1.Logger(HealthService_1.name);
    constructor(dataSource) {
        this.dataSource = dataSource;
    }
    async checkDatabaseHealth() {
        const startTime = Date.now();
        try {
            await this.dataSource.query('SELECT 1 as health_check');
            const responseTime = Date.now() - startTime;
            return {
                status: 'healthy',
                message: 'Database connection is healthy',
                responseTime,
            };
        }
        catch (error) {
            const responseTime = Date.now() - startTime;
            this.logger.error('Database health check failed:', error);
            return {
                status: 'unhealthy',
                message: 'Database connection failed',
                responseTime,
                error: error.message,
            };
        }
    }
    async getDatabaseInfo() {
        try {
            const isConnected = this.dataSource.isInitialized;
            if (!isConnected) {
                return { isConnected: false };
            }
            const [versionResult] = await this.dataSource.query('SELECT VERSION() as version');
            const [dbResult] = await this.dataSource.query('SELECT DATABASE() as database_name');
            const [connectionsResult] = await this.dataSource.query('SELECT COUNT(*) as active_connections FROM information_schema.processlist WHERE DB = DATABASE()');
            return {
                isConnected: true,
                databaseName: dbResult.database_name,
                driver: this.dataSource.options.type,
                version: versionResult.version,
                activeConnections: connectionsResult.active_connections,
            };
        }
        catch (error) {
            this.logger.error('Failed to get database info:', error);
            return {
                isConnected: false,
            };
        }
    }
};
exports.HealthService = HealthService;
exports.HealthService = HealthService = HealthService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectDataSource)()),
    __metadata("design:paramtypes", [typeorm_2.DataSource])
], HealthService);
//# sourceMappingURL=health.service.js.map