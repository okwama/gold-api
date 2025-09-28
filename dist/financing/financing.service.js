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
var FinancingService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinancingService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const financing_application_entity_1 = require("./entities/financing-application.entity");
let FinancingService = FinancingService_1 = class FinancingService {
    financingRepository;
    logger = new common_1.Logger(FinancingService_1.name);
    constructor(financingRepository) {
        this.financingRepository = financingRepository;
    }
    async createApplication(userId, createDto) {
        const application = this.financingRepository.create({
            user_id: userId,
            ...createDto,
            status: financing_application_entity_1.ApplicationStatus.PENDING,
        });
        const savedApplication = await this.financingRepository.save(application);
        this.logger.log(`New financing application created: ${savedApplication.id} for user ${userId}`);
        return this.mapToResponseDto(savedApplication);
    }
    async getUserApplications(userId) {
        const applications = await this.financingRepository.find({
            where: { user_id: userId },
            order: { createdAt: 'DESC' },
        });
        return applications.map(app => this.mapToResponseDto(app));
    }
    async getApplicationById(applicationId, userId) {
        const application = await this.financingRepository.findOne({
            where: { id: applicationId, user_id: userId },
        });
        if (!application) {
            throw new common_1.NotFoundException('Financing application not found');
        }
        return this.mapToResponseDto(application);
    }
    async updateApplication(applicationId, userId, updateDto) {
        const application = await this.financingRepository.findOne({
            where: { id: applicationId, user_id: userId },
        });
        if (!application) {
            throw new common_1.NotFoundException('Financing application not found');
        }
        if (application.status === financing_application_entity_1.ApplicationStatus.APPROVED || application.status === financing_application_entity_1.ApplicationStatus.REJECTED) {
            throw new common_1.UnauthorizedException('Cannot update approved or rejected applications');
        }
        Object.assign(application, updateDto);
        const savedApplication = await this.financingRepository.save(application);
        this.logger.log(`Financing application updated: ${applicationId} for user ${userId}`);
        return this.mapToResponseDto(savedApplication);
    }
    async deleteApplication(applicationId, userId) {
        const application = await this.financingRepository.findOne({
            where: { id: applicationId, user_id: userId },
        });
        if (!application) {
            throw new common_1.NotFoundException('Financing application not found');
        }
        if (application.status === financing_application_entity_1.ApplicationStatus.APPROVED || application.status === financing_application_entity_1.ApplicationStatus.REJECTED) {
            throw new common_1.UnauthorizedException('Cannot delete approved or rejected applications');
        }
        await this.financingRepository.remove(application);
        this.logger.log(`Financing application deleted: ${applicationId} for user ${userId}`);
    }
    async getUserApplicationStats(userId) {
        const [total, pending, approved, rejected, under_review] = await Promise.all([
            this.financingRepository.count({ where: { user_id: userId } }),
            this.financingRepository.count({ where: { user_id: userId, status: financing_application_entity_1.ApplicationStatus.PENDING } }),
            this.financingRepository.count({ where: { user_id: userId, status: financing_application_entity_1.ApplicationStatus.APPROVED } }),
            this.financingRepository.count({ where: { user_id: userId, status: financing_application_entity_1.ApplicationStatus.REJECTED } }),
            this.financingRepository.count({ where: { user_id: userId, status: financing_application_entity_1.ApplicationStatus.UNDER_REVIEW } }),
        ]);
        return {
            total,
            pending,
            approved,
            rejected,
            under_review,
        };
    }
    calculateMonthlyPayment(loanAmount, interestRate, termMonths) {
        if (interestRate === 0) {
            return loanAmount / termMonths;
        }
        const monthlyRate = interestRate / 100 / 12;
        const numerator = loanAmount * monthlyRate * Math.pow(1 + monthlyRate, termMonths);
        const denominator = Math.pow(1 + monthlyRate, termMonths) - 1;
        return numerator / denominator;
    }
    mapToResponseDto(application) {
        return {
            id: application.id,
            user_id: application.user_id,
            application_type: application.application_type,
            vehicle_id: application.vehicle_id,
            vehicle_make: application.vehicle_make,
            vehicle_model: application.vehicle_model,
            vehicle_year: application.vehicle_year,
            vehicle_price: application.vehicle_price,
            loan_amount: application.loan_amount,
            down_payment: application.down_payment,
            loan_term_months: application.loan_term_months,
            monthly_payment: application.monthly_payment,
            interest_rate: application.interest_rate,
            employment_status: application.employment_status,
            annual_income: application.annual_income,
            credit_score_range: application.credit_score_range,
            existing_debt: application.existing_debt,
            status: application.status,
            approval_amount: application.approval_amount,
            approved_rate: application.approved_rate,
            notes: application.notes,
            createdAt: application.createdAt,
            updatedAt: application.updatedAt,
        };
    }
};
exports.FinancingService = FinancingService;
exports.FinancingService = FinancingService = FinancingService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(financing_application_entity_1.FinancingApplication)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], FinancingService);
//# sourceMappingURL=financing.service.js.map