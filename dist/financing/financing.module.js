"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinancingModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const financing_controller_1 = require("./financing.controller");
const financing_service_1 = require("./financing.service");
const document_service_1 = require("./document.service");
const email_module_1 = require("../email/email.module");
const financing_application_entity_1 = require("./entities/financing-application.entity");
const financing_document_entity_1 = require("./entities/financing-document.entity");
let FinancingModule = class FinancingModule {
};
exports.FinancingModule = FinancingModule;
exports.FinancingModule = FinancingModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([financing_application_entity_1.FinancingApplication, financing_document_entity_1.FinancingDocument]),
            email_module_1.EmailModule,
        ],
        controllers: [financing_controller_1.FinancingController],
        providers: [financing_service_1.FinancingService, document_service_1.DocumentService],
        exports: [financing_service_1.FinancingService, document_service_1.DocumentService],
    })
], FinancingModule);
//# sourceMappingURL=financing.module.js.map