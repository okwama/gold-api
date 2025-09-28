import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { User } from '../../auth/entities/user.entity';

export enum RequestType {
  IMPORT_REQUEST = 'import_request',
  QUOTE_REQUEST = 'quote_request',
}

export enum RequestStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  QUOTED = 'quoted',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  CANCELLED = 'cancelled',
}

export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
}

export enum VehicleCondition {
  NEW = 'new',
  USED = 'used',
  CERTIFIED = 'certified',
}

export enum Transmission {
  MANUAL = 'manual',
  AUTOMATIC = 'automatic',
  CVT = 'cvt',
  SEMI_AUTOMATIC = 'semi_automatic',
}

export enum FuelType {
  PETROL = 'petrol',
  DIESEL = 'diesel',
  HYBRID = 'hybrid',
  ELECTRIC = 'electric',
  LPG = 'lpg',
  CNG = 'cng',
}

export enum DriveType {
  FWD = 'fwd',
  RWD = 'rwd',
  AWD = 'awd',
  FOUR_WD = '4wd',
}

export enum DeliveryTime {
  ASAP = 'asap',
  ONE_MONTH = '1_month',
  TWO_MONTHS = '2_months',
  THREE_MONTHS = '3_months',
  FLEXIBLE = 'flexible',
}

@Entity('import_requests')
export class ImportRequest {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id' })
  userId: number;

  @Column({
    type: 'enum',
    enum: RequestType,
    default: RequestType.IMPORT_REQUEST,
    name: 'request_type',
  })
  requestType: RequestType;

  @Column({
    type: 'enum',
    enum: RequestStatus,
    default: RequestStatus.PENDING,
  })
  status: RequestStatus;

  @Column({
    type: 'enum',
    enum: Priority,
    default: Priority.MEDIUM,
  })
  priority: Priority;

  // Vehicle Information
  @Column({ name: 'vehicle_make', length: 100 })
  vehicleMake: string;

  @Column({ name: 'vehicle_model', length: 100 })
  vehicleModel: string;

  @Column({ name: 'vehicle_year', type: 'int' })
  vehicleYear: number;

  @Column({ name: 'vehicle_variant', length: 100, nullable: true })
  vehicleVariant?: string;

  @Column({ name: 'vehicle_color', length: 50, nullable: true })
  vehicleColor?: string;

  @Column({ name: 'vehicle_interior_color', length: 50, nullable: true })
  vehicleInteriorColor?: string;

  @Column({
    type: 'enum',
    enum: VehicleCondition,
    default: VehicleCondition.NEW,
    name: 'vehicle_condition',
  })
  vehicleCondition: VehicleCondition;

  @Column({ name: 'vehicle_mileage', type: 'int', nullable: true })
  vehicleMileage?: number;

  @Column({
    type: 'enum',
    enum: Transmission,
    nullable: true,
    name: 'vehicle_transmission',
  })
  vehicleTransmission?: Transmission;

  @Column({
    type: 'enum',
    enum: FuelType,
    nullable: true,
    name: 'vehicle_fuel_type',
  })
  vehicleFuelType?: FuelType;

  @Column({ name: 'vehicle_engine_size', length: 20, nullable: true })
  vehicleEngineSize?: string;

  @Column({
    type: 'enum',
    enum: DriveType,
    nullable: true,
    name: 'vehicle_drive_type',
  })
  vehicleDriveType?: DriveType;

  @Column({ name: 'vehicle_body_type', length: 50, nullable: true })
  vehicleBodyType?: string;

  @Column({ name: 'vehicle_doors', type: 'int', nullable: true })
  vehicleDoors?: number;

  @Column({ name: 'vehicle_seats', type: 'int', nullable: true })
  vehicleSeats?: number;

  // Import/Quote Details
  @Column({ name: 'source_country', length: 100, nullable: true })
  sourceCountry?: string;

  @Column({ name: 'destination_country', length: 100, default: 'Kenya' })
  destinationCountry: string;

  @Column({ name: 'estimated_price', type: 'decimal', precision: 12, scale: 2, nullable: true })
  estimatedPrice?: number;

  @Column({ name: 'quoted_price', type: 'decimal', precision: 12, scale: 2, nullable: true })
  quotedPrice?: number;

  @Column({ length: 3, default: 'KES' })
  currency: string;

  @Column({ name: 'budget_range_min', type: 'decimal', precision: 12, scale: 2, nullable: true })
  budgetRangeMin?: number;

