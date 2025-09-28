"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImportRequestsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const import_requests_controller_1 = require("./import-requests.controller");
const import_requests_service_1 = require("./import-requests.service");
const import_request_entity_1 = require("./entities/import-request.entity");
let ImportRequestsModule = class ImportRequestsModule {
};
exports.ImportRequestsModule = ImportRequestsModule;
exports.ImportRequestsModule = ImportRequestsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                import_request_entity_1.ImportRequest,
                import_request_entity_1.ImportRequestDocument,
                import_request_entity_1.ImportRequestStatusHistory,
                import_request_entity_1.ImportRequestCommunication,
            ]),
        ],
        controllers: [import_requests_controller_1.ImportRequestsController],
        providers: [import_requests_service_1.ImportRequestsService],
        exports: [import_requests_service_1.ImportRequestsService],
    })
], ImportRequestsModule);
//# sourceMappingURL=import-requests.module.js.map