import { User } from '../../auth/entities/user.entity';
export declare enum RequestType {
    IMPORT_REQUEST = "import_request",
    QUOTE_REQUEST = "quote_request"
}
export declare enum RequestStatus {
    PENDING = "pending",
    IN_PROGRESS = "in_progress",
    QUOTED = "quoted",
    APPROVED = "approved",
    REJECTED = "rejected",
    CANCELLED = "cancelled"
}
export declare enum Priority {
    LOW = "low",
    MEDIUM = "medium",
    HIGH = "high",
    URGENT = "urgent"
}
export declare enum VehicleCondition {
    NEW = "new",
    USED = "used",
    CERTIFIED = "certified"
}
export declare enum Transmission {
    MANUAL = "manual",
    AUTOMATIC = "automatic",
    CVT = "cvt",
    SEMI_AUTOMATIC = "semi_automatic"
}
export declare enum FuelType {
    PETROL = "petrol",
    DIESEL = "diesel",
    HYBRID = "hybrid",
    ELECTRIC = "electric",
    LPG = "lpg",
    CNG = "cng"
}
export declare enum DriveType {
    FWD = "fwd",
    RWD = "rwd",
    AWD = "awd",
    FOUR_WD = "4wd"
}
export declare enum DeliveryTime {
    ASAP = "asap",
    ONE_MONTH = "1_month",
    TWO_MONTHS = "2_months",
    THREE_MONTHS = "3_months",
    FLEXIBLE = "flexible"
}
export declare class ImportRequest {
    id: number;
    userId: number;
    requestType: RequestType;
    status: RequestStatus;
    priority: Priority;
    vehicleMake: string;
    vehicleModel: string;
    vehicleYear: number;
    vehicleVariant?: string;
    vehicleColor?: string;
    vehicleInteriorColor?: string;
    vehicleCondition: VehicleCondition;
    vehicleMileage?: number;
    vehicleTransmission?: Transmission;
    vehicleFuelType?: FuelType;
    vehicleEngineSize?: string;
    vehicleDriveType?: DriveType;
    vehicleBodyType?: string;
    vehicleDoors?: number;
    vehicleSeats?: number;
    sourceCountry?: string;
    destinationCountry: string;
    estimatedPrice?: number;
    quotedPrice?: number;
    currency: string;
    budgetRangeMin?: number;
    budgetRangeMax?: number;
    preferredDeliveryTime: DeliveryTime;
    specialRequirements?: string;
    vinNumber?: string;
    registrationNumber?: string;
    currentLocation?: string;
    sellerContact?: string;
    sellerWebsite?: string;
    requestNotes?: string;
    adminNotes?: string;
    quotedBy?: number;
    quotedAt?: Date;
    approvedBy?: number;
    approvedAt?: Date;
    createdAt: Date;
    updatedAt: Date;
    user: User;
    documents: ImportRequestDocument[];
    statusHistory: ImportRequestStatusHistory[];
    communications: ImportRequestCommunication[];
}
export declare class ImportRequestDocument {
    id: number;
    requestId: number;
    documentType: string;
    fileName: string;
    filePath: string;
    fileSize?: number;
    mimeType?: string;
    description?: string;
    uploadedAt: Date;
    request: ImportRequest;
}
export declare class ImportRequestStatusHistory {
    id: number;
    requestId: number;
    oldStatus?: RequestStatus;
    newStatus: RequestStatus;
    changedBy?: number;
    changeReason?: string;
    notes?: string;
    createdAt: Date;
    request: ImportRequest;
}
export declare class ImportRequestCommunication {
    id: number;
    requestId: number;
    senderId: number;
    senderType: string;
    message: string;
    messageType: string;
    isInternal: boolean;
    createdAt: Date;
    request: ImportRequest;
}
