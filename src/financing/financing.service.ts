import { Injectable, NotFoundException, UnauthorizedException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FinancingApplication, ApplicationStatus } from './entities/financing-application.entity';
import { CreateFinancingApplicationDto, UpdateFinancingApplicationDto, FinancingApplicationResponseDto } from './dto/financing.dto';

@Injectable()
export class FinancingService {
  private readonly logger = new Logger(FinancingService.name);

  constructor(
    @InjectRepository(FinancingApplication)
    private readonly financingRepository: Repository<FinancingApplication>,
  ) {}

  /**
   * Create a new financing application
   */
  async createApplication(
    userId: number,
    createDto: CreateFinancingApplicationDto,
  ): Promise<FinancingApplicationResponseDto> {
    const application = this.financingRepository.create({
      user_id: userId,
      ...createDto,
      status: ApplicationStatus.PENDING,
    });

    const savedApplication = await this.financingRepository.save(application);

    this.logger.log(`New financing application created: ${savedApplication.id} for user ${userId}`);

    return this.mapToResponseDto(savedApplication);
  }

  /**
   * Get all applications for a user
   */
  async getUserApplications(userId: number): Promise<FinancingApplicationResponseDto[]> {
    const applications = await this.financingRepository.find({
      where: { user_id: userId },
      order: { createdAt: 'DESC' },
    });

    return applications.map(app => this.mapToResponseDto(app));
  }

  /**
   * Get a specific application by ID
   */
  async getApplicationById(
    applicationId: number,
    userId: number,
  ): Promise<FinancingApplicationResponseDto> {
    const application = await this.financingRepository.findOne({
      where: { id: applicationId, user_id: userId },
    });

    if (!application) {
      throw new NotFoundException('Financing application not found');
    }

    return this.mapToResponseDto(application);
  }

  /**
   * Update an application
   */
  async updateApplication(
    applicationId: number,
    userId: number,
    updateDto: UpdateFinancingApplicationDto,
  ): Promise<FinancingApplicationResponseDto> {
    const application = await this.financingRepository.findOne({
      where: { id: applicationId, user_id: userId },
    });

    if (!application) {
      throw new NotFoundException('Financing application not found');
    }

    // Don't allow updating applications that are approved or rejected
    if (application.status === ApplicationStatus.APPROVED || application.status === ApplicationStatus.REJECTED) {
      throw new UnauthorizedException('Cannot update approved or rejected applications');
    }

    Object.assign(application, updateDto);
    const savedApplication = await this.financingRepository.save(application);

    this.logger.log(`Financing application updated: ${applicationId} for user ${userId}`);

    return this.mapToResponseDto(savedApplication);
  }

  /**
   * Delete an application
   */
  async deleteApplication(applicationId: number, userId: number): Promise<void> {
    const application = await this.financingRepository.findOne({
      where: { id: applicationId, user_id: userId },
    });

    if (!application) {
      throw new NotFoundException('Financing application not found');
    }

    // Don't allow deleting applications that are approved or rejected
    if (application.status === ApplicationStatus.APPROVED || application.status === ApplicationStatus.REJECTED) {
      throw new UnauthorizedException('Cannot delete approved or rejected applications');
    }

    await this.financingRepository.remove(application);
    this.logger.log(`Financing application deleted: ${applicationId} for user ${userId}`);
  }

  /**
   * Get application statistics for a user
   */
  async getUserApplicationStats(userId: number): Promise<{
    total: number;
    pending: number;
    approved: number;
    rejected: number;
    under_review: number;
  }> {
    const [total, pending, approved, rejected, under_review] = await Promise.all([
      this.financingRepository.count({ where: { user_id: userId } }),
      this.financingRepository.count({ where: { user_id: userId, status: ApplicationStatus.PENDING } }),
      this.financingRepository.count({ where: { user_id: userId, status: ApplicationStatus.APPROVED } }),
      this.financingRepository.count({ where: { user_id: userId, status: ApplicationStatus.REJECTED } }),
      this.financingRepository.count({ where: { user_id: userId, status: ApplicationStatus.UNDER_REVIEW } }),
    ]);

    return {
      total,
      pending,
      approved,
      rejected,
      under_review,
    };
  }

  /**
   * Calculate loan payment (utility method)
   */
  calculateMonthlyPayment(
    loanAmount: number,
    interestRate: number,
    termMonths: number,
  ): number {
    if (interestRate === 0) {
      return loanAmount / termMonths;
    }

    const monthlyRate = interestRate / 100 / 12;
    const numerator = loanAmount * monthlyRate * Math.pow(1 + monthlyRate, termMonths);
    const denominator = Math.pow(1 + monthlyRate, termMonths) - 1;

    return numerator / denominator;
  }

  /**
   * Map entity to response DTO
   */
  private mapToResponseDto(application: FinancingApplication): FinancingApplicationResponseDto {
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
}

