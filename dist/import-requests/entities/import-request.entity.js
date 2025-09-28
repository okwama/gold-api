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
exports.ImportRequestCommunication = exports.ImportRequestStatusHistory = exports.ImportRequestDocument = exports.ImportRequest = exports.DeliveryTime = exports.DriveType = exports.FuelType = exports.Transmission = exports.VehicleCondition = exports.Priority = exports.RequestStatus = exports.RequestType = void 0;
const typeorm_1 = require("typeorm");
const user_entity_1 = require("../../auth/entities/user.entity");
var RequestType;
(function (RequestType) {
    RequestType["IMPORT_REQUEST"] = "import_request";
    RequestType["QUOTE_REQUEST"] = "quote_request";
})(RequestType || (exports.RequestType = RequestType = {}));
var RequestStatus;
(function (RequestStatus) {
    RequestStatus["PENDING"] = "pending";
    RequestStatus["IN_PROGRESS"] = "in_progress";
    RequestStatus["QUOTED"] = "quoted";
    RequestStatus["APPROVED"] = "approved";
    RequestStatus["REJECTED"] = "rejected";
    RequestStatus["CANCELLED"] = "cancelled";
})(RequestStatus || (exports.RequestStatus = RequestStatus = {}));
var Priority;
(function (Priority) {
    Priority["LOW"] = "low";
    Priority["MEDIUM"] = "medium";
    Priority["HIGH"] = "high";
    Priority["URGENT"] = "urgent";
})(Priority || (exports.Priority = Priority = {}));
var VehicleCondition;
(function (VehicleCondition) {
    VehicleCondition["NEW"] = "new";
    VehicleCondition["USED"] = "used";
    VehicleCondition["CERTIFIED"] = "certified";
})(VehicleCondition || (exports.VehicleCondition = VehicleCondition = {}));
var Transmission;
(function (Transmission) {
    Transmission["MANUAL"] = "manual";
    Transmission["AUTOMATIC"] = "automatic";
    Transmission["CVT"] = "cvt";
    Transmission["SEMI_AUTOMATIC"] = "semi_automatic";
})(Transmission || (exports.Transmission = Transmission = {}));
var FuelType;
(function (FuelType) {
    FuelType["PETROL"] = "petrol";
    FuelType["DIESEL"] = "diesel";
    FuelType["HYBRID"] = "hybrid";
    FuelType["ELECTRIC"] = "electric";
    FuelType["LPG"] = "lpg";
    FuelType["CNG"] = "cng";
})(FuelType || (exports.FuelType = FuelType = {}));
var DriveType;
(function (DriveType) {
    DriveType["FWD"] = "fwd";
    DriveType["RWD"] = "rwd";
    DriveType["AWD"] = "awd";
    DriveType["FOUR_WD"] = "4wd";
})(DriveType || (exports.DriveType = DriveType = {}));
var DeliveryTime;
(function (DeliveryTime) {
    DeliveryTime["ASAP"] = "asap";
    DeliveryTime["ONE_MONTH"] = "1_month";
    DeliveryTime["TWO_MONTHS"] = "2_months";
    DeliveryTime["THREE_MONTHS"] = "3_months";
    DeliveryTime["FLEXIBLE"] = "flexible";
})(DeliveryTime || (exports.DeliveryTime = DeliveryTime = {}));
let ImportRequest = class ImportRequest {
    id;
    userId;
    requestType;
    status;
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
    quotedPrice;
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
    adminNotes;
    quotedBy;
    quotedAt;
    approvedBy;
    approvedAt;
    createdAt;
    updatedAt;
    user;
    documents;
    statusHistory;
    communications;
};
exports.ImportRequest = ImportRequest;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], ImportRequest.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", Number)
], ImportRequest.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: RequestType,
        default: RequestType.IMPORT_REQUEST,
        name: 'request_type',
    }),
    __metadata("design:type", String)
], ImportRequest.prototype, "requestType", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: RequestStatus,
        default: RequestStatus.PENDING,
    }),
    __metadata("design:type", String)
], ImportRequest.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: Priority,
        default: Priority.MEDIUM,
    }),
    __metadata("design:type", String)
], ImportRequest.prototype, "priority", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'vehicle_make', length: 100 }),
    __metadata("design:type", String)
], ImportRequest.prototype, "vehicleMake", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'vehicle_model', length: 100 }),
    __metadata("design:type", String)
], ImportRequest.prototype, "vehicleModel", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'vehicle_year', type: 'int' }),
    __metadata("design:type", Number)
], ImportRequest.prototype, "vehicleYear", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'vehicle_variant', length: 100, nullable: true }),
    __metadata("design:type", String)
], ImportRequest.prototype, "vehicleVariant", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'vehicle_color', length: 50, nullable: true }),
    __metadata("design:type", String)
], ImportRequest.prototype, "vehicleColor", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'vehicle_interior_color', length: 50, nullable: true }),
    __metadata("design:type", String)
], ImportRequest.prototype, "vehicleInteriorColor", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: VehicleCondition,
        default: VehicleCondition.NEW,
        name: 'vehicle_condition',
    }),
    __metadata("design:type", String)
], ImportRequest.prototype, "vehicleCondition", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'vehicle_mileage', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], ImportRequest.prototype, "vehicleMileage", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: Transmission,
        nullable: true,
        name: 'vehicle_transmission',
    }),
    __metadata("design:type", String)
], ImportRequest.prototype, "vehicleTransmission", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: FuelType,
        nullable: true,
        name: 'vehicle_fuel_type',
    }),
    __metadata("design:type", String)
], ImportRequest.prototype, "vehicleFuelType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'vehicle_engine_size', length: 20, nullable: true }),
    __metadata("design:type", String)
], ImportRequest.prototype, "vehicleEngineSize", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: DriveType,
        nullable: true,
        name: 'vehicle_drive_type',
    }),
    __metadata("design:type", String)
], ImportRequest.prototype, "vehicleDriveType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'vehicle_body_type', length: 50, nullable: true }),
    __metadata("design:type", String)
], ImportRequest.prototype, "vehicleBodyType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'vehicle_doors', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], ImportRequest.prototype, "vehicleDoors", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'vehicle_seats', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], ImportRequest.prototype, "vehicleSeats", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'source_country', length: 100, nullable: true }),
    __metadata("design:type", String)
], ImportRequest.prototype, "sourceCountry", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'destination_country', length: 100, default: 'Kenya' }),
    __metadata("design:type", String)
], ImportRequest.prototype, "destinationCountry", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'estimated_price', type: 'decimal', precision: 12, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], ImportRequest.prototype, "estimatedPrice", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'quoted_price', type: 'decimal', precision: 12, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], ImportRequest.prototype, "quotedPrice", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 3, default: 'KES' }),
    __metadata("design:type", String)
], ImportRequest.prototype, "currency", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'budget_range_min', type: 'decimal', precision: 12, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], ImportRequest.prototype, "budgetRangeMin", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'budget_range_max', type: 'decimal', precision: 12, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], ImportRequest.prototype, "budgetRangeMax", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: DeliveryTime,
        default: DeliveryTime.FLEXIBLE,
        name: 'preferred_delivery_time',
    }),
    __metadata("design:type", String)
], ImportRequest.prototype, "preferredDeliveryTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'special_requirements', type: 'text', nullable: true }),
    __metadata("design:type", String)
], ImportRequest.prototype, "specialRequirements", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'vin_number', length: 17, nullable: true }),
    __metadata("design:type", String)
], ImportRequest.prototype, "vinNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'registration_number', length: 50, nullable: true }),
    __metadata("design:type", String)
], ImportRequest.prototype, "registrationNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'current_location', length: 255, nullable: true }),
    __metadata("design:type", String)
], ImportRequest.prototype, "currentLocation", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'seller_contact', length: 255, nullable: true }),
    __metadata("design:type", String)
], ImportRequest.prototype, "sellerContact", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'seller_website', length: 255, nullable: true }),
    __metadata("design:type", String)
], ImportRequest.prototype, "sellerWebsite", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'request_notes', type: 'text', nullable: true }),
    __metadata("design:type", String)
], ImportRequest.prototype, "requestNotes", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'admin_notes', type: 'text', nullable: true }),
    __metadata("design:type", String)
], ImportRequest.prototype, "adminNotes", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'quoted_by', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], ImportRequest.prototype, "quotedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'quoted_at', type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], ImportRequest.prototype, "quotedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'approved_by', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], ImportRequest.prototype, "approvedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'approved_at', type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], ImportRequest.prototype, "approvedAt", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], ImportRequest.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], ImportRequest.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { eager: true }),
    (0, typeorm_1.JoinColumn)({ name: 'user_id' }),
    __metadata("design:type", user_entity_1.User)
], ImportRequest.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => ImportRequestDocument, (document) => document.request, { cascade: true }),
    __metadata("design:type", Array)
], ImportRequest.prototype, "documents", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => ImportRequestStatusHistory, (history) => history.request, { cascade: true }),
    __metadata("design:type", Array)
], ImportRequest.prototype, "statusHistory", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => ImportRequestCommunication, (communication) => communication.request, { cascade: true }),
    __metadata("design:type", Array)
], ImportRequest.prototype, "communications", void 0);
exports.ImportRequest = ImportRequest = __decorate([
    (0, typeorm_1.Entity)('import_requests')
], ImportRequest);
let ImportRequestDocument = class ImportRequestDocument {
    id;
    requestId;
    documentType;
    fileName;
    filePath;
    fileSize;
    mimeType;
    description;
    uploadedAt;
    request;
};
exports.ImportRequestDocument = ImportRequestDocument;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], ImportRequestDocument.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'request_id' }),
    __metadata("design:type", Number)
], ImportRequestDocument.prototype, "requestId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ['vehicle_photo', 'vehicle_video', 'inspection_report', 'registration_document', 'insurance_document', 'other'],
        name: 'document_type',
    }),
    __metadata("design:type", String)
], ImportRequestDocument.prototype, "documentType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'file_name', length: 255 }),
    __metadata("design:type", String)
], ImportRequestDocument.prototype, "fileName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'file_path', length: 500 }),
    __metadata("design:type", String)
], ImportRequestDocument.prototype, "filePath", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'file_size', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], ImportRequestDocument.prototype, "fileSize", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'mime_type', length: 100, nullable: true }),
    __metadata("design:type", String)
], ImportRequestDocument.prototype, "mimeType", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 255, nullable: true }),
    __metadata("design:type", String)
], ImportRequestDocument.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'uploaded_at' }),
    __metadata("design:type", Date)
], ImportRequestDocument.prototype, "uploadedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => ImportRequest, (request) => request.documents),
    (0, typeorm_1.JoinColumn)({ name: 'request_id' }),
    __metadata("design:type", ImportRequest)
], ImportRequestDocument.prototype, "request", void 0);
exports.ImportRequestDocument = ImportRequestDocument = __decorate([
    (0, typeorm_1.Entity)('import_request_documents')
], ImportRequestDocument);
let ImportRequestStatusHistory = class ImportRequestStatusHistory {
    id;
    requestId;
    oldStatus;
    newStatus;
    changedBy;
    changeReason;
    notes;
    createdAt;
    request;
};
exports.ImportRequestStatusHistory = ImportRequestStatusHistory;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], ImportRequestStatusHistory.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'request_id' }),
    __metadata("design:type", Number)
], ImportRequestStatusHistory.prototype, "requestId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: RequestStatus,
        nullable: true,
        name: 'old_status',
    }),
    __metadata("design:type", String)
], ImportRequestStatusHistory.prototype, "oldStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: RequestStatus,
        name: 'new_status',
    }),
    __metadata("design:type", String)
], ImportRequestStatusHistory.prototype, "newStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'changed_by', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], ImportRequestStatusHistory.prototype, "changedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'change_reason', length: 255, nullable: true }),
    __metadata("design:type", String)
], ImportRequestStatusHistory.prototype, "changeReason", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], ImportRequestStatusHistory.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], ImportRequestStatusHistory.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => ImportRequest, (request) => request.statusHistory),
    (0, typeorm_1.JoinColumn)({ name: 'request_id' }),
    __metadata("design:type", ImportRequest)
], ImportRequestStatusHistory.prototype, "request", void 0);
exports.ImportRequestStatusHistory = ImportRequestStatusHistory = __decorate([
    (0, typeorm_1.Entity)('import_request_status_history')
], ImportRequestStatusHistory);
let ImportRequestCommunication = class ImportRequestCommunication {
    id;
    requestId;
    senderId;
    senderType;
    message;
    messageType;
    isInternal;
    createdAt;
    request;
};
exports.ImportRequestCommunication = ImportRequestCommunication;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], ImportRequestCommunication.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'request_id' }),
    __metadata("design:type", Number)
], ImportRequestCommunication.prototype, "requestId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'sender_id' }),
    __metadata("design:type", Number)
], ImportRequestCommunication.prototype, "senderId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ['user', 'admin'],
        name: 'sender_type',
    }),
    __metadata("design:type", String)
], ImportRequestCommunication.prototype, "senderType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], ImportRequestCommunication.prototype, "message", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ['text', 'quote', 'status_update', 'document', 'system'],
        default: 'text',
        name: 'message_type',
    }),
    __metadata("design:type", String)
], ImportRequestCommunication.prototype, "messageType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'is_internal', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ImportRequestCommunication.prototype, "isInternal", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], ImportRequestCommunication.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => ImportRequest, (request) => request.communications),
    (0, typeorm_1.JoinColumn)({ name: 'request_id' }),
    __metadata("design:type", ImportRequest)
], ImportRequestCommunication.prototype, "request", void 0);
exports.ImportRequestCommunication = ImportRequestCommunication = __decorate([
    (0, typeorm_1.Entity)('import_request_communications')
], ImportRequestCommunication);
//# sourceMappingURL=import-request.entity.js.map