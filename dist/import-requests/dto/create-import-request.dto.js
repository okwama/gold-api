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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImportRequestFiltersDto = exports.CreateCommunicationDto = exports.StatusUpdateDto = exports.QuoteRequestDto = exports.UpdateImportRequestDto = exports.CreateImportRequestDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const import_request_entity_1 = require("../entities/import-request.entity");
class CreateImportRequestDto {
    requestType;
    priority;
    vehicleMake;
    vehicleModel;
    vehicleYear;
    vehicleVariant;
    vehicleColor;
    vehicleInteriorColor;
    vehicleCondition;
    vehicleMileage;
    vehicleTransmission;
    vehicleFuelType;
    vehicleEngineSize;
    vehicleDriveType;
    vehicleBodyType;
    vehicleDoors;
    vehicleSeats;
    sourceCountry;
    destinationCountry;
    estimatedPrice;
    currency;
    budgetRangeMin;
    budgetRangeMax;
    preferredDeliveryTime;
    specialRequirements;
    vinNumber;
    registrationNumber;
    currentLocation;
    sellerContact;
    sellerWebsite;
    requestNotes;
}
exports.CreateImportRequestDto = CreateImportRequestDto;
__decorate([
    (0, class_validator_1.IsEnum)(import_request_entity_1.RequestType),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "requestType", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(import_request_entity_1.Priority),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "priority", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "vehicleMake", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "vehicleModel", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1900),
    (0, class_validator_1.Max)(new Date().getFullYear() + 1),
    __metadata("design:type", Number)
], CreateImportRequestDto.prototype, "vehicleYear", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "vehicleVariant", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 50),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "vehicleColor", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 50),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "vehicleInteriorColor", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(import_request_entity_1.VehicleCondition),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "vehicleCondition", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateImportRequestDto.prototype, "vehicleMileage", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(import_request_entity_1.Transmission),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "vehicleTransmission", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(import_request_entity_1.FuelType),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "vehicleFuelType", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 20),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "vehicleEngineSize", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(import_request_entity_1.DriveType),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "vehicleDriveType", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 50),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "vehicleBodyType", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(2),
    (0, class_validator_1.Max)(6),
    __metadata("design:type", Number)
], CreateImportRequestDto.prototype, "vehicleDoors", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(2),
    (0, class_validator_1.Max)(9),
    __metadata("design:type", Number)
], CreateImportRequestDto.prototype, "vehicleSeats", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "sourceCountry", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "destinationCountry", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateImportRequestDto.prototype, "estimatedPrice", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(3, 3),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "currency", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateImportRequestDto.prototype, "budgetRangeMin", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateImportRequestDto.prototype, "budgetRangeMax", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(import_request_entity_1.DeliveryTime),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "preferredDeliveryTime", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "specialRequirements", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(17, 17),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "vinNumber", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 50),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "registrationNumber", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 255),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "currentLocation", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 255),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "sellerContact", void 0);
__decorate([
    (0, class_validator_1.IsUrl)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "sellerWebsite", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateImportRequestDto.prototype, "requestNotes", void 0);
class UpdateImportRequestDto {
    priority;
    vehicleMake;
    vehicleModel;
    vehicleYear;
    vehicleVariant;
    vehicleColor;
    vehicleInteriorColor;
    vehicleCondition;
    vehicleMileage;
    vehicleTransmission;
    vehicleFuelType;
    vehicleEngineSize;
    vehicleDriveType;
    vehicleBodyType;
    vehicleDoors;
    vehicleSeats;
    sourceCountry;
    destinationCountry;
    estimatedPrice;
    currency;
    budgetRangeMin;
    budgetRangeMax;
    preferredDeliveryTime;
    specialRequirements;
    vinNumber;
    registrationNumber;
    currentLocation;
    sellerContact;
    sellerWebsite;
    requestNotes;
}
exports.UpdateImportRequestDto = UpdateImportRequestDto;
__decorate([
    (0, class_validator_1.IsEnum)(import_request_entity_1.Priority),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "priority", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "vehicleMake", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "vehicleModel", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(1900),
    (0, class_validator_1.Max)(new Date().getFullYear() + 1),
    __metadata("design:type", Number)
], UpdateImportRequestDto.prototype, "vehicleYear", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "vehicleVariant", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 50),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "vehicleColor", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 50),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "vehicleInteriorColor", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(import_request_entity_1.VehicleCondition),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "vehicleCondition", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateImportRequestDto.prototype, "vehicleMileage", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(import_request_entity_1.Transmission),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "vehicleTransmission", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(import_request_entity_1.FuelType),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "vehicleFuelType", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 20),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "vehicleEngineSize", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(import_request_entity_1.DriveType),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "vehicleDriveType", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 50),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "vehicleBodyType", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(2),
    (0, class_validator_1.Max)(6),
    __metadata("design:type", Number)
], UpdateImportRequestDto.prototype, "vehicleDoors", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(2),
    (0, class_validator_1.Max)(9),
    __metadata("design:type", Number)
], UpdateImportRequestDto.prototype, "vehicleSeats", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "sourceCountry", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "destinationCountry", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateImportRequestDto.prototype, "estimatedPrice", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(3, 3),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "currency", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateImportRequestDto.prototype, "budgetRangeMin", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateImportRequestDto.prototype, "budgetRangeMax", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(import_request_entity_1.DeliveryTime),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "preferredDeliveryTime", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "specialRequirements", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(17, 17),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "vinNumber", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 50),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "registrationNumber", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 255),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "currentLocation", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 255),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "sellerContact", void 0);
__decorate([
    (0, class_validator_1.IsUrl)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "sellerWebsite", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateImportRequestDto.prototype, "requestNotes", void 0);
class QuoteRequestDto {
    quotedPrice;
    currency;
    adminNotes;
    changeReason;
}
exports.QuoteRequestDto = QuoteRequestDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], QuoteRequestDto.prototype, "quotedPrice", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(3, 3),
    __metadata("design:type", String)
], QuoteRequestDto.prototype, "currency", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuoteRequestDto.prototype, "adminNotes", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuoteRequestDto.prototype, "changeReason", void 0);
class StatusUpdateDto {
    status;
    changeReason;
    notes;
}
exports.StatusUpdateDto = StatusUpdateDto;
__decorate([
    (0, class_validator_1.IsEnum)(['pending', 'in_progress', 'quoted', 'approved', 'rejected', 'cancelled']),
    __metadata("design:type", String)
], StatusUpdateDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], StatusUpdateDto.prototype, "changeReason", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], StatusUpdateDto.prototype, "notes", void 0);
class CreateCommunicationDto {
    message;
    messageType;
    isInternal;
}
exports.CreateCommunicationDto = CreateCommunicationDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCommunicationDto.prototype, "message", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(['text', 'quote', 'status_update', 'document', 'system']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateCommunicationDto.prototype, "messageType", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateCommunicationDto.prototype, "isInternal", void 0);
class ImportRequestFiltersDto {
    requestType;
    status;
    priority;
    vehicleMake;
    vehicleModel;
    vehicleYear;
    sourceCountry;
    page;
    limit;
    search;
}
exports.ImportRequestFiltersDto = ImportRequestFiltersDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(import_request_entity_1.RequestType),
    __metadata("design:type", String)
], ImportRequestFiltersDto.prototype, "requestType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['pending', 'in_progress', 'quoted', 'approved', 'rejected', 'cancelled']),
    __metadata("design:type", String)
], ImportRequestFiltersDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(import_request_entity_1.Priority),
    __metadata("design:type", String)
], ImportRequestFiltersDto.prototype, "priority", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ImportRequestFiltersDto.prototype, "vehicleMake", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ImportRequestFiltersDto.prototype, "vehicleModel", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], ImportRequestFiltersDto.prototype, "vehicleYear", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ImportRequestFiltersDto.prototype, "sourceCountry", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], ImportRequestFiltersDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], ImportRequestFiltersDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ImportRequestFiltersDto.prototype, "search", void 0);
//# sourceMappingURL=create-import-request.dto.js.map