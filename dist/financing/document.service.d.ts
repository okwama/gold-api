import { Repository } from 'typeorm';
import { FinancingDocument, DocumentType } from './entities/financing-document.entity';
import { FinancingApplication } from './entities/financing-application.entity';
export declare class DocumentService {
    private readonly documentRepository;
    private readonly applicationRepository;
    private readonly logger;
    constructor(documentRepository: Repository<FinancingDocument>, applicationRepository: Repository<FinancingApplication>);
    uploadDocument(applicationId: number, userId: number, file: any, documentType: DocumentType): Promise<FinancingDocument>;
    getApplicationDocuments(applicationId: number, userId: number): Promise<FinancingDocument[]>;
    getDocument(documentId: number, userId: number): Promise<FinancingDocument>;
    deleteDocument(documentId: number, userId: number): Promise<void>;
    getDocumentStats(applicationId: number, userId: number): Promise<{
        total: number;
        by_type: Record<string, number>;
        required_uploaded: number;
        required_total: number;
    }>;
}
