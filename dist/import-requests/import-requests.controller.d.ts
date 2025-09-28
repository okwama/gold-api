import { ImportRequestsService } from './import-requests.service';
import { CreateImportRequestDto, UpdateImportRequestDto, QuoteRequestDto, StatusUpdateDto, CreateCommunicationDto, ImportRequestFiltersDto } from './dto/create-import-request.dto';
export declare class ImportRequestsController {
    private readonly importRequestsService;
    private readonly logger;
    constructor(importRequestsService: ImportRequestsService);
    createImportRequest(req: any, createDto: CreateImportRequestDto): Promise<import("./entities/import-request.entity").ImportRequest>;
    findAll(req: any, filters: ImportRequestFiltersDto): Promise<{
        requests: import("./entities/import-request.entity").ImportRequest[];
        total: number;
        page: number;
        limit: number;
    }>;
    getStatistics(req: any): Promise<any>;
    findById(req: any, id: number): Promise<import("./entities/import-request.entity").ImportRequest>;
    updateImportRequest(req: any, id: number, updateDto: UpdateImportRequestDto): Promise<import("./entities/import-request.entity").ImportRequest>;
    deleteImportRequest(req: any, id: number): Promise<void>;
    addCommunication(req: any, id: number, communicationDto: CreateCommunicationDto): Promise<import("./entities/import-request.entity").ImportRequestCommunication>;
    updateStatus(req: any, id: number, statusUpdateDto: StatusUpdateDto): Promise<import("./entities/import-request.entity").ImportRequest>;
    provideQuote(req: any, id: number, quoteDto: QuoteRequestDto): Promise<import("./entities/import-request.entity").ImportRequest>;
    createGuestImportRequest(createDto: CreateImportRequestDto): Promise<import("./entities/import-request.entity").ImportRequest>;
    getPublicStatistics(): Promise<any>;
}
