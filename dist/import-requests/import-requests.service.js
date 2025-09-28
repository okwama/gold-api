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
var ImportRequestsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImportRequestsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const import_request_entity_1 = require("./entities/import-request.entity");
let ImportRequestsService = ImportRequestsService_1 = class ImportRequestsService {
    importRequestRepository;
    documentRepository;
    statusHistoryRepository;
    communicationRepository;
    logger = new common_1.Logger(ImportRequestsService_1.name);
    constructor(importRequestRepository, documentRepository, statusHistoryRepository, communicationRepository) {
        this.importRequestRepository = importRequestRepository;
        this.documentRepository = documentRepository;
        this.statusHistoryRepository = statusHistoryRepository;
        this.communicationRepository = communicationRepository;
    }
    async createImportRequest(userId, createDto) {
        this.logger.log(`Creating import request for user ${userId}`);
        const importRequest = this.importRequestRepository.create({
            ...createDto,
            userId,
        });
        const savedRequest = await this.importRequestRepository.save(importRequest);
        await this.createStatusHistory(savedRequest.id, null, import_request_entity_1.RequestStatus.PENDING, userId, 'Request created');
        this.logger.log(`Import request ${savedRequest.id} created successfully`);
        return this.findById(savedRequest.id);
    }
    async findAll(userId, filters) {
        this.logger.log(`Finding import requests for user ${userId} with filters:`, filters);
        const { requestType, status, priority, vehicleMake, vehicleModel, vehicleYear, sourceCountry, page = 1, limit = 10, search, } = filters;
        const queryBuilder = this.importRequestRepository
            .createQueryBuilder('request')
            .leftJoinAndSelect('request.user', 'user')
            .leftJoinAndSelect('request.documents', 'documents')
            .leftJoinAndSelect('request.statusHistory', 'statusHistory')
            .where('request.userId = :userId', { userId });
        if (requestType) {
            queryBuilder.andWhere('request.requestType = :requestType', { requestType });
        }
        if (status) {
            queryBuilder.andWhere('request.status = :status', { status });
        }
        if (priority) {
            queryBuilder.andWhere('request.priority = :priority', { priority });
        }
        if (vehicleMake) {
            queryBuilder.andWhere('request.vehicleMake LIKE :vehicleMake', {
                vehicleMake: `%${vehicleMake}%`,
            });
        }
        if (vehicleModel) {
            queryBuilder.andWhere('request.vehicleModel LIKE :vehicleModel', {
                vehicleModel: `%${vehicleModel}%`,
            });
        }
        if (vehicleYear) {
            queryBuilder.andWhere('request.vehicleYear = :vehicleYear', { vehicleYear });
        }
        if (sourceCountry) {
            queryBuilder.andWhere('request.sourceCountry LIKE :sourceCountry', {
                sourceCountry: `%${sourceCountry}%`,
            });
        }
        if (search) {
            queryBuilder.andWhere('(request.vehicleMake LIKE :search OR request.vehicleModel LIKE :search OR request.requestNotes LIKE :search)', { search: `%${search}%` });
        }
        const skip = (page - 1) * limit;
        queryBuilder.skip(skip).take(limit);
        queryBuilder.orderBy('request.createdAt', 'DESC');
        const [requests, total] = await queryBuilder.getManyAndCount();
        this.logger.log(`Found ${requests.length} import requests out of ${total} total`);
        return {
            requests,
            total,
            page,
            limit,
        };
    }
    async findById(id, userId) {
        this.logger.log(`Finding import request ${id}`);
        const whereCondition = { id };
        if (userId) {
            whereCondition.userId = userId;
        }
        const request = await this.importRequestRepository.findOne({
            where: whereCondition,
            relations: [
                'user',
                'documents',
                'statusHistory',
                'communications',
            ],
            order: {
                statusHistory: { createdAt: 'DESC' },
                communications: { createdAt: 'DESC' },
            },
        });
        if (!request) {
            throw new common_1.NotFoundException(`Import request with ID ${id} not found`);
        }
        return request;
    }
    async updateImportRequest(id, userId, updateDto) {
        this.logger.log(`Updating import request ${id} for user ${userId}`);
        const request = await this.findById(id, userId);
        if (request.status === import_request_entity_1.RequestStatus.APPROVED || request.status === import_request_entity_1.RequestStatus.REJECTED) {
            throw new common_1.BadRequestException('Cannot update approved or rejected requests');
        }
        Object.assign(request, updateDto);
        const updatedRequest = await this.importRequestRepository.save(request);
        this.logger.log(`Import request ${id} updated successfully`);
        return this.findById(updatedRequest.id, userId);
    }
    async deleteImportRequest(id, userId) {
        this.logger.log(`Deleting import request ${id} for user ${userId}`);
        const request = await this.findById(id, userId);
        if (request.status === import_request_entity_1.RequestStatus.APPROVED || request.status === import_request_entity_1.RequestStatus.IN_PROGRESS) {
            throw new common_1.BadRequestException('Cannot delete approved or in-progress requests');
        }
        await this.importRequestRepository.remove(request);
        this.logger.log(`Import request ${id} deleted successfully`);
    }
    async updateStatus(id, statusUpdateDto, adminUserId) {
        this.logger.log(`Updating status for import request ${id} to ${statusUpdateDto.status}`);
        const request = await this.findById(id);
        const oldStatus = request.status;
        const newStatus = statusUpdateDto.status;
        this.validateStatusTransition(oldStatus, newStatus);
        request.status = newStatus;
        if (newStatus === import_request_entity_1.RequestStatus.APPROVED) {
            request.approvedBy = adminUserId;
            request.approvedAt = new Date();
        }
        const updatedRequest = await this.importRequestRepository.save(request);
        await this.createStatusHistory(id, oldStatus, newStatus, adminUserId || null, statusUpdateDto.changeReason, statusUpdateDto.notes);
        this.logger.log(`Status updated for import request ${id} from ${oldStatus} to ${newStatus}`);
        return this.findById(updatedRequest.id);
    }
    async provideQuote(id, quoteDto, adminUserId) {
        this.logger.log(`Providing quote for import request ${id}`);
        const request = await this.findById(id);
        if (request.requestType !== import_request_entity_1.RequestType.QUOTE_REQUEST) {
            throw new common_1.BadRequestException('Can only provide quotes for quote requests');
        }
        if (request.status !== import_request_entity_1.RequestStatus.PENDING && request.status !== import_request_entity_1.RequestStatus.IN_PROGRESS) {
            throw new common_1.BadRequestException('Can only quote pending or in-progress requests');
        }
        request.quotedPrice = quoteDto.quotedPrice;
        request.currency = quoteDto.currency || request.currency;
        request.adminNotes = quoteDto.adminNotes;
        request.quotedBy = adminUserId;
        request.quotedAt = new Date();
        request.status = import_request_entity_1.RequestStatus.QUOTED;
        const updatedRequest = await this.importRequestRepository.save(request);
        await this.createStatusHistory(id, request.status, import_request_entity_1.RequestStatus.QUOTED, adminUserId, quoteDto.changeReason || 'Quote provided', `Quote: ${quoteDto.quotedPrice} ${quoteDto.currency || request.currency}`);
        await this.createCommunication(id, adminUserId, 'admin', `Quote provided: ${quoteDto.quotedPrice} ${quoteDto.currency || request.currency}${quoteDto.adminNotes ? `\n\nNotes: ${quoteDto.adminNotes}` : ''}`, 'quote');
        this.logger.log(`Quote provided for import request ${id}: ${quoteDto.quotedPrice} ${quoteDto.currency || request.currency}`);
        return this.findById(updatedRequest.id);
    }
    async addCommunication(id, userId, communicationDto) {
        this.logger.log(`Adding communication to import request ${id}`);
        const request = await this.findById(id, userId);
        const communication = this.communicationRepository.create({
            requestId: id,
            senderId: userId,
            senderType: 'user',
            ...communicationDto,
        });
        const savedCommunication = await this.communicationRepository.save(communication);
        this.logger.log(`Communication added to import request ${id}`);
        return savedCommunication;
    }
    async getStatistics(userId) {
        this.logger.log('Getting import request statistics');
        const queryBuilder = this.importRequestRepository.createQueryBuilder('request');
        if (userId) {
            queryBuilder.where('request.userId = :userId', { userId });
        }
        const [totalRequests, pendingRequests, inProgressRequests, quotedRequests, approvedRequests, rejectedRequests, importRequests, quoteRequests,] = await Promise.all([
            queryBuilder.clone().getCount(),
            queryBuilder.clone().where('request.status = :status', { status: import_request_entity_1.RequestStatus.PENDING }).getCount(),
            queryBuilder.clone().where('request.status = :status', { status: import_request_entity_1.RequestStatus.IN_PROGRESS }).getCount(),
            queryBuilder.clone().where('request.status = :status', { status: import_request_entity_1.RequestStatus.QUOTED }).getCount(),
            queryBuilder.clone().where('request.status = :status', { status: import_request_entity_1.RequestStatus.APPROVED }).getCount(),
            queryBuilder.clone().where('request.status = :status', { status: import_request_entity_1.RequestStatus.REJECTED }).getCount(),
            queryBuilder.clone().where('request.requestType = :type', { type: import_request_entity_1.RequestType.IMPORT_REQUEST }).getCount(),
            queryBuilder.clone().where('request.requestType = :type', { type: import_request_entity_1.RequestType.QUOTE_REQUEST }).getCount(),
        ]);
        return {
            totalRequests,
            statusBreakdown: {
                pending: pendingRequests,
                inProgress: inProgressRequests,
                quoted: quotedRequests,
                approved: approvedRequests,
                rejected: rejectedRequests,
            },
            typeBreakdown: {
                importRequests,
                quoteRequests,
            },
        };
    }
    async createStatusHistory(requestId, oldStatus, newStatus, changedBy, changeReason, notes) {
        const insertData = {
            requestId,
            newStatus,
        };
        if (oldStatus !== null) {
            insertData.oldStatus = oldStatus;
        }
        if (changedBy !== null) {
            insertData.changedBy = changedBy;
        }
        if (changeReason) {
            insertData.changeReason = changeReason;
        }
        if (notes) {
            insertData.notes = notes;
        }
        await this.statusHistoryRepository.insert(insertData);
    }
    async createCommunication(requestId, senderId, senderType, message, messageType = 'text', isInternal = false) {
        const result = await this.communicationRepository.insert({
            requestId,
            senderId,
            senderType,
            message,
            messageType,
            isInternal,
        });
        const communication = await this.communicationRepository.findOne({
            where: { id: result.identifiers[0].id },
        });
        if (!communication) {
            throw new Error('Failed to create communication');
        }
        return communication;
    }
    validateStatusTransition(oldStatus, newStatus) {
        const validTransitions = {
            [import_request_entity_1.RequestStatus.PENDING]: [import_request_entity_1.RequestStatus.IN_PROGRESS, import_request_entity_1.RequestStatus.REJECTED, import_request_entity_1.RequestStatus.CANCELLED],
            [import_request_entity_1.RequestStatus.IN_PROGRESS]: [import_request_entity_1.RequestStatus.QUOTED, import_request_entity_1.RequestStatus.REJECTED, import_request_entity_1.RequestStatus.CANCELLED],
            [import_request_entity_1.RequestStatus.QUOTED]: [import_request_entity_1.RequestStatus.APPROVED, import_request_entity_1.RequestStatus.REJECTED, import_request_entity_1.RequestStatus.CANCELLED],
            [import_request_entity_1.RequestStatus.APPROVED]: [],
            [import_request_entity_1.RequestStatus.REJECTED]: [import_request_entity_1.RequestStatus.PENDING],
            [import_request_entity_1.RequestStatus.CANCELLED]: [import_request_entity_1.RequestStatus.PENDING],
        };
        if (!validTransitions[oldStatus].includes(newStatus)) {
            throw new common_1.BadRequestException(`Invalid status transition from ${oldStatus} to ${newStatus}`);
        }
    }
};
exports.ImportRequestsService = ImportRequestsService;
exports.ImportRequestsService = ImportRequestsService = ImportRequestsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(import_request_entity_1.ImportRequest)),
    __param(1, (0, typeorm_1.InjectRepository)(import_request_entity_1.ImportRequestDocument)),
    __param(2, (0, typeorm_1.InjectRepository)(import_request_entity_1.ImportRequestStatusHistory)),
    __param(3, (0, typeorm_1.InjectRepository)(import_request_entity_1.ImportRequestCommunication)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], ImportRequestsService);
//# sourceMappingURL=import-requests.service.js.map