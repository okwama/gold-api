import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindManyOptions, Like, Between } from 'typeorm';
import {
  ImportRequest,
  ImportRequestDocument,
  ImportRequestStatusHistory,
  ImportRequestCommunication,
  RequestStatus,
  RequestType,
} from './entities/import-request.entity';
import {
  CreateImportRequestDto,
  UpdateImportRequestDto,
  QuoteRequestDto,
  StatusUpdateDto,
  CreateCommunicationDto,
  ImportRequestFiltersDto,
} from './dto/create-import-request.dto';

@Injectable()
export class ImportRequestsService {
  private readonly logger = new Logger(ImportRequestsService.name);

  constructor(
    @InjectRepository(ImportRequest)
    private importRequestRepository: Repository<ImportRequest>,
    @InjectRepository(ImportRequestDocument)
    private documentRepository: Repository<ImportRequestDocument>,
    @InjectRepository(ImportRequestStatusHistory)
    private statusHistoryRepository: Repository<ImportRequestStatusHistory>,
    @InjectRepository(ImportRequestCommunication)
    private communicationRepository: Repository<ImportRequestCommunication>,
  ) {}

  async createImportRequest(
    userId: number,
    createDto: CreateImportRequestDto,
  ): Promise<ImportRequest> {
    this.logger.log(`Creating import request for user ${userId}`);

    const importRequest = this.importRequestRepository.create({
      ...createDto,
      userId,
    });

    const savedRequest = await this.importRequestRepository.save(importRequest);

    // Create initial status history
    await this.createStatusHistory(savedRequest.id, null, RequestStatus.PENDING, userId, 'Request created');

    this.logger.log(`Import request ${savedRequest.id} created successfully`);
    return this.findById(savedRequest.id);
  }

  async findAll(
    userId: number,
    filters: ImportRequestFiltersDto,
  ): Promise<{ requests: ImportRequest[]; total: number; page: number; limit: number }> {
    this.logger.log(`Finding import requests for user ${userId} with filters:`, filters);

    const {
      requestType,
      status,
      priority,
      vehicleMake,
      vehicleModel,
      vehicleYear,
      sourceCountry,
      page = 1,
      limit = 10,
      search,
    } = filters;

    const queryBuilder = this.importRequestRepository
      .createQueryBuilder('request')
      .leftJoinAndSelect('request.user', 'user')
      .leftJoinAndSelect('request.documents', 'documents')
      .leftJoinAndSelect('request.statusHistory', 'statusHistory')
      .where('request.userId = :userId', { userId });

    // Apply filters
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
      queryBuilder.andWhere(
        '(request.vehicleMake LIKE :search OR request.vehicleModel LIKE :search OR request.requestNotes LIKE :search)',
        { search: `%${search}%` },
      );
    }

    // Pagination
    const skip = (page - 1) * limit;
    queryBuilder.skip(skip).take(limit);

    // Order by creation date (newest first)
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

  async findById(id: number, userId?: number): Promise<ImportRequest> {
    this.logger.log(`Finding import request ${id}`);

    const whereCondition: any = { id };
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
      throw new NotFoundException(`Import request with ID ${id} not found`);
    }

