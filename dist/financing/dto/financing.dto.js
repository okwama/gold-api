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
exports.FinancingApplicationResponseDto = exports.UpdateFinancingApplicationDto = exports.CreateFinancingApplicationDto = void 0;
const class_validator_1 = require("class-validator");
const financing_application_entity_1 = require("../entities/financing-application.entity");
class CreateFinancingApplicationDto {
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
    notes;
}
exports.CreateFinancingApplicationDto = CreateFinancingApplicationDto;
__decorate([
    (0, class_validator_1.IsEnum)(financing_application_entity_1.ApplicationType),
    __metadata("design:type", String)
], CreateFinancingApplicationDto.prototype, "application_type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateFinancingApplicationDto.prototype, "vehicle_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateFinancingApplicationDto.prototype, "vehicle_make", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateFinancingApplicationDto.prototype, "vehicle_model", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1900),
    (0, class_validator_1.Max)(new Date().getFullYear() + 1),
    __metadata("design:type", Number)
], CreateFinancingApplicationDto.prototype, "vehicle_year", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateFinancingApplicationDto.prototype, "vehicle_price", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateFinancingApplicationDto.prototype, "loan_amount", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateFinancingApplicationDto.prototype, "down_payment", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(12),
    (0, class_validator_1.Max)(84),
    __metadata("design:type", Number)
], CreateFinancingApplicationDto.prototype, "loan_term_months", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateFinancingApplicationDto.prototype, "monthly_payment", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(30),
    __metadata("design:type", Number)
], CreateFinancingApplicationDto.prototype, "interest_rate", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(financing_application_entity_1.EmploymentStatus),
    __metadata("design:type", String)
], CreateFinancingApplicationDto.prototype, "employment_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateFinancingApplicationDto.prototype, "annual_income", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(financing_application_entity_1.CreditScoreRange),
    __metadata("design:type", String)
], CreateFinancingApplicationDto.prototype, "credit_score_range", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateFinancingApplicationDto.prototype, "existing_debt", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateFinancingApplicationDto.prototype, "notes", void 0);
class UpdateFinancingApplicationDto {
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
    notes;
}
exports.UpdateFinancingApplicationDto = UpdateFinancingApplicationDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(financing_application_entity_1.ApplicationType),
    __metadata("design:type", String)
], UpdateFinancingApplicationDto.prototype, "application_type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateFinancingApplicationDto.prototype, "vehicle_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateFinancingApplicationDto.prototype, "vehicle_make", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateFinancingApplicationDto.prototype, "vehicle_model", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1900),
    (0, class_validator_1.Max)(new Date().getFullYear() + 1),
    __metadata("design:type", Number)
], UpdateFinancingApplicationDto.prototype, "vehicle_year", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateFinancingApplicationDto.prototype, "vehicle_price", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateFinancingApplicationDto.prototype, "loan_amount", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateFinancingApplicationDto.prototype, "down_payment", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(12),
    (0, class_validator_1.Max)(84),
    __metadata("design:type", Number)
], UpdateFinancingApplicationDto.prototype, "loan_term_months", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateFinancingApplicationDto.prototype, "monthly_payment", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(30),
    __metadata("design:type", Number)
], UpdateFinancingApplicationDto.prototype, "interest_rate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(financing_application_entity_1.EmploymentStatus),
    __metadata("design:type", String)
], UpdateFinancingApplicationDto.prototype, "employment_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateFinancingApplicationDto.prototype, "annual_income", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(financing_application_entity_1.CreditScoreRange),
    __metadata("design:type", String)
], UpdateFinancingApplicationDto.prototype, "credit_score_range", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateFinancingApplicationDto.prototype, "existing_debt", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateFinancingApplicationDto.prototype, "notes", void 0);
class FinancingApplicationResponseDto {
    id;
    user_id;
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
}
exports.FinancingApplicationResponseDto = FinancingApplicationResponseDto;
//# sourceMappingURL=financing.dto.js.map