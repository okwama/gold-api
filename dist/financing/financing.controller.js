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
var FinancingController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinancingController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const financing_service_1 = require("./financing.service");
const document_service_1 = require("./document.service");
const email_service_1 = require("../email/email.service");
const financing_dto_1 = require("./dto/financing.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const financing_document_entity_1 = require("./entities/financing-document.entity");
const multer_config_1 = require("../config/multer.config");
let FinancingController = FinancingController_1 = class FinancingController {
    financingService;
    documentService;
    emailService;
    logger = new common_1.Logger(FinancingController_1.name);
    constructor(financingService, documentService, emailService) {
        this.financingService = financingService;
        this.documentService = documentService;
        this.emailService = emailService;
    }
    async createApplication(req, createDto) {
        this.logger.log(`Creating financing application for user ${req.user.id}`);
        const application = await this.financingService.createApplication(req.user.id, createDto);
        try {
            await this.emailService.sendFinancingApplicationNotification(req.user.email, req.user.full_name || req.user.firstName, application.id, 'submitted', {
                make: createDto.vehicle_make || '',
                model: createDto.vehicle_model || '',
                year: createDto.vehicle_year || new Date().getFullYear(),
            });
        }
        catch (error) {
            this.logger.error('Failed to send application notification email:', error);
        }
        return application;
    }
    async getUserApplications(req) {
        this.logger.log(`Getting financing applications for user ${req.user.id}`);
        return this.financingService.getUserApplications(req.user.id);
    }
    async getUserStats(req) {
        this.logger.log(`Getting financing stats for user ${req.user.id}`);
        return this.financingService.getUserApplicationStats(req.user.id);
    }
    async getApplication(id, req) {
        this.logger.log(`Getting financing application ${id} for user ${req.user.id}`);
        return this.financingService.getApplicationById(parseInt(id), req.user.id);
    }
    async updateApplication(id, req, updateDto) {
        this.logger.log(`Updating financing application ${id} for user ${req.user.id}`);
        return this.financingService.updateApplication(parseInt(id), req.user.id, updateDto);
    }
    async deleteApplication(id, req) {
        this.logger.log(`Deleting financing application ${id} for user ${req.user.id}`);
        await this.financingService.deleteApplication(parseInt(id), req.user.id);
    }
    async calculatePayment(body) {
        const { loanAmount, interestRate, termMonths } = body;
        const monthlyPayment = this.financingService.calculateMonthlyPayment(loanAmount, interestRate, termMonths);
        return {
            loanAmount,
            interestRate,
            termMonths,
            monthlyPayment: Math.round(monthlyPayment * 100) / 100,
        };
    }
    async uploadDocument(applicationId, req, file, documentType) {
        if (!file) {
            throw new common_1.BadRequestException('No file uploaded');
        }
        if (!documentType || !Object.values(financing_document_entity_1.DocumentType).includes(documentType)) {
            throw new common_1.BadRequestException('Invalid document type');
        }
        this.logger.log(`Uploading document for application ${applicationId} by user ${req.user.id}`);
        const document = await this.documentService.uploadDocument(parseInt(applicationId), req.user.id, file, documentType);
        try {
            await this.emailService.sendDocumentUploadNotification(req.user.email, req.user.full_name || req.user.firstName, parseInt(applicationId), documentType, file.originalname);
        }
        catch (error) {
            this.logger.error('Failed to send document upload notification email:', error);
        }
        return document;
    }
    async getApplicationDocuments(applicationId, req) {
        this.logger.log(`Getting documents for application ${applicationId} by user ${req.user.id}`);
        return this.documentService.getApplicationDocuments(parseInt(applicationId), req.user.id);
    }
    async getDocumentStats(applicationId, req) {
        this.logger.log(`Getting document stats for application ${applicationId} by user ${req.user.id}`);
        return this.documentService.getDocumentStats(parseInt(applicationId), req.user.id);
    }
    async getDocument(documentId, req) {
        this.logger.log(`Getting document ${documentId} by user ${req.user.id}`);
        return this.documentService.getDocument(parseInt(documentId), req.user.id);
    }
    async deleteDocument(documentId, req) {
        this.logger.log(`Deleting document ${documentId} by user ${req.user.id}`);
        await this.documentService.deleteDocument(parseInt(documentId), req.user.id);
    }
};
exports.FinancingController = FinancingController;
__decorate([
    (0, common_1.Post)('applications'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, financing_dto_1.CreateFinancingApplicationDto]),
    __metadata("design:returntype", Promise)
], FinancingController.prototype, "createApplication", null);
__decorate([
    (0, common_1.Get)('applications'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancingController.prototype, "getUserApplications", null);
__decorate([
    (0, common_1.Get)('stats'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancingController.prototype, "getUserStats", null);
__decorate([
    (0, common_1.Get)('applications/:id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], FinancingController.prototype, "getApplication", null);
__decorate([
    (0, common_1.Patch)('applications/:id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, financing_dto_1.UpdateFinancingApplicationDto]),
    __metadata("design:returntype", Promise)
], FinancingController.prototype, "updateApplication", null);
__decorate([
    (0, common_1.Delete)('applications/:id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], FinancingController.prototype, "deleteApplication", null);
__decorate([
    (0, common_1.Post)('calculate'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancingController.prototype, "calculatePayment", null);
__decorate([
    (0, common_1.Post)('applications/:id/documents'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', multer_config_1.multerConfig)),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.UploadedFile)()),
    __param(3, (0, common_1.Body)('document_type')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object, String]),
    __metadata("design:returntype", Promise)
], FinancingController.prototype, "uploadDocument", null);
__decorate([
    (0, common_1.Get)('applications/:id/documents'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], FinancingController.prototype, "getApplicationDocuments", null);
__decorate([
    (0, common_1.Get)('applications/:id/documents/stats'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], FinancingController.prototype, "getDocumentStats", null);
__decorate([
    (0, common_1.Get)('documents/:id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], FinancingController.prototype, "getDocument", null);
__decorate([
    (0, common_1.Delete)('documents/:id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], FinancingController.prototype, "deleteDocument", null);
exports.FinancingController = FinancingController = FinancingController_1 = __decorate([
    (0, common_1.Controller)('financing'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [financing_service_1.FinancingService,
        document_service_1.DocumentService,
        email_service_1.EmailService])
], FinancingController);
//# sourceMappingURL=financing.controller.js.map