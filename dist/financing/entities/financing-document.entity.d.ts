import { FinancingApplication } from './financing-application.entity';
export declare enum DocumentType {
    INCOME_PROOF = "income_proof",
    BANK_STATEMENT = "bank_statement",
    CREDIT_REPORT = "credit_report",
    IDENTITY = "identity",
    EMPLOYMENT_VERIFICATION = "employment_verification",
    OTHER = "other"
}
export declare class FinancingDocument {
    id: number;
    application_id: number;
    application: FinancingApplication;
    document_type: DocumentType;
    file_name: string;
    file_path: string;
    file_size: number;
    mime_type: string;
    uploadedAt: Date;
}
