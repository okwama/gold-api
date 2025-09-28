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
var ImportRequestsController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImportRequestsController = void 0;
const common_1 = require("@nestjs/common");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const import_requests_service_1 = require("./import-requests.service");
const create_import_request_dto_1 = require("./dto/create-import-request.dto");
const public_decorator_1 = require("../auth/decorators/public.decorator");
let ImportRequestsController = ImportRequestsController_1 = class ImportRequestsController {
    importRequestsService;
    logger = new common_1.Logger(ImportRequestsController_1.name);
    constructor(importRequestsService) {
        this.importRequestsService = importRequestsService;
    }
    async createImportRequest(req, createDto) {
        this.logger.log(`Creating import request for user ${req.user.id}`);
        return await this.importRequestsService.createImportRequest(req.user.id, createDto);
    }
    async findAll(req, filters) {
        this.logger.log(`Finding import requests for user ${req.user.id}`);
        return await this.importRequestsService.findAll(req.user.id, filters);
    }
    async getStatistics(req) {
        this.logger.log(`Getting statistics for user ${req.user.id}`);
        return await this.importRequestsService.getStatistics(req.user.id);
    }
    async findById(req, id) {
        this.logger.log(`Finding import request ${id} for user ${req.user.id}`);
        return await this.importRequestsService.findById(id, req.user.id);
    }
    async updateImportRequest(req, id, updateDto) {
        this.logger.log(`Updating import request ${id} for user ${req.user.id}`);
        return await this.importRequestsService.updateImportRequest(id, req.user.id, updateDto);
    }
    async deleteImportRequest(req, id) {
        this.logger.log(`Deleting import request ${id} for user ${req.user.id}`);
        await this.importRequestsService.deleteImportRequest(id, req.user.id);
    }
    async addCommunication(req, id, communicationDto) {
        this.logger.log(`Adding communication to import request ${id} for user ${req.user.id}`);
        return await this.importRequestsService.addCommunication(id, req.user.id, communicationDto);
    }
    async updateStatus(req, id, statusUpdateDto) {
        this.logger.log(`Updating status for import request ${id} by admin ${req.user.id}`);
        return await this.importRequestsService.updateStatus(id, statusUpdateDto, req.user.id);
    }
    async provideQuote(req, id, quoteDto) {
        this.logger.log(`Providing quote for import request ${id} by admin ${req.user.id}`);
        return await this.importRequestsService.provideQuote(id, quoteDto, req.user.id);
    }
    async createGuestImportRequest(createDto) {
        this.logger.log('Creating guest import request');
        return await this.importRequestsService.createImportRequest(0, createDto);
    }
    async getPublicStatistics() {
        this.logger.log('Getting public statistics');
        return await this.importRequestsService.getStatistics();
    }
};
exports.ImportRequestsController = ImportRequestsController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_import_request_dto_1.CreateImportRequestDto]),
    __metadata("design:returntype", Promise)
], ImportRequestsController.prototype, "createImportRequest", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_import_request_dto_1.ImportRequestFiltersDto]),
    __metadata("design:returntype", Promise)
], ImportRequestsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('statistics'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ImportRequestsController.prototype, "getStatistics", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", Promise)
], ImportRequestsController.prototype, "findById", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number, create_import_request_dto_1.UpdateImportRequestDto]),
    __metadata("design:returntype", Promise)
], ImportRequestsController.prototype, "updateImportRequest", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", Promise)
], ImportRequestsController.prototype, "deleteImportRequest", null);
__decorate([
    (0, common_1.Post)(':id/communications'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number, create_import_request_dto_1.CreateCommunicationDto]),
    __metadata("design:returntype", Promise)
], ImportRequestsController.prototype, "addCommunication", null);
__decorate([
    (0, common_1.Put)(':id/status'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number, create_import_request_dto_1.StatusUpdateDto]),
    __metadata("design:returntype", Promise)
], ImportRequestsController.prototype, "updateStatus", null);
__decorate([
    (0, common_1.Post)(':id/quote'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number, create_import_request_dto_1.QuoteRequestDto]),
    __metadata("design:returntype", Promise)
], ImportRequestsController.prototype, "provideQuote", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('guest'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_import_request_dto_1.CreateImportRequestDto]),
    __metadata("design:returntype", Promise)
], ImportRequestsController.prototype, "createGuestImportRequest", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('public/statistics'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ImportRequestsController.prototype, "getPublicStatistics", null);
exports.ImportRequestsController = ImportRequestsController = ImportRequestsController_1 = __decorate([
    (0, common_1.Controller)('import-requests'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [import_requests_service_1.ImportRequestsService])
], ImportRequestsController);
//# sourceMappingURL=import-requests.controller.js.map