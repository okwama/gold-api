import { Injectable, NotFoundException, UnauthorizedException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FinancingDocument, DocumentType } from './entities/financing-document.entity';
import { FinancingApplication } from './entities/financing-application.entity';

@Injectable()
export class DocumentService {
  private readonly logger = new Logger(DocumentService.name);

  constructor(
    @InjectRepository(FinancingDocument)
    private readonly documentRepository: Repository<FinancingDocument>,
    @InjectRepository(FinancingApplication)
    private readonly applicationRepository: Repository<FinancingApplication>,
  ) {}

  /**
   * Upload a document for a financing application
   */
  async uploadDocument(
    applicationId: number,
    userId: number,
    file: any,
    documentType: DocumentType,
  ): Promise<FinancingDocument> {
    // Verify the application belongs to the user
    const application = await this.applicationRepository.findOne({
      where: { id: applicationId, user_id: userId },
    });

    if (!application) {
      throw new NotFoundException('Financing application not found');
    }

    // Create document record
    const document = this.documentRepository.create({
      application_id: applicationId,
      document_type: documentType,
      file_name: file.originalname,
      file_path: file.path,
      file_size: file.size,
      mime_type: file.mimetype,
    });

    const savedDocument = await this.documentRepository.save(document);

    this.logger.log(`Document uploaded: ${savedDocument.id} for application ${applicationId}`);

    return savedDocument;
  }

  /**
   * Get documents for a specific application
   */
  async getApplicationDocuments(
    applicationId: number,
    userId: number,
  ): Promise<FinancingDocument[]> {
    // Verify the application belongs to the user
    const application = await this.applicationRepository.findOne({
      where: { id: applicationId, user_id: userId },
    });

    if (!application) {
      throw new NotFoundException('Financing application not found');
    }

    return this.documentRepository.find({
      where: { application_id: applicationId },
      order: { uploadedAt: 'DESC' },
    });
  }

  /**
   * Get a specific document
   */
  async getDocument(
    documentId: number,
    userId: number,
  ): Promise<FinancingDocument> {
    const document = await this.documentRepository.findOne({
      where: { id: documentId },
      relations: ['application'],
    });

    if (!document) {
      throw new NotFoundException('Document not found');
    }

    // Verify the application belongs to the user
    if (document.application.user_id !== userId) {
      throw new UnauthorizedException('Access denied');
    }

    return document;
  }

  /**
   * Delete a document
   */
  async deleteDocument(documentId: number, userId: number): Promise<void> {
    const document = await this.getDocument(documentId, userId);

    // TODO: Delete the actual file from storage
    // fs.unlinkSync(document.file_path);

    await this.documentRepository.remove(document);

    this.logger.log(`Document deleted: ${documentId} for user ${userId}`);
  }

  /**
   * Get document statistics for an application
   */
  async getDocumentStats(applicationId: number, userId: number): Promise<{
    total: number;
    by_type: Record<string, number>;
    required_uploaded: number;
    required_total: number;
  }> {
    // Verify the application belongs to the user
    const application = await this.applicationRepository.findOne({
      where: { id: applicationId, user_id: userId },
    });

    if (!application) {
      throw new NotFoundException('Financing application not found');
    }

    const documents = await this.documentRepository.find({
      where: { application_id: applicationId },
    });

    const byType: Record<string, number> = {};
    const requiredTypes = [
      DocumentType.INCOME_PROOF,
      DocumentType.BANK_STATEMENT,
      DocumentType.IDENTITY,
    ];

    let requiredUploaded = 0;

    documents.forEach(doc => {
      byType[doc.document_type] = (byType[doc.document_type] || 0) + 1;
      if (requiredTypes.includes(doc.document_type)) {
        requiredUploaded++;
      }
    });

    return {
      total: documents.length,
      by_type: byType,
      required_uploaded: requiredUploaded,
      required_total: requiredTypes.length,
    };
  }
}
