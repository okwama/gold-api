import { Repository } from 'typeorm';
import { FinancingApplication } from './entities/financing-application.entity';
import { CreateFinancingApplicationDto, UpdateFinancingApplicationDto, FinancingApplicationResponseDto } from './dto/financing.dto';
export declare class FinancingService {
    private readonly financingRepository;
    private readonly logger;
    constructor(financingRepository: Repository<FinancingApplication>);
    createApplication(userId: number, createDto: CreateFinancingApplicationDto): Promise<FinancingApplicationResponseDto>;
    getUserApplications(userId: number): Promise<FinancingApplicationResponseDto[]>;
    getApplicationById(applicationId: number, userId: number): Promise<FinancingApplicationResponseDto>;
    updateApplication(applicationId: number, userId: number, updateDto: UpdateFinancingApplicationDto): Promise<FinancingApplicationResponseDto>;
    deleteApplication(applicationId: number, userId: number): Promise<void>;
    getUserApplicationStats(userId: number): Promise<{
        total: number;
        pending: number;
        approved: number;
        rejected: number;
        under_review: number;
    }>;
    calculateMonthlyPayment(loanAmount: number, interestRate: number, termMonths: number): number;
    private mapToResponseDto;
}
