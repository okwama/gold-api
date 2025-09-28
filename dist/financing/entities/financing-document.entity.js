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
exports.FinancingDocument = exports.DocumentType = void 0;
const typeorm_1 = require("typeorm");
const financing_application_entity_1 = require("./financing-application.entity");
var DocumentType;
(function (DocumentType) {
    DocumentType["INCOME_PROOF"] = "income_proof";
    DocumentType["BANK_STATEMENT"] = "bank_statement";
    DocumentType["CREDIT_REPORT"] = "credit_report";
    DocumentType["IDENTITY"] = "identity";
    DocumentType["EMPLOYMENT_VERIFICATION"] = "employment_verification";
    DocumentType["OTHER"] = "other";
})(DocumentType || (exports.DocumentType = DocumentType = {}));
let FinancingDocument = class FinancingDocument {
    id;
    application_id;
    application;
    document_type;
    file_name;
    file_path;
    file_size;
    mime_type;
    uploadedAt;
};
exports.FinancingDocument = FinancingDocument;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], FinancingDocument.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], FinancingDocument.prototype, "application_id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => financing_application_entity_1.FinancingApplication, application => application.id),
    (0, typeorm_1.JoinColumn)({ name: 'application_id' }),
    __metadata("design:type", financing_application_entity_1.FinancingApplication)
], FinancingDocument.prototype, "application", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: DocumentType
    }),
    __metadata("design:type", String)
], FinancingDocument.prototype, "document_type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], FinancingDocument.prototype, "file_name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 500 }),
    __metadata("design:type", String)
], FinancingDocument.prototype, "file_path", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Number)
], FinancingDocument.prototype, "file_size", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", String)
], FinancingDocument.prototype, "mime_type", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'uploaded_at' }),
    __metadata("design:type", Date)
], FinancingDocument.prototype, "uploadedAt", void 0);
exports.FinancingDocument = FinancingDocument = __decorate([
    (0, typeorm_1.Entity)('financing_documents')
], FinancingDocument);
//# sourceMappingURL=financing-document.entity.js.map