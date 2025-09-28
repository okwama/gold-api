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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var CarsController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CarsController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const cars_service_1 = require("./cars.service");
const car_dto_1 = require("./dto/car.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const public_decorator_1 = require("../auth/decorators/public.decorator");
const timeout_decorator_1 = require("../common/decorators/timeout.decorator");
const timeout_interceptor_1 = require("../common/interceptors/timeout.interceptor");
const cloudinary_service_1 = require("../cloudinary/cloudinary.service");
let CarsController = CarsController_1 = class CarsController {
    carsService;
    cloudinaryService;
    logger = new common_1.Logger(CarsController_1.name);
    constructor(carsService, cloudinaryService) {
        this.carsService = carsService;
        this.cloudinaryService = cloudinaryService;
    }
    async getAllCars(page = 1, limit = 20, category, brand, model, minPrice, maxPrice, year, search, stockType, importStatus, carCondition, color, interiorColor, minMileage, maxMileage, minRating, sortBy, sortOrder) {
        this.logger.log('Fetching cars with filters:', {
            page,
            limit,
            category,
            brand,
            model,
            minPrice,
            maxPrice,
            year,
            search,
            stockType,
            importStatus,
            carCondition,
            color,
            interiorColor,
            minMileage,
            maxMileage,
            minRating,
            sortBy,
            sortOrder,
        });
        return await this.carsService.getAllCars({
            page,
            limit,
            category,
            brand,
            model,
            minPrice,
            maxPrice,
            year,
            search,
            stockType,
            importStatus,
            carCondition,
            color,
            interiorColor,
            minMileage,
            maxMileage,
            minRating,
            sortBy,
            sortOrder,
        });
    }
    async getFeaturedCars(limit = 6) {
        this.logger.log('Fetching featured cars');
        return await this.carsService.getFeaturedCars(limit);
    }
    async getCategories() {
        this.logger.log('Fetching categories');
        return await this.carsService.getCategories();
    }
    async getBrands(categoryId) {
        this.logger.log('Fetching brands', { categoryId });
        return await this.carsService.getBrands(categoryId);
    }
    async getModels(brandId) {
        this.logger.log('Fetching models', { brandId });
        return await this.carsService.getModels(brandId);
    }
    async getCarById(id, req) {
        this.logger.log('Fetching car by ID:', id);
        const car = await this.carsService.getCarById(id);
        if (req?.user?.id) {
            const isFavorite = await this.carsService.isFavorite(req.user.id, id);
            return { ...car, isFavorite };
        }
        return { ...car, isFavorite: false };
    }
    async getCarImages(id) {
        this.logger.log('Fetching car images for ID:', id);
        return await this.carsService.getCarImages(id);
    }
    async toggleFavorite(id, req) {
        this.logger.log('Toggling favorite for car:', id, 'user:', req.user.id);
        return await this.carsService.toggleFavorite(id, req.user.id);
    }
    async getFilterOptions() {
        this.logger.log('Fetching filter options');
        return await this.carsService.getFilterOptions();
    }
    async getPriceRange() {
        this.logger.log('Fetching price range');
        return await this.carsService.getPriceRange();
    }
    async getMileageRange() {
        this.logger.log('Fetching mileage range');
        return await this.carsService.getMileageRange();
    }
    async getHealthStatus() {
        return {
            status: 'healthy',
            timestamp: new Date().toISOString(),
            circuitBreakers: this.carsService.getCircuitBreakerStats(),
            cache: this.carsService.getCacheStats(),
        };
    }
    async createCar(createCarDto) {
        this.logger.log('Creating new car:', createCarDto.name, createCarDto.model);
        this.logger.debug('Full car data received:', JSON.stringify(createCarDto, null, 2));
        try {
            return await this.carsService.createCar(createCarDto);
        }
        catch (error) {
            this.logger.error('Error creating car:', error);
            throw error;
        }
    }
    async uploadCarImages(carId, imagesData) {
        this.logger.log('Uploading images for car:', carId, 'count:', imagesData.images.length);
        return await this.carsService.uploadCarImages(carId, imagesData.images);
    }
    async uploadImagesToCloudinary(files, metadata) {
        this.logger.log('🚀 Uploading files to Cloudinary:', files.length);
        this.logger.log('📋 Metadata:', JSON.stringify(metadata, null, 2));
        if (!files || files.length === 0) {
            throw new Error('No files provided');
        }
        try {
            const imageTypes = JSON.parse(metadata.imageTypes) || [];
            const altTexts = metadata.altTexts ? JSON.parse(metadata.altTexts) : [];
            this.logger.log('📝 Image types:', imageTypes);
            this.logger.log('📝 Alt texts:', altTexts);
            this.logger.log('☁️ Starting Cloudinary upload...');
            const cloudinaryResults = await this.cloudinaryService.uploadCarImages(files, metadata.carId || 0, imageTypes);
            this.logger.log('✅ Cloudinary upload completed:', cloudinaryResults.length, 'images');
            this.logger.log('🔗 Sample result:', JSON.stringify(cloudinaryResults[0], null, 2));
            const imageData = cloudinaryResults.map((result, index) => ({
                url: result.secure_url,
                type: result.type,
                order: result.order,
                altText: altTexts[index] || `Car ${result.type} image`,
                isPrimary: index === 0,
                cloudinaryPublicId: result.public_id,
                width: result.width,
                height: result.height,
                format: result.format,
                bytes: result.bytes,
            }));
            this.logger.log('💾 Prepared image data for database:', imageData.length, 'images');
            this.logger.log('🔗 Sample image data:', JSON.stringify(imageData[0], null, 2));
            if (metadata.carId) {
                this.logger.log('💾 Saving to database for car ID:', metadata.carId);
                await this.carsService.uploadCarImages(metadata.carId, imageData);
                this.logger.log('✅ Database save completed');
            }
            return {
                message: `Successfully uploaded ${files.length} images`,
                images: imageData,
                cloudinaryResults: cloudinaryResults.map(r => ({
                    url: r.secure_url,
                    publicId: r.public_id,
                    type: r.type,
                    order: r.order,
                }))
            };
        }
        catch (error) {
            this.logger.error('❌ Error uploading images:', error);
            this.logger.error('❌ Error stack:', error.stack);
            throw error;
        }
    }
    async updateCar(id, updateCarDto) {
        this.logger.log('Updating car:', id);
        return await this.carsService.updateCar(id, updateCarDto);
    }
    async deleteCar(id) {
        this.logger.log('Deleting car:', id);
        return await this.carsService.deleteCar(id);
    }
    async deleteCarImage(carId, imageId) {
        this.logger.log('Deleting image:', imageId, 'from car:', carId);
        return await this.carsService.deleteCarImage(carId, imageId);
    }
    async updateCarImage(carId, imageId, updateData) {
        this.logger.log('Updating car image:', carId, imageId, updateData);
        return await this.carsService.updateCarImage(carId, imageId, updateData);
    }
    async bulkUpdateCarImages(carId, updateData) {
        this.logger.log('Bulk updating car images for car:', carId, 'updating', updateData.length, 'images');
        return await this.carsService.bulkUpdateCarImages(carId, updateData);
    }
    async getModelsByBrand(brandId) {
        this.logger.log('Fetching models for brand:', brandId);
        return await this.carsService.getModelsByBrand(brandId);
    }
    async getVariantsByModel(modelId) {
        this.logger.log('Fetching variants for model:', modelId);
        return await this.carsService.getVariantsByModel(modelId);
    }
    async debugCarData(data) {
        this.logger.log('🔍 Debug - Raw data received:', JSON.stringify(data, null, 2));
        this.logger.log('🔍 Debug - Data types:', {
            name: typeof data.name,
            price: typeof data.price,
            categoryId: typeof data.categoryId,
            brandId: typeof data.brandId,
            modelId: typeof data.modelId,
            year: typeof data.year,
            tags: Array.isArray(data.tags) ? 'array' : typeof data.tags
        });
        return { received: true, data };
    }
    async createBrand(brandData) {
        this.logger.log('Creating new brand:', brandData.name);
        return await this.carsService.createBrand(brandData);
    }
    async createModel(modelData) {
        this.logger.log('Creating new model:', modelData.name, 'for brand:', modelData.brandId);
        return await this.carsService.createModel(modelData);
    }
};
exports.CarsController = CarsController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)(),
    (0, timeout_decorator_1.Timeout)(45000),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('category')),
    __param(3, (0, common_1.Query)('brand')),
    __param(4, (0, common_1.Query)('model')),
    __param(5, (0, common_1.Query)('minPrice')),
    __param(6, (0, common_1.Query)('maxPrice')),
    __param(7, (0, common_1.Query)('year')),
    __param(8, (0, common_1.Query)('search')),
    __param(9, (0, common_1.Query)('stockType')),
    __param(10, (0, common_1.Query)('importStatus')),
    __param(11, (0, common_1.Query)('carCondition')),
    __param(12, (0, common_1.Query)('color')),
    __param(13, (0, common_1.Query)('interiorColor')),
    __param(14, (0, common_1.Query)('minMileage')),
    __param(15, (0, common_1.Query)('maxMileage')),
    __param(16, (0, common_1.Query)('minRating')),
    __param(17, (0, common_1.Query)('sortBy')),
    __param(18, (0, common_1.Query)('sortOrder')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, String, String, String, Number, Number, Number, String, String, String, String, String, String, Number, Number, Number, String, String]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "getAllCars", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('featured'),
    (0, timeout_decorator_1.Timeout)(60000),
    __param(0, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "getFeaturedCars", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('categories'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "getCategories", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('brands'),
    __param(0, (0, common_1.Query)('categoryId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "getBrands", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('models'),
    __param(0, (0, common_1.Query)('brandId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "getModels", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)(':id'),
    (0, timeout_decorator_1.Timeout)(30000),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "getCarById", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)(':id/images'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "getCarImages", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Get)(':id/favorite'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "toggleFavorite", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('filters'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "getFilterOptions", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('filters/price-range'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "getPriceRange", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('filters/mileage-range'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "getMileageRange", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('health'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "getHealthStatus", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)(),
    (0, timeout_decorator_1.Timeout)(30000),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [car_dto_1.CreateCarDto]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "createCar", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)(':id/images'),
    (0, timeout_decorator_1.Timeout)(60000),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "uploadCarImages", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('upload-images'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)('images', 20)),
    (0, timeout_decorator_1.Timeout)(120000),
    __param(0, (0, common_1.UploadedFiles)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, Object]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "uploadImagesToCloudinary", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Put)(':id'),
    (0, timeout_decorator_1.Timeout)(30000),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, car_dto_1.UpdateCarDto]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "updateCar", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Delete)(':id'),
    (0, timeout_decorator_1.Timeout)(15000),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "deleteCar", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Delete)(':id/images/:imageId'),
    (0, timeout_decorator_1.Timeout)(15000),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('imageId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "deleteCarImage", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Put)(':id/images/:imageId'),
    (0, timeout_decorator_1.Timeout)(15000),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('imageId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, Object]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "updateCarImage", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Put)(':id/images/bulk-update'),
    (0, timeout_decorator_1.Timeout)(30000),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Array]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "bulkUpdateCarImages", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('brands/:brandId/models'),
    (0, timeout_decorator_1.Timeout)(10000),
    __param(0, (0, common_1.Param)('brandId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "getModelsByBrand", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('models/:modelId/variants'),
    (0, timeout_decorator_1.Timeout)(10000),
    __param(0, (0, common_1.Param)('modelId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "getVariantsByModel", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('debug'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "debugCarData", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('brands'),
    (0, timeout_decorator_1.Timeout)(15000),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "createBrand", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('models'),
    (0, timeout_decorator_1.Timeout)(15000),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CarsController.prototype, "createModel", null);
exports.CarsController = CarsController = CarsController_1 = __decorate([
    (0, common_1.Controller)('cars'),
    (0, common_1.UseInterceptors)(timeout_interceptor_1.TimeoutInterceptor),
    __metadata("design:paramtypes", [cars_service_1.CarsService,
        cloudinary_service_1.CloudinaryService])
], CarsController);
//# sourceMappingURL=cars.controller.js.map