    return request;
  }

  async updateImportRequest(
    id: number,
    userId: number,
    updateDto: UpdateImportRequestDto,
  ): Promise<ImportRequest> {
    this.logger.log(`Updating import request ${id} for user ${userId}`);

    const request = await this.findById(id, userId);

    // Check if request can be updated
    if (request.status === RequestStatus.APPROVED || request.status === RequestStatus.REJECTED) {
      throw new BadRequestException('Cannot update approved or rejected requests');
    }

    Object.assign(request, updateDto);
    const updatedRequest = await this.importRequestRepository.save(request);

    this.logger.log(`Import request ${id} updated successfully`);
    return this.findById(updatedRequest.id, userId);
  }

  async deleteImportRequest(id: number, userId: number): Promise<void> {
    this.logger.log(`Deleting import request ${id} for user ${userId}`);

    const request = await this.findById(id, userId);

    // Check if request can be deleted
    if (request.status === RequestStatus.APPROVED || request.status === RequestStatus.IN_PROGRESS) {
      throw new BadRequestException('Cannot delete approved or in-progress requests');
    }

    await this.importRequestRepository.remove(request);
    this.logger.log(`Import request ${id} deleted successfully`);
  }

  async updateStatus(
    id: number,
    statusUpdateDto: StatusUpdateDto,
    adminUserId?: number,
  ): Promise<ImportRequest> {
    this.logger.log(`Updating status for import request ${id} to ${statusUpdateDto.status}`);

    const request = await this.findById(id);

    const oldStatus = request.status;
    const newStatus = statusUpdateDto.status as RequestStatus;

    // Validate status transition
    this.validateStatusTransition(oldStatus, newStatus);

    request.status = newStatus;

    // Set specific fields based on status
    if (newStatus === RequestStatus.APPROVED) {
      request.approvedBy = adminUserId;
      request.approvedAt = new Date();
    }

    const updatedRequest = await this.importRequestRepository.save(request);

    // Create status history
    await this.createStatusHistory(
      id,
      oldStatus,
      newStatus,
      adminUserId || null,
      statusUpdateDto.changeReason,
      statusUpdateDto.notes,
    );

    this.logger.log(`Status updated for import request ${id} from ${oldStatus} to ${newStatus}`);
    return this.findById(updatedRequest.id);
  }

  async provideQuote(
    id: number,
    quoteDto: QuoteRequestDto,
    adminUserId: number,
  ): Promise<ImportRequest> {
    this.logger.log(`Providing quote for import request ${id}`);

    const request = await this.findById(id);

    if (request.requestType !== RequestType.QUOTE_REQUEST) {
      throw new BadRequestException('Can only provide quotes for quote requests');
    }

    if (request.status !== RequestStatus.PENDING && request.status !== RequestStatus.IN_PROGRESS) {
      throw new BadRequestException('Can only quote pending or in-progress requests');
    }

    request.quotedPrice = quoteDto.quotedPrice;
    request.currency = quoteDto.currency || request.currency;
    request.adminNotes = quoteDto.adminNotes;
    request.quotedBy = adminUserId;
    request.quotedAt = new Date();
    request.status = RequestStatus.QUOTED;

    const updatedRequest = await this.importRequestRepository.save(request);

    // Create status history
    await this.createStatusHistory(
      id,
      request.status,
      RequestStatus.QUOTED,
      adminUserId,
      quoteDto.changeReason || 'Quote provided',
      `Quote: ${quoteDto.quotedPrice} ${quoteDto.currency || request.currency}`,
    );

    // Create communication
    await this.createCommunication(
      id,
      adminUserId,
      'admin',
      `Quote provided: ${quoteDto.quotedPrice} ${quoteDto.currency || request.currency}${quoteDto.adminNotes ? `\n\nNotes: ${quoteDto.adminNotes}` : ''}`,
      'quote',
    );

    this.logger.log(`Quote provided for import request ${id}: ${quoteDto.quotedPrice} ${quoteDto.currency || request.currency}`);
    return this.findById(updatedRequest.id);
  }

  async addCommunication(
    id: number,
    userId: number,
    communicationDto: CreateCommunicationDto,
  ): Promise<ImportRequestCommunication> {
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

  async getStatistics(userId?: number): Promise<any> {
    this.logger.log('Getting import request statistics');

    const queryBuilder = this.importRequestRepository.createQueryBuilder('request');

    if (userId) {
      queryBuilder.where('request.userId = :userId', { userId });
    }

    const [
      totalRequests,
      pendingRequests,
      inProgressRequests,
      quotedRequests,
      approvedRequests,
      rejectedRequests,
      importRequests,
      quoteRequests,
    ] = await Promise.all([
      queryBuilder.clone().getCount(),
      queryBuilder.clone().where('request.status = :status', { status: RequestStatus.PENDING }).getCount(),
      queryBuilder.clone().where('request.status = :status', { status: RequestStatus.IN_PROGRESS }).getCount(),
      queryBuilder.clone().where('request.status = :status', { status: RequestStatus.QUOTED }).getCount(),
      queryBuilder.clone().where('request.status = :status', { status: RequestStatus.APPROVED }).getCount(),
      queryBuilder.clone().where('request.status = :status', { status: RequestStatus.REJECTED }).getCount(),
      queryBuilder.clone().where('request.requestType = :type', { type: RequestType.IMPORT_REQUEST }).getCount(),
      queryBuilder.clone().where('request.requestType = :type', { type: RequestType.QUOTE_REQUEST }).getCount(),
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

  private async createStatusHistory(
    requestId: number,
    oldStatus: RequestStatus | null,
    newStatus: RequestStatus,
    changedBy: number | null,
    changeReason?: string,
    notes?: string,
  ): Promise<void> {
    const insertData: any = {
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

  private async createCommunication(
    requestId: number,
    senderId: number,
    senderType: 'user' | 'admin',
    message: string,
    messageType: string = 'text',
    isInternal: boolean = false,
  ): Promise<ImportRequestCommunication> {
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

  private validateStatusTransition(oldStatus: RequestStatus, newStatus: RequestStatus): void {
    const validTransitions: Record<RequestStatus, RequestStatus[]> = {
      [RequestStatus.PENDING]: [RequestStatus.IN_PROGRESS, RequestStatus.REJECTED, RequestStatus.CANCELLED],
      [RequestStatus.IN_PROGRESS]: [RequestStatus.QUOTED, RequestStatus.REJECTED, RequestStatus.CANCELLED],
      [RequestStatus.QUOTED]: [RequestStatus.APPROVED, RequestStatus.REJECTED, RequestStatus.CANCELLED],
      [RequestStatus.APPROVED]: [], // No transitions from approved
      [RequestStatus.REJECTED]: [RequestStatus.PENDING], // Can be reopened
      [RequestStatus.CANCELLED]: [RequestStatus.PENDING], // Can be reopened
    };

    if (!validTransitions[oldStatus].includes(newStatus)) {
      throw new BadRequestException(
        `Invalid status transition from ${oldStatus} to ${newStatus}`,
      );
    }
  }
}
