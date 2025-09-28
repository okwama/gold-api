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
exports.FinancingApplication = exports.ApplicationStatus = exports.CreditScoreRange = exports.EmploymentStatus = exports.ApplicationType = void 0;
const typeorm_1 = require("typeorm");
const user_entity_1 = require("../../auth/entities/user.entity");
var ApplicationType;
(function (ApplicationType) {
    ApplicationType["PRE_APPROVAL"] = "pre_approval";
    ApplicationType["FULL_APPLICATION"] = "full_application";
})(ApplicationType || (exports.ApplicationType = ApplicationType = {}));
var EmploymentStatus;
(function (EmploymentStatus) {
    EmploymentStatus["EMPLOYED"] = "employed";
    EmploymentStatus["SELF_EMPLOYED"] = "self_employed";
    EmploymentStatus["UNEMPLOYED"] = "unemployed";
    EmploymentStatus["RETIRED"] = "retired";
    EmploymentStatus["STUDENT"] = "student";
})(EmploymentStatus || (exports.EmploymentStatus = EmploymentStatus = {}));
var CreditScoreRange;
(function (CreditScoreRange) {
    CreditScoreRange["EXCELLENT_740_PLUS"] = "excellent_740_plus";
    CreditScoreRange["GOOD_670_739"] = "good_670_739";
    CreditScoreRange["FAIR_580_669"] = "fair_580_669";
    CreditScoreRange["POOR_BELOW_580"] = "poor_below_580";
    CreditScoreRange["UNKNOWN"] = "unknown";
})(CreditScoreRange || (exports.CreditScoreRange = CreditScoreRange = {}));
var ApplicationStatus;
(function (ApplicationStatus) {
    ApplicationStatus["PENDING"] = "pending";
    ApplicationStatus["APPROVED"] = "approved";
    ApplicationStatus["REJECTED"] = "rejected";
    ApplicationStatus["UNDER_REVIEW"] = "under_review";
    ApplicationStatus["REQUIRES_DOCUMENTS"] = "requires_documents";
})(ApplicationStatus || (exports.ApplicationStatus = ApplicationStatus = {}));
let FinancingApplication = class FinancingApplication {
    id;
    user_id;
    user;
    application_type;
    vehicle_id;
    vehicle_make;
    vehicle_model;
    vehicle_year;
    vehicle_price;
    loan_amount;
    down_payment;
    loan_term_months;
    monthly_payment;
    interest_rate;
    employment_status;
    annual_income;
    credit_score_range;
    existing_debt;
    status;
    approval_amount;
    approved_rate;
    notes;
    createdAt;
    updatedAt;
};
exports.FinancingApplication = FinancingApplication;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], FinancingApplication.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], FinancingApplication.prototype, "user_id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, user => user.id),
    (0, typeorm_1.JoinColumn)({ name: 'user_id' }),
    __metadata("design:type", user_entity_1.User)
], FinancingApplication.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ApplicationType,
        default: ApplicationType.PRE_APPROVAL
    }),
    __metadata("design:type", String)
], FinancingApplication.prototype, "application_type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], FinancingApplication.prototype, "vehicle_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", String)
], FinancingApplication.prototype, "vehicle_make", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", String)
], FinancingApplication.prototype, "vehicle_model", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Number)
], FinancingApplication.prototype, "vehicle_year", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 12, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], FinancingApplication.prototype, "vehicle_price", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 12, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], FinancingApplication.prototype, "loan_amount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 12, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], FinancingApplication.prototype, "down_payment", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Number)
], FinancingApplication.prototype, "loan_term_months", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], FinancingApplication.prototype, "monthly_payment", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 5, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], FinancingApplication.prototype, "interest_rate", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: EmploymentStatus
    }),
    __metadata("design:type", String)
], FinancingApplication.prototype, "employment_status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 12, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], FinancingApplication.prototype, "annual_income", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: CreditScoreRange,
        nullable: true
    }),
    __metadata("design:type", String)
], FinancingApplication.prototype, "credit_score_range", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 12, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], FinancingApplication.prototype, "existing_debt", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ApplicationStatus,
        default: ApplicationStatus.PENDING
    }),
    __metadata("design:type", String)
], FinancingApplication.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 12, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], FinancingApplication.prototype, "approval_amount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 5, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], FinancingApplication.prototype, "approved_rate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], FinancingApplication.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'createdAt' }),
    __metadata("design:type", Date)
], FinancingApplication.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updatedAt' }),
    __metadata("design:type", Date)
], FinancingApplication.prototype, "updatedAt", void 0);
exports.FinancingApplication = FinancingApplication = __decorate([
    (0, typeorm_1.Entity)('financing_applications')
], FinancingApplication);
//# sourceMappingURL=financing-application.entity.js.map