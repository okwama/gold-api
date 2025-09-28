import { RequestType, Priority, VehicleCondition, Transmission, FuelType, DriveType, DeliveryTime } from '../entities/import-request.entity';
export declare class CreateImportRequestDto {
    requestType: RequestType;
    priority?: Priority;
    vehicleMake: string;
    vehicleModel: string;
    vehicleYear: number;
    vehicleVariant?: string;
    vehicleColor?: string;
    vehicleInteriorColor?: string;
    vehicleCondition?: VehicleCondition;
    vehicleMileage?: number;
    vehicleTransmission?: Transmission;
    vehicleFuelType?: FuelType;
    vehicleEngineSize?: string;
    vehicleDriveType?: DriveType;
    vehicleBodyType?: string;
    vehicleDoors?: number;
    vehicleSeats?: number;
    sourceCountry?: string;
    destinationCountry?: string;
    estimatedPrice?: number;
    currency?: string;
    budgetRangeMin?: number;
    budgetRangeMax?: number;
    preferredDeliveryTime?: DeliveryTime;
    specialRequirements?: string;
    vinNumber?: string;
    registrationNumber?: string;
    currentLocation?: string;
    sellerContact?: string;
    sellerWebsite?: string;
    requestNotes?: string;
}
export declare class UpdateImportRequestDto {
    priority?: Priority;
    vehicleMake?: string;
    vehicleModel?: string;
    vehicleYear?: number;
    vehicleVariant?: string;
    vehicleColor?: string;
    vehicleInteriorColor?: string;
    vehicleCondition?: VehicleCondition;
    vehicleMileage?: number;
    vehicleTransmission?: Transmission;
    vehicleFuelType?: FuelType;
    vehicleEngineSize?: string;
    vehicleDriveType?: DriveType;
    vehicleBodyType?: string;
    vehicleDoors?: number;
    vehicleSeats?: number;
    sourceCountry?: string;
    destinationCountry?: string;
    estimatedPrice?: number;
    currency?: string;
    budgetRangeMin?: number;
    budgetRangeMax?: number;
    preferredDeliveryTime?: DeliveryTime;
    specialRequirements?: string;
    vinNumber?: string;
    registrationNumber?: string;
    currentLocation?: string;
    sellerContact?: string;
    sellerWebsite?: string;
    requestNotes?: string;
}
export declare class QuoteRequestDto {
    quotedPrice: number;
    currency?: string;
    adminNotes?: string;
    changeReason?: string;
}
export declare class StatusUpdateDto {
    status: string;
    changeReason?: string;
    notes?: string;
}
export declare class CreateCommunicationDto {
    message: string;
    messageType?: string;
    isInternal?: boolean;
}
export declare class ImportRequestFiltersDto {
    requestType?: RequestType;
    status?: string;
    priority?: Priority;
    vehicleMake?: string;
    vehicleModel?: string;
    vehicleYear?: number;
    sourceCountry?: string;
    page?: number;
    limit?: number;
    search?: string;
}
