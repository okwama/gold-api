"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CarsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const cars_controller_1 = require("./cars.controller");
const cars_service_1 = require("./cars.service");
const product_entity_1 = require("../products/entities/product.entity");
const brand_entity_1 = require("../brands/entities/brand.entity");
const model_entity_1 = require("../models/entities/model.entity");
const category_entity_1 = require("../categories/entities/category.entity");
const car_image_entity_1 = require("../car-images/entities/car-image.entity");
const cache_module_1 = require("../cache/cache.module");
const circuit_breaker_service_1 = require("../common/services/circuit-breaker.service");
const retry_service_1 = require("../common/services/retry.service");
const favorites_module_1 = require("../favorites/favorites.module");
const cloudinary_module_1 = require("../cloudinary/cloudinary.module");
let CarsModule = class CarsModule {
};
exports.CarsModule = CarsModule;
exports.CarsModule = CarsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                product_entity_1.Product,
                brand_entity_1.Brand,
                model_entity_1.Model,
                category_entity_1.Category,
                car_image_entity_1.CarImage,
            ]),
            cache_module_1.CacheModule,
            favorites_module_1.FavoritesModule,
            cloudinary_module_1.CloudinaryModule,
        ],
        controllers: [cars_controller_1.CarsController],
        providers: [cars_service_1.CarsService, circuit_breaker_service_1.CircuitBreakerService, retry_service_1.RetryService],
        exports: [cars_service_1.CarsService],
    })
], CarsModule);
//# sourceMappingURL=cars.module.js.map