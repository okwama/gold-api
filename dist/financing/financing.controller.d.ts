import { FinancingService } from './financing.service';
import { DocumentService } from './document.service';
import { EmailService } from '../email/email.service';
import { CreateFinancingApplicationDto, UpdateFinancingApplicationDto } from './dto/financing.dto';
export declare class FinancingController {
    private readonly financingService;
    private readonly documentService;
    private readonly emailService;
    private readonly logger;
    constructor(financingService: FinancingService, documentService: DocumentService, emailService: EmailService);
    createApplication(req: any, createDto: CreateFinancingApplicationDto): Promise<import("./dto/financing.dto").FinancingApplicationResponseDto>;
    getUserApplications(req: any): Promise<import("./dto/financing.dto").FinancingApplicationResponseDto[]>;
    getUserStats(req: any): Promise<{
        total: number;
        pending: number;
        approved: number;
        rejected: number;
        under_review: number;
    }>;
    getApplication(id: string, req: any): Promise<import("./dto/financing.dto").FinancingApplicationResponseDto>;
    updateApplication(id: string, req: any, updateDto: UpdateFinancingApplicationDto): Promise<import("./dto/financing.dto").FinancingApplicationResponseDto>;
    deleteApplication(id: string, req: any): Promise<void>;
    calculatePayment(body: {
        loanAmount: number;
        interestRate: number;
        termMonths: number;
    }): Promise<{
        loanAmount: number;
        interestRate: number;
        termMonths: number;
        monthlyPayment: number;
    }>;
    uploadDocument(applicationId: string, req: any, file: any, documentType: string): Promise<import("./entities/financing-document.entity").FinancingDocument>;
    getApplicationDocuments(applicationId: string, req: any): Promise<import("./entities/financing-document.entity").FinancingDocument[]>;
    getDocumentStats(applicationId: string, req: any): Promise<{
        total: number;
        by_type: Record<string, number>;
        required_uploaded: number;
        required_total: number;
    }>;
    getDocument(documentId: string, req: any): Promise<import("./entities/financing-document.entity").FinancingDocument>;
    deleteDocument(documentId: string, req: any): Promise<void>;
}