  @Column({ name: 'budget_range_max', type: 'decimal', precision: 12, scale: 2, nullable: true })
  budgetRangeMax?: number;

  @Column({
    type: 'enum',
    enum: DeliveryTime,
    default: DeliveryTime.FLEXIBLE,
    name: 'preferred_delivery_time',
  })
  preferredDeliveryTime: DeliveryTime;

  @Column({ name: 'special_requirements', type: 'text', nullable: true })
  specialRequirements?: string;

  // Additional Information
  @Column({ name: 'vin_number', length: 17, nullable: true })
  vinNumber?: string;

  @Column({ name: 'registration_number', length: 50, nullable: true })
  registrationNumber?: string;

  @Column({ name: 'current_location', length: 255, nullable: true })
  currentLocation?: string;

  @Column({ name: 'seller_contact', length: 255, nullable: true })
  sellerContact?: string;

  @Column({ name: 'seller_website', length: 255, nullable: true })
  sellerWebsite?: string;

  // Request Details
  @Column({ name: 'request_notes', type: 'text', nullable: true })
  requestNotes?: string;

  @Column({ name: 'admin_notes', type: 'text', nullable: true })
  adminNotes?: string;

  @Column({ name: 'quoted_by', type: 'int', nullable: true })
  quotedBy?: number;

  @Column({ name: 'quoted_at', type: 'timestamp', nullable: true })
  quotedAt?: Date;

  @Column({ name: 'approved_by', type: 'int', nullable: true })
  approvedBy?: number;

  @Column({ name: 'approved_at', type: 'timestamp', nullable: true })
  approvedAt?: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  // Relations
  @ManyToOne(() => User, { eager: true })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => ImportRequestDocument, (document) => document.request, { cascade: true })
  documents: ImportRequestDocument[];

  @OneToMany(() => ImportRequestStatusHistory, (history) => history.request, { cascade: true })
  statusHistory: ImportRequestStatusHistory[];

  @OneToMany(() => ImportRequestCommunication, (communication) => communication.request, { cascade: true })
  communications: ImportRequestCommunication[];
}

@Entity('import_request_documents')
export class ImportRequestDocument {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'request_id' })
  requestId: number;

  @Column({
    type: 'enum',
    enum: ['vehicle_photo', 'vehicle_video', 'inspection_report', 'registration_document', 'insurance_document', 'other'],
    name: 'document_type',
  })
  documentType: string;

  @Column({ name: 'file_name', length: 255 })
  fileName: string;

  @Column({ name: 'file_path', length: 500 })
  filePath: string;

  @Column({ name: 'file_size', type: 'int', nullable: true })
  fileSize?: number;

  @Column({ name: 'mime_type', length: 100, nullable: true })
  mimeType?: string;

  @Column({ length: 255, nullable: true })
  description?: string;

  @CreateDateColumn({ name: 'uploaded_at' })
  uploadedAt: Date;

  @ManyToOne(() => ImportRequest, (request) => request.documents)
  @JoinColumn({ name: 'request_id' })
  request: ImportRequest;
}

@Entity('import_request_status_history')
export class ImportRequestStatusHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'request_id' })
  requestId: number;

  @Column({
    type: 'enum',
    enum: RequestStatus,
    nullable: true,
    name: 'old_status',
  })
  oldStatus?: RequestStatus;

  @Column({
    type: 'enum',
    enum: RequestStatus,
    name: 'new_status',
  })
  newStatus: RequestStatus;

  @Column({ name: 'changed_by', type: 'int', nullable: true })
  changedBy?: number;

  @Column({ name: 'change_reason', length: 255, nullable: true })
  changeReason?: string;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ManyToOne(() => ImportRequest, (request) => request.statusHistory)
  @JoinColumn({ name: 'request_id' })
  request: ImportRequest;
}

@Entity('import_request_communications')
export class ImportRequestCommunication {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'request_id' })
  requestId: number;

  @Column({ name: 'sender_id' })
  senderId: number;

  @Column({
    type: 'enum',
    enum: ['user', 'admin'],
    name: 'sender_type',
  })
  senderType: string;

  @Column({ type: 'text' })
  message: string;

  @Column({
    type: 'enum',
    enum: ['text', 'quote', 'status_update', 'document', 'system'],
    default: 'text',
    name: 'message_type',
  })
  messageType: string;

  @Column({ name: 'is_internal', type: 'boolean', default: false })
  isInternal: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ManyToOne(() => ImportRequest, (request) => request.communications)
  @JoinColumn({ name: 'request_id' })
  request: ImportRequest;
}
