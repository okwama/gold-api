import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { FinancingApplication } from './financing-application.entity';

export enum DocumentType {
  INCOME_PROOF = 'income_proof',
  BANK_STATEMENT = 'bank_statement',
  CREDIT_REPORT = 'credit_report',
  IDENTITY = 'identity',
  EMPLOYMENT_VERIFICATION = 'employment_verification',
  OTHER = 'other'
}

@Entity('financing_documents')
export class FinancingDocument {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  application_id: number;

  @ManyToOne(() => FinancingApplication, application => application.id)
  @JoinColumn({ name: 'application_id' })
  application: FinancingApplication;

  @Column({
    type: 'enum',
    enum: DocumentType
  })
  document_type: DocumentType;

  @Column({ type: 'varchar', length: 255 })
  file_name: string;

  @Column({ type: 'varchar', length: 500 })
  file_path: string;

  @Column({ type: 'int', nullable: true })
  file_size: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  mime_type: string;

  @CreateDateColumn({ name: 'uploaded_at' })
  uploadedAt: Date;
}

