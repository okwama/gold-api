import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { User } from '../../auth/entities/user.entity';

export enum ApplicationType {
  PRE_APPROVAL = 'pre_approval',
  FULL_APPLICATION = 'full_application'
}

export enum EmploymentStatus {
  EMPLOYED = 'employed',
  SELF_EMPLOYED = 'self_employed',
  UNEMPLOYED = 'unemployed',
  RETIRED = 'retired',
  STUDENT = 'student'
}

export enum CreditScoreRange {
  EXCELLENT_740_PLUS = 'excellent_740_plus',
  GOOD_670_739 = 'good_670_739',
  FAIR_580_669 = 'fair_580_669',
  POOR_BELOW_580 = 'poor_below_580',
  UNKNOWN = 'unknown'
}

export enum ApplicationStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  UNDER_REVIEW = 'under_review',
  REQUIRES_DOCUMENTS = 'requires_documents'
}

@Entity('financing_applications')
export class FinancingApplication {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  user_id: number;

  @ManyToOne(() => User, user => user.id)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({
    type: 'enum',
    enum: ApplicationType,
    default: ApplicationType.PRE_APPROVAL
  })
  application_type: ApplicationType;

  @Column({ type: 'varchar', length: 50, nullable: true })
  vehicle_id: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  vehicle_make: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  vehicle_model: string;

  @Column({ type: 'int', nullable: true })
  vehicle_year: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true })
  vehicle_price: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true })
  loan_amount: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true })
  down_payment: number;

  @Column({ type: 'int', nullable: true })
  loan_term_months: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  monthly_payment: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  interest_rate: number;

  @Column({
    type: 'enum',
    enum: EmploymentStatus
  })
  employment_status: EmploymentStatus;

  @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true })
  annual_income: number;

  @Column({
    type: 'enum',
    enum: CreditScoreRange,
    nullable: true
  })
  credit_score_range: CreditScoreRange;

  @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true })
  existing_debt: number;

  @Column({
    type: 'enum',
    enum: ApplicationStatus,
    default: ApplicationStatus.PENDING
  })
  status: ApplicationStatus;

  @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true })
  approval_amount: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  approved_rate: number;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn({ name: 'createdAt' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updatedAt' })
  updatedAt: Date;
}

