import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
  HttpCode,
  Logger,
  UseGuards,
  Request,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { FinancingService } from './financing.service';
import { DocumentService } from './document.service';
import { EmailService } from '../email/email.service';
import { CreateFinancingApplicationDto, UpdateFinancingApplicationDto } from './dto/financing.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { DocumentType } from './entities/financing-document.entity';
import { multerConfig } from '../config/multer.config';

@Controller('financing')
@UseGuards(JwtAuthGuard)
export class FinancingController {
  private readonly logger = new Logger(FinancingController.name);

  constructor(
    private readonly financingService: FinancingService,
    private readonly documentService: DocumentService,
    private readonly emailService: EmailService,
  ) {}

  /**
   * Create a new financing application
   * POST /financing/applications
   */
  @Post('applications')
  @HttpCode(HttpStatus.CREATED)
  async createApplication(
    @Request() req: any,
    @Body() createDto: CreateFinancingApplicationDto,
  ) {
    this.logger.log(`Creating financing application for user ${req.user.id}`);
    const application = await this.financingService.createApplication(req.user.id, createDto);
    
    // Send email notification
    try {
      await this.emailService.sendFinancingApplicationNotification(
        req.user.email,
        req.user.full_name || req.user.firstName,
        application.id,
        'submitted',
        {
          make: createDto.vehicle_make || '',
          model: createDto.vehicle_model || '',
          year: createDto.vehicle_year || new Date().getFullYear(),
        }
      );
    } catch (error) {
      this.logger.error('Failed to send application notification email:', error);
    }
    
    return application;
  }

  /**
   * Get all applications for the current user
   * GET /financing/applications
   */
  @Get('applications')
  @HttpCode(HttpStatus.OK)
  async getUserApplications(@Request() req: any) {
    this.logger.log(`Getting financing applications for user ${req.user.id}`);
    return this.financingService.getUserApplications(req.user.id);
  }

  /**
   * Get application statistics for the current user
   * GET /financing/stats
   */
  @Get('stats')
  @HttpCode(HttpStatus.OK)
  async getUserStats(@Request() req: any) {
    this.logger.log(`Getting financing stats for user ${req.user.id}`);
    return this.financingService.getUserApplicationStats(req.user.id);
  }

  /**
   * Get a specific application by ID
   * GET /financing/applications/:id
   */
  @Get('applications/:id')
  @HttpCode(HttpStatus.OK)
  async getApplication(@Param('id') id: string, @Request() req: any) {
    this.logger.log(`Getting financing application ${id} for user ${req.user.id}`);
    return this.financingService.getApplicationById(parseInt(id), req.user.id);
  }

  /**
   * Update an application
   * PATCH /financing/applications/:id
   */
  @Patch('applications/:id')
  @HttpCode(HttpStatus.OK)
  async updateApplication(
    @Param('id') id: string,
    @Request() req: any,
    @Body() updateDto: UpdateFinancingApplicationDto,
  ) {
    this.logger.log(`Updating financing application ${id} for user ${req.user.id}`);
    return this.financingService.updateApplication(parseInt(id), req.user.id, updateDto);
  }

  /**
   * Delete an application
   * DELETE /financing/applications/:id
   */
  @Delete('applications/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteApplication(@Param('id') id: string, @Request() req: any) {
    this.logger.log(`Deleting financing application ${id} for user ${req.user.id}`);
    await this.financingService.deleteApplication(parseInt(id), req.user.id);
  }

  /**
   * Calculate loan payment (utility endpoint)
   * POST /financing/calculate
   */
  @Post('calculate')
  @HttpCode(HttpStatus.OK)
  async calculatePayment(@Body() body: {
    loanAmount: number;
    interestRate: number;
    termMonths: number;
  }) {
    const { loanAmount, interestRate, termMonths } = body;
    const monthlyPayment = this.financingService.calculateMonthlyPayment(
      loanAmount,
      interestRate,
      termMonths,
    );

    return {
      loanAmount,
      interestRate,
      termMonths,
      monthlyPayment: Math.round(monthlyPayment * 100) / 100,
    };
  }

  /**
   * Upload a document for an application
   * POST /financing/applications/:id/documents
   */
  @Post('applications/:id/documents')
  @HttpCode(HttpStatus.CREATED)
  @UseInterceptors(FileInterceptor('file', multerConfig))
  async uploadDocument(
    @Param('id') applicationId: string,
    @Request() req: any,
    @UploadedFile() file: any,
    @Body('document_type') documentType: string,
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    if (!documentType || !Object.values(DocumentType).includes(documentType as DocumentType)) {
      throw new BadRequestException('Invalid document type');
    }

    this.logger.log(`Uploading document for application ${applicationId} by user ${req.user.id}`);
    
    const document = await this.documentService.uploadDocument(
      parseInt(applicationId),
      req.user.id,
      file,
      documentType as DocumentType,
    );

    // Send email notification for document upload
    try {
      await this.emailService.sendDocumentUploadNotification(
        req.user.email,
        req.user.full_name || req.user.firstName,
        parseInt(applicationId),
        documentType,
        file.originalname,
      );
    } catch (error) {
      this.logger.error('Failed to send document upload notification email:', error);
    }

    return document;
  }

  /**
   * Get documents for an application
   * GET /financing/applications/:id/documents
   */
  @Get('applications/:id/documents')
  @HttpCode(HttpStatus.OK)
  async getApplicationDocuments(@Param('id') applicationId: string, @Request() req: any) {
    this.logger.log(`Getting documents for application ${applicationId} by user ${req.user.id}`);
    return this.documentService.getApplicationDocuments(parseInt(applicationId), req.user.id);
  }

  /**
   * Get document statistics for an application
   * GET /financing/applications/:id/documents/stats
   */
  @Get('applications/:id/documents/stats')
  @HttpCode(HttpStatus.OK)
  async getDocumentStats(@Param('id') applicationId: string, @Request() req: any) {
    this.logger.log(`Getting document stats for application ${applicationId} by user ${req.user.id}`);
    return this.documentService.getDocumentStats(parseInt(applicationId), req.user.id);
  }

  /**
   * Download a document
   * GET /financing/documents/:id
   */
  @Get('documents/:id')
  @HttpCode(HttpStatus.OK)
  async getDocument(@Param('id') documentId: string, @Request() req: any) {
    this.logger.log(`Getting document ${documentId} by user ${req.user.id}`);
    return this.documentService.getDocument(parseInt(documentId), req.user.id);
  }

  /**
   * Delete a document
   * DELETE /financing/documents/:id
   */
  @Delete('documents/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteDocument(@Param('id') documentId: string, @Request() req: any) {
    this.logger.log(`Deleting document ${documentId} by user ${req.user.id}`);
    await this.documentService.deleteDocument(parseInt(documentId), req.user.id);
  }
}
