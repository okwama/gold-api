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
var CarsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CarsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const product_entity_1 = require("../products/entities/product.entity");
const brand_entity_1 = require("../brands/entities/brand.entity");
const model_entity_1 = require("../models/entities/model.entity");
const category_entity_1 = require("../categories/entities/category.entity");
const car_image_entity_1 = require("../car-images/entities/car-image.entity");
const cache_service_1 = require("../cache/cache.service");
const circuit_breaker_service_1 = require("../common/services/circuit-breaker.service");
const retry_service_1 = require("../common/services/retry.service");
const favorites_service_1 = require("../favorites/favorites.service");
let CarsService = CarsService_1 = class CarsService {
    productRepository;
    brandRepository;
    modelRepository;
    categoryRepository;
    carImageRepository;
    cacheService;
    circuitBreakerService;
    retryService;
    favoritesService;
    logger = new common_1.Logger(CarsService_1.name);
    constructor(productRepository, brandRepository, modelRepository, categoryRepository, carImageRepository, cacheService, circuitBreakerService, retryService, favoritesService) {
        this.productRepository = productRepository;
        this.brandRepository = brandRepository;
        this.modelRepository = modelRepository;
        this.categoryRepository = categoryRepository;
        this.carImageRepository = carImageRepository;
        this.cacheService = cacheService;
        this.circuitBreakerService = circuitBreakerService;
        this.retryService = retryService;
        this.favoritesService = favoritesService;
    }
    async getAllCars(filters) {
        const query = this.productRepository
            .createQueryBuilder('product')
            .leftJoinAndSelect('product.category', 'category')
            .leftJoinAndSelect('product.brandRelation', 'brandRelation')
            .leftJoinAndSelect('product.modelRelation', 'modelRelation')
            .leftJoinAndSelect('product.carImages', 'carImages')
            .where('product.isActive = 1');
        if (filters.category) {
            query.andWhere('category.name = :category', { category: filters.category });
        }
        if (filters.brand) {
            query.andWhere('brandRelation.name = :brand', { brand: filters.brand });
        }
        if (filters.model) {
            query.andWhere('modelRelation.name = :model', { model: filters.model });
        }
        if (filters.minPrice && filters.maxPrice) {
            query.andWhere('product.price BETWEEN :minPrice AND :maxPrice', {
                minPrice: filters.minPrice,
                maxPrice: filters.maxPrice,
            });
        }
        else if (filters.minPrice) {
            query.andWhere('product.price >= :minPrice', { minPrice: filters.minPrice });
        }
        else if (filters.maxPrice) {
            query.andWhere('product.price <= :maxPrice', { maxPrice: filters.maxPrice });
        }
        if (filters.year) {
            query.andWhere('product.year = :year', { year: filters.year });
        }
        if (filters.search) {
            query.andWhere('(product.name LIKE :search OR product.description LIKE :search OR brandRelation.name LIKE :search OR modelRelation.name LIKE :search)', { search: `%${filters.search}%` });
        }
        if (filters.stockType) {
            query.andWhere('product.stock_location = :stockType', { stockType: filters.stockType });
        }
        if (filters.importStatus) {
            query.andWhere('product.import_status = :importStatus', { importStatus: filters.importStatus });
        }
        if (filters.carCondition) {
            query.andWhere('product.car_condition = :carCondition', { carCondition: filters.carCondition });
        }
        if (filters.color) {
            query.andWhere('product.color = :color', { color: filters.color });
        }
        if (filters.interiorColor) {
            query.andWhere('product.interior_color = :interiorColor', { interiorColor: filters.interiorColor });
        }
        if (filters.minMileage && filters.maxMileage) {
            query.andWhere('product.mileage BETWEEN :minMileage AND :maxMileage', {
                minMileage: filters.minMileage,
                maxMileage: filters.maxMileage,
            });
        }
        else if (filters.minMileage) {
            query.andWhere('product.mileage >= :minMileage', { minMileage: filters.minMileage });
        }
        else if (filters.maxMileage) {
            query.andWhere('product.mileage <= :maxMileage', { maxMileage: filters.maxMileage });
        }
        if (filters.minRating) {
            query.andWhere('product.rating >= :minRating', { minRating: filters.minRating });
        }
        const skip = (filters.page - 1) * filters.limit;
        query.skip(skip).take(filters.limit);
        if (filters.sortBy && filters.sortOrder) {
            query.orderBy(`product.${filters.sortBy}`, filters.sortOrder.toUpperCase());
        }
        else {
            query.orderBy('product.isFeatured', 'DESC')
                .addOrderBy('product.createdAt', 'DESC');
        }
        const [products, total] = await query.getManyAndCount();
        const productsWithImages = products.map((product) => {
            return this.mapProductToCarWithCategorizedImages(product);
        });
        return {
            cars: productsWithImages,
            pagination: {
                page: filters.page,
                limit: filters.limit,
                total,
                totalPages: Math.ceil(total / filters.limit),
            },
        };
    }
    async getFeaturedCars(limit = 6) {
        const cacheKey = this.cacheService.getFeaturedCarsKey(limit);
        const cachedResult = this.cacheService.get(cacheKey);
        if (cachedResult) {
            this.logger.debug(`Returning cached featured cars for limit: ${limit}`);
            return cachedResult;
        }
        return await this.circuitBreakerService.execute('featured-cars', async () => {
            return await this.retryService.retryDatabaseOperation(async () => {
                this.logger.log('Fetching featured cars from database');
                const products = await this.productRepository
                    .createQueryBuilder('product')
                    .leftJoinAndSelect('product.category', 'category')
                    .leftJoinAndSelect('product.brandRelation', 'brandRelation')
                    .leftJoinAndSelect('product.modelRelation', 'modelRelation')
                    .leftJoinAndSelect('product.carImages', 'carImages')
                    .where('product.isActive = :isActive', { isActive: true })
                    .andWhere('product.isFeatured = :isFeatured', { isFeatured: true })
                    .orderBy('product.createdAt', 'DESC')
                    .take(limit)
                    .getMany();
                const productsWithImages = products.map((product) => {
                    return this.mapProductToCarWithCategorizedImages(product);
                });
                this.cacheService.set(cacheKey, productsWithImages, 10 * 60 * 1000);
                return productsWithImages;
            }, 'getFeaturedCars');
        }, () => {
            this.logger.warn('Using fallback data for featured cars');
            return this.getFallbackFeaturedCars(limit);
        }, {
            failureThreshold: 3,
            timeout: 60000,
            retryTimeout: 30000,
        });
    }
    getFallbackFeaturedCars(limit) {
        return [
            {
                id: 0,
                name: 'Featured Cars Temporarily Unavailable',
                description: 'We are currently experiencing technical difficulties. Please try again later.',
                price: 0,
                originalPrice: 0,
                year: new Date().getFullYear(),
                brand: 'Gold Standard Cars',
                model: 'Service',
                category: 'Service',
                images: ['/images/placeholder-car.jpg'],
                exteriorImages: ['/images/placeholder-car.jpg'],
                interiorImages: [],
                exterior360: undefined,
                interior360: undefined,
                engineImages: [],
                dashboardImages: [],
                otherImages: [],
                stockType: 'local',
                importStatus: 'available',
                carCondition: 'new',
                isFeatured: true,
                isActive: true,
                rating: 0,
                reviewCount: 0,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
                currency: 'KES',
            }
        ];
    }
    async getCarById(id) {
        const product = await this.productRepository
            .createQueryBuilder('product')
            .leftJoinAndSelect('product.category', 'category')
            .leftJoinAndSelect('product.brandRelation', 'brandRelation')
            .leftJoinAndSelect('product.modelRelation', 'modelRelation')
            .leftJoinAndSelect('product.carImages', 'carImages')
            .leftJoinAndSelect('product.variantRelation', 'variant')
            .where('product.id = :id', { id })
            .andWhere('product.isActive = :isActive', { isActive: true })
            .getOne();
        if (!product) {
            throw new common_1.NotFoundException(`Car with ID ${id} not found`);
        }
        return this.mapProductToCarWithCategorizedImages(product);
    }
    async getCategories() {
        const cacheKey = this.cacheService.getCategoriesKey();
        const cachedResult = this.cacheService.get(cacheKey);
        if (cachedResult) {
            this.logger.debug('Returning cached categories');
            return cachedResult;
        }
        this.logger.log('Fetching categories from database');
        const categories = await this.categoryRepository.find({
            where: { isActive: true },
            order: { name: 'ASC' },
        });
        this.cacheService.set(cacheKey, categories, 60 * 60 * 1000);
        return categories;
    }
    async getBrands(categoryId) {
        const query = this.brandRepository
            .createQueryBuilder('brand')
            .leftJoinAndSelect('brand.category', 'category')
            .where('brand.isActive = :isActive', { isActive: true });
        if (categoryId) {
            query.andWhere('brand.categoryId = :categoryId', { categoryId });
        }
        return await query.orderBy('brand.name', 'ASC').getMany();
    }
    async getModels(brandId) {
        const query = this.modelRepository
            .createQueryBuilder('model')
            .leftJoinAndSelect('model.brand', 'brand')
            .where('model.isActive = :isActive', { isActive: true });
        if (brandId) {
            query.andWhere('model.brandId = :brandId', { brandId });
        }
        return await query.orderBy('model.name', 'ASC').getMany();
    }
    async getProductImages(productId) {
        const carImages = await this.carImageRepository.find({
            where: { carId: productId },
            order: { imageOrder: 'ASC' },
        });
        if (carImages.length > 0) {
            return carImages.map(image => image.imageUrl);
        }
        const product = await this.productRepository.findOne({
            where: { id: productId },
            select: ['image'],
        });
        return product?.image ? [product.image] : [];
    }
    mapProductToCar(product, images) {
        return {
            id: product.id,
            name: product.name,
            description: product.description || '',
            price: product.price,
            originalPrice: product.originalPrice,
            year: product.year,
            brand: product.brandRelation?.name || 'Unknown',
            model: product.model || product.modelRelation?.name || 'Unknown',
            category: product.category?.name || 'Unknown',
            images,
            exteriorImages: [],
            interiorImages: [],
            exterior360: undefined,
            interior360: undefined,
            engineImages: [],
            dashboardImages: [],
            otherImages: [],
            stockType: product.stock_location || 'local',
            importStatus: product.import_status || 'available',
            carCondition: product.car_condition || 'new',
            mileage: product.mileage,
            color: product.color,
            interiorColor: product.interior_color,
            vinNumber: product.vin_number,
            isFeatured: product.isFeatured,
            isActive: product.isActive,
            rating: product.rating,
            reviewCount: product.reviewCount,
            createdAt: product.createdAt.toISOString(),
            updatedAt: product.updatedAt.toISOString(),
            currency: product.currency,
            dealer_name: product.dealer_name,
            dealer_phone: product.dealer_phone,
            dealer_email: product.dealer_email,
            dealer_contact: product.dealer_contact,
            whatsappNumber: process.env.DEFAULT_WHATSAPP_PHONE,
            registration_number: product.registration_number,
            views_count: product.views_count,
            favorites_count: product.favorites_count,
            stockStatus: product.stockStatus,
            unitsAvailable: product.unitsAvailable,
            showroomLocation: product.showroomLocation,
            negotiable: product.negotiable,
            priceType: product.priceType,
            minPrice: product.minPrice,
            maxPrice: product.maxPrice,
            engineSize: product.variantRelation?.engineSize || product.modelRelation?.engineType,
            displacement: product.variantRelation?.displacement,
            cylinders: product.variantRelation?.cylinders,
            compressionRatio: product.variantRelation?.compressionRatio,
            horsepower: product.variantRelation?.horsepower,
            torque: product.variantRelation?.torque,
            topSpeed: product.variantRelation?.topSpeed,
            acceleration: product.variantRelation?.acceleration,
            towingCapacity: product.variantRelation?.towingCapacity,
            transmission: product.variantRelation?.transmission || product.modelRelation?.transmission,
            fuelType: product.variantRelation?.fuelType || product.modelRelation?.fuelType,
            driveType: product.variantRelation?.driveType,
            doors: product.variantRelation?.doors,
            seating: product.variantRelation?.seating,
            curbWeight: product.variantRelation?.curbWeight,
            grossWeight: product.variantRelation?.grossWeight,
            length: product.variantRelation?.length,
            width: product.variantRelation?.width,
            height: product.variantRelation?.height,
            wheelbase: product.variantRelation?.wheelbase,
            groundClearance: product.variantRelation?.groundClearance,
            fuelCapacity: product.variantRelation?.fuelCapacity,
            cityFuelEconomy: product.variantRelation?.cityFuelEconomy,
            highwayFuelEconomy: product.variantRelation?.highwayFuelEconomy,
            combinedFuelEconomy: product.variantRelation?.combinedFuelEconomy,
            fuelEconomy: product.variantRelation?.fuelEconomy,
            co2Emissions: product.variantRelation?.co2Emissions,
            euroNcapRating: product.variantRelation?.euroNcapRating,
            safetyRating: product.variantRelation?.safetyRating,
            warrantyYears: product.variantRelation?.warrantyYears,
            warrantyKm: product.variantRelation?.warrantyKm,
            features: product.variantRelation?.features || [],
        };
    }
    getRecentlyViewedKey(userId) {
        return `recently_viewed:user:${userId}`;
    }
    async addRecentlyViewed(userId, productId) {
        try {
            const key = this.getRecentlyViewedKey(userId);
            const existing = (this.cacheService.get(key) || []).filter((id) => id !== productId);
            const next = [productId, ...existing].slice(0, 10);
            this.cacheService.set(key, next, 30 * 24 * 60 * 60 * 1000);
        }
        catch (error) {
            this.logger.warn(`Failed to add recently viewed for user ${userId}: ${error}`);
        }
    }
    async getRecentlyViewed(userId) {
        const key = this.getRecentlyViewedKey(userId);
        const ids = this.cacheService.get(key) || [];
        if (ids.length === 0)
            return [];
        const products = await this.productRepository.findBy({ id: ids });
        const byId = new Map(products.map((p) => [p.id, p]));
        const ordered = ids.map((i) => byId.get(i)).filter(Boolean);
        return ordered.map((p) => this.mapProductToCarWithCategorizedImages(p));
    }
    mapProductToCarWithCategorizedImages(product) {
        const sortedCarImages = product.carImages
            ?.sort((a, b) => a.imageOrder - b.imageOrder) || [];
        const exteriorImages = sortedCarImages
            .filter(img => img.imageType === 'exterior')
            .map(img => img.imageUrl);
        const interiorImages = sortedCarImages
            .filter(img => img.imageType === 'interior')
            .map(img => img.imageUrl);
        const engineImages = sortedCarImages
            .filter(img => img.imageType === 'engine')
            .map(img => img.imageUrl);
        const dashboardImages = sortedCarImages
            .filter(img => img.imageType === 'dashboard')
            .map(img => img.imageUrl);
        const otherImages = sortedCarImages
            .filter(img => ['trunk', 'wheels', 'other'].includes(img.imageType))
            .map(img => img.imageUrl);
        const exterior360 = sortedCarImages
            .find(img => img.imageType === '360_exterior')?.imageUrl;
        const interior360 = sortedCarImages
            .find(img => img.imageType === '360_interior')?.imageUrl;
        const allImages = sortedCarImages.map(img => img.imageUrl);
        if (allImages.length === 0 && product.image) {
            allImages.push(product.image);
            exteriorImages.push(product.image);
        }
        return {
            id: product.id,
            name: product.name,
            description: product.description || '',
            price: product.price,
            originalPrice: product.originalPrice,
            year: product.year,
            brand: product.brandRelation?.name || 'Unknown',
            model: product.model || product.modelRelation?.name || 'Unknown',
            category: product.category?.name || 'Unknown',
            images: allImages,
            exteriorImages,
            interiorImages,
            exterior360,
            interior360,
            engineImages,
            dashboardImages,
            otherImages,
            stockType: product.stock_location || 'local',
            importStatus: product.import_status || 'available',
            carCondition: product.car_condition || 'new',
            mileage: product.mileage,
            color: product.color,
            interiorColor: product.interior_color,
            vinNumber: product.vin_number,
            isFeatured: product.isFeatured,
            isActive: product.isActive,
            rating: product.rating,
            reviewCount: product.reviewCount,
            createdAt: product.createdAt.toISOString(),
            updatedAt: product.updatedAt.toISOString(),
            currency: product.currency,
            dealer_name: product.dealer_name,
            dealer_phone: product.dealer_phone,
            dealer_email: product.dealer_email,
            dealer_contact: product.dealer_contact,
            whatsappNumber: process.env.DEFAULT_WHATSAPP_PHONE,
            registration_number: product.registration_number,
            views_count: product.views_count,
            favorites_count: product.favorites_count,
        };
    }
    getCircuitBreakerStats() {
        return this.circuitBreakerService.getCircuitStats();
    }
    getCacheStats() {
        return this.cacheService.getStats();
    }
    async isFavorite(userId, productId) {
        return await this.favoritesService.isFavorite(userId, productId);
    }
    async toggleFavorite(productId, userId) {
        return await this.favoritesService.toggleFavorite(userId, productId);
    }
    async getFilterOptions() {
        try {
            const colorsResult = await this.productRepository.query(`
        SELECT DISTINCT color 
        FROM products 
        WHERE color IS NOT NULL AND color != '' AND isActive = 1
        ORDER BY color ASC
      `);
            const interiorColorsResult = await this.productRepository.query(`
        SELECT DISTINCT interior_color as interiorColor 
        FROM products 
        WHERE interior_color IS NOT NULL AND interior_color != '' AND isActive = 1
        ORDER BY interior_color ASC
      `);
            const yearsResult = await this.productRepository.query(`
        SELECT DISTINCT year 
        FROM products 
        WHERE isActive = 1
        ORDER BY year DESC
      `);
            const conditionsResult = await this.productRepository.query(`
        SELECT DISTINCT car_condition as condition 
        FROM products 
        WHERE isActive = 1
      `);
            const stockTypesResult = await this.productRepository.query(`
        SELECT DISTINCT stock_location as stockType 
        FROM products 
        WHERE isActive = 1
      `);
            const importStatusesResult = await this.productRepository.query(`
        SELECT DISTINCT import_status as importStatus 
        FROM products 
        WHERE isActive = 1
      `);
            return {
                colors: colorsResult.map(item => item.color).filter(Boolean),
                interiorColors: interiorColorsResult.map(item => item.interiorColor).filter(Boolean),
                years: yearsResult.map(item => item.year).sort((a, b) => b - a),
                conditions: conditionsResult.map(item => item.condition),
                stockTypes: stockTypesResult.map(item => item.stockType),
                importStatuses: importStatusesResult.map(item => item.importStatus)
            };
        }
        catch (error) {
            console.error('Error in getFilterOptions:', error);
            return {
                colors: [],
                interiorColors: [],
                years: [],
                conditions: ['new', 'used', 'certified'],
                stockTypes: ['local', 'international'],
                importStatuses: ['available', 'pending', 'in-transit', 'clearing']
            };
        }
    }
    async getPriceRange() {
        try {
            const result = await this.productRepository.query(`
        SELECT MIN(price) as minPrice, MAX(price) as maxPrice 
        FROM products 
        WHERE isActive = 1
      `);
            return {
                minPrice: result[0]?.minPrice || 0,
                maxPrice: result[0]?.maxPrice || 0
            };
        }
        catch (error) {
            console.error('Error in getPriceRange:', error);
            return {
                minPrice: 0,
                maxPrice: 1000000
            };
        }
    }
    async getMileageRange() {
        try {
            const result = await this.productRepository.query(`
        SELECT MIN(mileage) as minMileage, MAX(mileage) as maxMileage 
        FROM products 
        WHERE mileage IS NOT NULL AND isActive = 1
      `);
            return {
                minMileage: result[0]?.minMileage || 0,
                maxMileage: result[0]?.maxMileage || 0
            };
        }
        catch (error) {
            console.error('Error in getMileageRange:', error);
            return {
                minMileage: 0,
                maxMileage: 200000
            };
        }
    }
    async createCar(createCarDto) {
        try {
            const category = await this.categoryRepository.findOne({
                where: { id: createCarDto.categoryId, isActive: true }
            });
            if (!category) {
                throw new common_1.BadRequestException(`Category with ID ${createCarDto.categoryId} not found`);
            }
            if (createCarDto.brandId) {
                const brand = await this.brandRepository.findOne({
                    where: { id: createCarDto.brandId, isActive: true }
                });
                if (!brand) {
                    throw new common_1.BadRequestException(`Brand with ID ${createCarDto.brandId} not found`);
                }
            }
            const product = this.productRepository.create({
                name: createCarDto.name,
                description: createCarDto.description,
                price: createCarDto.price,
                originalPrice: createCarDto.originalPrice,
                stock: createCarDto.stock || 1,
                origin: createCarDto.origin,
                reviewCount: createCarDto.reviewCount || 0,
                isActive: createCarDto.isActive !== false,
                isFeatured: createCarDto.isFeatured || false,
                categoryId: createCarDto.categoryId,
                image: createCarDto.image,
                year: createCarDto.year,
                rating: createCarDto.rating || 0,
                images: [],
                tags: createCarDto.tags || [],
                brandId: createCarDto.brandId,
                model: createCarDto.model,
                modelId: createCarDto.modelId,
                stock_location: createCarDto.stock_location || 'local',
                import_status: createCarDto.import_status || 'available',
                car_condition: createCarDto.car_condition || 'new',
                mileage: createCarDto.mileage,
                color: createCarDto.color,
                interior_color: createCarDto.interior_color,
                vin_number: createCarDto.vin_number,
                registration_number: createCarDto.registration_number,
                dealer_name: createCarDto.dealer_name || 'Gold Standard Cars',
                dealer_contact: createCarDto.dealer_contact,
                dealer_email: createCarDto.dealer_email || 'dealer@goldstandardcars.com',
                dealer_phone: createCarDto.dealer_phone || '+254 712 345678',
                currency: createCarDto.currency || 'KES',
                views_count: 0,
                favorites_count: 0,
            });
            const savedProduct = await this.productRepository.save(product);
            this.logger.log(`Created new car: ${savedProduct.name} (ID: ${savedProduct.id})`);
            return this.mapProductToCarWithCategorizedImages(savedProduct);
        }
        catch (error) {
            this.logger.error('Error creating car:', error);
            throw error;
        }
    }
    async uploadCarImages(carId, images) {
        try {
            const car = await this.productRepository.findOne({ where: { id: carId } });
            if (!car) {
                throw new common_1.NotFoundException(`Car with ID ${carId} not found`);
            }
            const uploadedImages = [];
            for (let i = 0; i < images.length; i++) {
                const imageData = images[i];
                const carImage = this.carImageRepository.create({
                    carId: carId,
                    imageUrl: imageData.url,
                    imageType: imageData.type,
                    imageOrder: imageData.order || i + 1,
                    altText: imageData.altText || `${car.name} ${imageData.type} image`,
                    isPrimary: imageData.isPrimary || false,
                    isActive: true,
                });
                const savedImage = await this.carImageRepository.save(carImage);
                uploadedImages.push(savedImage);
            }
            this.logger.log(`Uploaded ${uploadedImages.length} images for car ${carId}`);
            return {
                message: `Successfully uploaded ${uploadedImages.length} images`,
                uploadedCount: uploadedImages.length,
                images: uploadedImages,
            };
        }
        catch (error) {
            this.logger.error('Error uploading car images:', error);
            throw error;
        }
    }
    async updateCar(id, updateCarDto) {
        try {
            const car = await this.productRepository.findOne({ where: { id } });
            if (!car) {
                throw new common_1.NotFoundException(`Car with ID ${id} not found`);
            }
            if (updateCarDto.categoryId) {
                const category = await this.categoryRepository.findOne({
                    where: { id: updateCarDto.categoryId, isActive: true }
                });
                if (!category) {
                    throw new common_1.BadRequestException(`Category with ID ${updateCarDto.categoryId} not found`);
                }
            }
            Object.assign(car, updateCarDto);
            const updatedCar = await this.productRepository.save(car);
            this.logger.log(`Updated car: ${updatedCar.name} (ID: ${updatedCar.id})`);
            return this.getCarById(id);
        }
        catch (error) {
            this.logger.error('Error updating car:', error);
            throw error;
        }
    }
    async deleteCar(id) {
        try {
            const car = await this.productRepository.findOne({ where: { id } });
            if (!car) {
                throw new common_1.NotFoundException(`Car with ID ${id} not found`);
            }
            await this.carImageRepository.delete({ carId: id });
            await this.productRepository.delete(id);
            this.logger.log(`Deleted car: ${car.name} (ID: ${id})`);
            return { message: `Car ${car.name} successfully deleted` };
        }
        catch (error) {
            this.logger.error('Error deleting car:', error);
            throw error;
        }
    }
    async deleteCarImage(carId, imageId) {
        try {
            const image = await this.carImageRepository.findOne({
                where: { id: imageId, carId: carId }
            });
            if (!image) {
                throw new common_1.NotFoundException(`Image with ID ${imageId} not found for car ${carId}`);
            }
            await this.carImageRepository.delete(imageId);
            this.logger.log(`Deleted image ${imageId} from car ${carId}`);
            return { message: 'Image successfully deleted' };
        }
        catch (error) {
            this.logger.error('Error deleting car image:', error);
            throw error;
        }
    }
    async getCarImages(carId) {
        try {
            this.logger.log(`🔍 getCarImages called for car ID: ${carId}`);
            const car = await this.productRepository.findOne({ where: { id: carId } });
            if (!car) {
                throw new common_1.NotFoundException(`Car with ID ${carId} not found`);
            }
            this.logger.log(`✅ Car found: ${car.name}`);
            const images = await this.carImageRepository.find({
                where: { carId: carId, isActive: true },
                order: { imageOrder: 'ASC' }
            });
            this.logger.log(`📊 Found ${images.length} images for car ${carId}`);
            this.logger.log(`🎯 Sample image data:`, images[0]);
            this.logger.log(`🔗 Full images array:`, JSON.stringify(images, null, 2));
            return images;
        }
        catch (error) {
            this.logger.error('❌ Error getting car images:', error);
            throw error;
        }
    }
    async updateCarImage(carId, imageId, updateData) {
        try {
            const car = await this.productRepository.findOne({ where: { id: carId } });
            if (!car) {
                throw new common_1.NotFoundException(`Car with ID ${carId} not found`);
            }
            const image = await this.carImageRepository.findOne({
                where: { id: imageId, carId: carId }
            });
            if (!image) {
                throw new common_1.NotFoundException(`Image with ID ${imageId} not found for car ${carId}`);
            }
            if (updateData.isPrimary) {
                await this.carImageRepository.update({ carId: carId }, { isPrimary: false });
            }
            Object.assign(image, updateData);
            const updatedImage = await this.carImageRepository.save(image);
            this.logger.log(`Updated image ${imageId} for car ${carId}`);
            return updatedImage;
        }
        catch (error) {
            this.logger.error('Error updating car image:', error);
            throw error;
        }
    }
    async bulkUpdateCarImages(carId, updateData) {
        try {
            const car = await this.productRepository.findOne({ where: { id: carId } });
            if (!car) {
                throw new common_1.NotFoundException(`Car with ID ${carId} not found`);
            }
            const updatedImages = [];
            let updatedCount = 0;
            for (const update of updateData) {
                const image = await this.carImageRepository.findOne({
                    where: { id: update.imageId, carId: carId }
                });
                if (image) {
                    image.imageUrl = update.imageUrl;
                    const savedImage = await this.carImageRepository.save(image);
                    updatedImages.push(savedImage);
                    updatedCount++;
                    this.logger.log(`Updated image ${update.imageId} with URL: ${update.imageUrl}`);
                }
                else {
                    this.logger.warn(`Image with ID ${update.imageId} not found for car ${carId}`);
                }
            }
            this.logger.log(`Bulk updated ${updatedCount} images for car ${carId}`);
            return {
                message: `Successfully updated ${updatedCount} images`,
                updatedCount,
                updatedImages
            };
        }
        catch (error) {
            this.logger.error('Error bulk updating car images:', error);
            throw error;
        }
    }
    async getModelsByBrand(brandId) {
        try {
            return await this.modelRepository.find({
                where: {
                    brandId: brandId,
                    isActive: true
                },
                order: { name: 'ASC' },
                select: ['id', 'name', 'brandId', 'categoryId', 'year', 'engineType', 'transmission', 'fuelType', 'bodyType']
            });
        }
        catch (error) {
            this.logger.error('Error fetching models for brand:', brandId, error);
            throw error;
        }
    }
    async getVariantsByModel(modelId) {
        try {
            this.logger.log('Variants not implemented yet for model:', modelId);
            return [];
        }
        catch (error) {
            this.logger.error('Error fetching variants for model:', modelId, error);
            return [];
        }
    }
    async createBrand(brandData) {
        try {
            const existingBrand = await this.brandRepository.findOne({
                where: { name: brandData.name }
            });
            if (existingBrand) {
                throw new common_1.BadRequestException(`Brand "${brandData.name}" already exists`);
            }
            const brand = this.brandRepository.create({
                name: brandData.name,
                description: brandData.description,
                website: brandData.website,
                logo: brandData.logo,
                categoryId: brandData.categoryId,
                isActive: brandData.isActive !== false,
            });
            const savedBrand = await this.brandRepository.save(brand);
            this.logger.log(`Created new brand: ${savedBrand.name} (ID: ${savedBrand.id})`);
            return {
                id: savedBrand.id,
                name: savedBrand.name,
            };
        }
        catch (error) {
            this.logger.error('Error creating brand:', error);
            throw error;
        }
    }
    async createModel(modelData) {
        try {
            const brand = await this.brandRepository.findOne({
                where: { id: modelData.brandId, isActive: true }
            });
            if (!brand) {
                throw new common_1.BadRequestException(`Brand with ID ${modelData.brandId} not found`);
            }
            const category = await this.categoryRepository.findOne({
                where: { id: modelData.categoryId, isActive: true }
            });
            if (!category) {
                throw new common_1.BadRequestException(`Category with ID ${modelData.categoryId} not found`);
            }
            const existingModel = await this.modelRepository.findOne({
                where: {
                    name: modelData.name,
                    brandId: modelData.brandId
                }
            });
            if (existingModel) {
                throw new common_1.BadRequestException(`Model "${modelData.name}" already exists for this brand`);
            }
            const model = this.modelRepository.create({
                name: modelData.name,
                description: modelData.description,
                year: modelData.year,
                engineType: modelData.engineType,
                transmission: modelData.transmission,
                fuelType: modelData.fuelType,
                bodyType: modelData.bodyType,
                brandId: modelData.brandId,
                categoryId: modelData.categoryId,
                isActive: modelData.isActive !== false,
            });
            const savedModel = await this.modelRepository.save(model);
            this.logger.log(`Created new model: ${savedModel.name} for brand ${brand.name} (ID: ${savedModel.id})`);
            return {
                id: savedModel.id,
                name: savedModel.name,
            };
        }
        catch (error) {
            this.logger.error('Error creating model:', error);
            throw error;
        }
    }
};
exports.CarsService = CarsService;
exports.CarsService = CarsService = CarsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __param(1, (0, typeorm_1.InjectRepository)(brand_entity_1.Brand)),
    __param(2, (0, typeorm_1.InjectRepository)(model_entity_1.Model)),
    __param(3, (0, typeorm_1.InjectRepository)(category_entity_1.Category)),
    __param(4, (0, typeorm_1.InjectRepository)(car_image_entity_1.CarImage)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        cache_service_1.CacheService,
        circuit_breaker_service_1.CircuitBreakerService,
        retry_service_1.RetryService,
        favorites_service_1.FavoritesService])
], CarsService);
//# sourceMappingURL=cars.service.js.map