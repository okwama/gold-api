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
var DocumentService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const financing_document_entity_1 = require("./entities/financing-document.entity");
const financing_application_entity_1 = require("./entities/financing-application.entity");
let DocumentService = DocumentService_1 = class DocumentService {
    documentRepository;
    applicationRepository;
    logger = new common_1.Logger(DocumentService_1.name);
    constructor(documentRepository, applicationRepository) {
        this.documentRepository = documentRepository;
        this.applicationRepository = applicationRepository;
    }
    async uploadDocument(applicationId, userId, file, documentType) {
        const application = await this.applicationRepository.findOne({
            where: { id: applicationId, user_id: userId },
        });
        if (!application) {
            throw new common_1.NotFoundException('Financing application not found');
        }
        const document = this.documentRepository.create({
            application_id: applicationId,
            document_type: documentType,
            file_name: file.originalname,
            file_path: file.path,
            file_size: file.size,
            mime_type: file.mimetype,
        });
        const savedDocument = await this.documentRepository.save(document);
        this.logger.log(`Document uploaded: ${savedDocument.id} for application ${applicationId}`);
        return savedDocument;
    }
    async getApplicationDocuments(applicationId, userId) {
        const application = await this.applicationRepository.findOne({
            where: { id: applicationId, user_id: userId },
        });
        if (!application) {
            throw new common_1.NotFoundException('Financing application not found');
        }
        return this.documentRepository.find({
            where: { application_id: applicationId },
            order: { uploadedAt: 'DESC' },
        });
    }
    async getDocument(documentId, userId) {
        const document = await this.documentRepository.findOne({
            where: { id: documentId },
            relations: ['application'],
        });
        if (!document) {
            throw new common_1.NotFoundException('Document not found');
        }
        if (document.application.user_id !== userId) {
            throw new common_1.UnauthorizedException('Access denied');
        }
        return document;
    }
    async deleteDocument(documentId, userId) {
        const document = await this.getDocument(documentId, userId);
        await this.documentRepository.remove(document);
        this.logger.log(`Document deleted: ${documentId} for user ${userId}`);
    }
    async getDocumentStats(applicationId, userId) {
        const application = await this.applicationRepository.findOne({
            where: { id: applicationId, user_id: userId },
        });
        if (!application) {
            throw new common_1.NotFoundException('Financing application not found');
        }
        const documents = await this.documentRepository.find({
            where: { application_id: applicationId },
        });
        const byType = {};
        const requiredTypes = [
            financing_document_entity_1.DocumentType.INCOME_PROOF,
            financing_document_entity_1.DocumentType.BANK_STATEMENT,
            financing_document_entity_1.DocumentType.IDENTITY,
        ];
        let requiredUploaded = 0;
        documents.forEach(doc => {
            byType[doc.document_type] = (byType[doc.document_type] || 0) + 1;
            if (requiredTypes.includes(doc.document_type)) {
                requiredUploaded++;
            }
        });
        return {
            total: documents.length,
            by_type: byType,
            required_uploaded: requiredUploaded,
            required_total: requiredTypes.length,
        };
    }
};
exports.DocumentService = DocumentService;
exports.DocumentService = DocumentService = DocumentService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(financing_document_entity_1.FinancingDocument)),
    __param(1, (0, typeorm_1.InjectRepository)(financing_application_entity_1.FinancingApplication)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], DocumentService);
//# sourceMappingURL=document.service.js.map