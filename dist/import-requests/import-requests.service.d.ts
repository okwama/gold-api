import { Repository } from 'typeorm';
import { ImportRequest, ImportRequestDocument, ImportRequestStatusHistory, ImportRequestCommunication } from './entities/import-request.entity';
import { CreateImportRequestDto, UpdateImportRequestDto, QuoteRequestDto, StatusUpdateDto, CreateCommunicationDto, ImportRequestFiltersDto } from './dto/create-import-request.dto';
export declare class ImportRequestsService {
    private importRequestRepository;
    private documentRepository;
    private statusHistoryRepository;
    private communicationRepository;
    private readonly logger;
    constructor(importRequestRepository: Repository<ImportRequest>, documentRepository: Repository<ImportRequestDocument>, statusHistoryRepository: Repository<ImportRequestStatusHistory>, communicationRepository: Repository<ImportRequestCommunication>);
    createImportRequest(userId: number, createDto: CreateImportRequestDto): Promise<ImportRequest>;
    findAll(userId: number, filters: ImportRequestFiltersDto): Promise<{
        requests: ImportRequest[];
        total: number;
        page: number;
        limit: number;
    }>;
    findById(id: number, userId?: number): Promise<ImportRequest>;
    updateImportRequest(id: number, userId: number, updateDto: UpdateImportRequestDto): Promise<ImportRequest>;
    deleteImportRequest(id: number, userId: number): Promise<void>;
    updateStatus(id: number, statusUpdateDto: StatusUpdateDto, adminUserId?: number): Promise<ImportRequest>;
    provideQuote(id: number, quoteDto: QuoteRequestDto, adminUserId: number): Promise<ImportRequest>;
    addCommunication(id: number, userId: number, communicationDto: CreateCommunicationDto): Promise<ImportRequestCommunication>;
    getStatistics(userId?: number): Promise<any>;
    private createStatusHistory;
    private createCommunication;
    private validateStatusTransition;
}
