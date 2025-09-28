import { Repository } from 'typeorm';
import { Product } from '../products/entities/product.entity';
import { Brand } from '../brands/entities/brand.entity';
import { Model } from '../models/entities/model.entity';
import { Category } from '../categories/entities/category.entity';
import { CarImage } from '../car-images/entities/car-image.entity';
import { CreateCarDto, UpdateCarDto } from './dto/car.dto';
import { CacheService } from '../cache/cache.service';
import { CircuitBreakerService } from '../common/services/circuit-breaker.service';
import { RetryService } from '../common/services/retry.service';
import { FavoritesService } from '../favorites/favorites.service';
export interface CarFilters {
    page: number;
    limit: number;
    category?: string;
    brand?: string;
    model?: string;
    minPrice?: number;
    maxPrice?: number;
    year?: number;
    search?: string;
    stockType?: 'local' | 'international';
    importStatus?: 'available' | 'pending' | 'in-transit' | 'clearing';
    carCondition?: 'new' | 'used' | 'certified';
    color?: string;
    interiorColor?: string;
    minMileage?: number;
    maxMileage?: number;
    minRating?: number;
    sortBy?: 'price' | 'year' | 'mileage' | 'rating' | 'createdAt';
    sortOrder?: 'asc' | 'desc';
}
export interface CarResponse {
    id: number;
    name: string;
    description: string;
    price: number;
    originalPrice?: number;
    year: number;
    brand: string;
    model: string;
    category: string;
    images: string[];
    exteriorImages: string[];
    interiorImages: string[];
    exterior360?: string;
    interior360?: string;
    engineImages: string[];
    dashboardImages: string[];
    otherImages: string[];
    stockType: 'local' | 'international';
    importStatus?: 'available' | 'pending' | 'in-transit' | 'clearing';
    carCondition: 'new' | 'used' | 'certified';
    mileage?: number;
    color?: string;
    interiorColor?: string;
    vinNumber?: string;
    isFeatured: boolean;
    isActive: boolean;
    rating: number;
    reviewCount: number;
    createdAt: string;
    updatedAt: string;
    currency?: string;
    dealer_name?: string;
    dealer_phone?: string;
    dealer_email?: string;
    dealer_contact?: string;
    whatsappNumber?: string;
    registration_number?: string;
    views_count?: number;
    favorites_count?: number;
    stockStatus?: string;
    unitsAvailable?: number;
    showroomLocation?: string;
    negotiable?: boolean;
    priceType?: string;
    minPrice?: number;
    maxPrice?: number;
    engineSize?: string;
    displacement?: number;
    cylinders?: number;
    compressionRatio?: string;
    horsepower?: number;
    torque?: number;
    topSpeed?: number;
    acceleration?: string;
    towingCapacity?: number;
    transmission?: string;
    fuelType?: string;
    driveType?: string;
    doors?: number;
    seating?: number;
    curbWeight?: number;
    grossWeight?: number;
    length?: number;
    width?: number;
    height?: number;
    wheelbase?: number;
    groundClearance?: number;
    fuelCapacity?: number;
    cityFuelEconomy?: string;
    highwayFuelEconomy?: string;
    combinedFuelEconomy?: string;
    fuelEconomy?: string;
    co2Emissions?: number;
    euroNcapRating?: string;
    safetyRating?: string;
    warrantyYears?: number;
    warrantyKm?: number;
    features?: string[];
}
export declare class CarsService {
    private productRepository;
    private brandRepository;
    private modelRepository;
    private categoryRepository;
    private carImageRepository;
    private cacheService;
    private circuitBreakerService;
    private retryService;
    private favoritesService;
    private readonly logger;
    constructor(productRepository: Repository<Product>, brandRepository: Repository<Brand>, modelRepository: Repository<Model>, categoryRepository: Repository<Category>, carImageRepository: Repository<CarImage>, cacheService: CacheService, circuitBreakerService: CircuitBreakerService, retryService: RetryService, favoritesService: FavoritesService);
    getAllCars(filters: CarFilters): Promise<{
        cars: CarResponse[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    getFeaturedCars(limit?: number): Promise<CarResponse[]>;
    private getFallbackFeaturedCars;
    getCarById(id: number): Promise<CarResponse>;
    getCategories(): Promise<Category[]>;
    getBrands(categoryId?: number): Promise<Brand[]>;
    getModels(brandId?: number): Promise<Model[]>;
    private getProductImages;
    private mapProductToCar;
    private getRecentlyViewedKey;
    addRecentlyViewed(userId: number, productId: number): Promise<void>;
    getRecentlyViewed(userId: number): Promise<CarResponse[]>;
    private mapProductToCarWithCategorizedImages;
    getCircuitBreakerStats(): Record<string, any>;
    getCacheStats(): {
        size: number;
        keys: string[];
        memoryUsage: string;
    };
    isFavorite(userId: number, productId: number): Promise<boolean>;
    toggleFavorite(productId: number, userId: number): Promise<{
        success: boolean;
        message: string;
        isFavorite: boolean;
    }>;
    getFilterOptions(): Promise<{
        colors: any;
        interiorColors: any;
        years: any;
        conditions: any;
        stockTypes: any;
        importStatuses: any;
    }>;
    getPriceRange(): Promise<{
        minPrice: any;
        maxPrice: any;
    }>;
    getMileageRange(): Promise<{
        minMileage: any;
        maxMileage: any;
    }>;
    createCar(createCarDto: CreateCarDto): Promise<CarResponse>;
    uploadCarImages(carId: number, images: Array<{
        url: string;
        type: 'exterior' | 'interior' | '360_exterior' | '360_interior' | 'engine' | 'dashboard' | 'trunk' | 'wheels' | 'other';
        order?: number;
        altText?: string;
        isPrimary?: boolean;
    }>): Promise<{
        message: string;
        uploadedCount: number;
        images: any[];
    }>;
    updateCar(id: number, updateCarDto: UpdateCarDto): Promise<CarResponse>;
    deleteCar(id: number): Promise<{
        message: string;
    }>;
    deleteCarImage(carId: number, imageId: number): Promise<{
        message: string;
    }>;
    getCarImages(carId: number): Promise<any[]>;
    updateCarImage(carId: number, imageId: number, updateData: {
        imageType?: 'exterior' | 'interior' | '360_exterior' | '360_interior' | 'engine' | 'dashboard' | 'trunk' | 'wheels' | 'other';
        imageOrder?: number;
        altText?: string;
        isPrimary?: boolean;
    }): Promise<any>;
    bulkUpdateCarImages(carId: number, updateData: {
        imageId: number;
        imageUrl: string;
    }[]): Promise<{
        message: string;
        updatedCount: number;
        updatedImages: any[];
    }>;
    getModelsByBrand(brandId: number): Promise<any[]>;
    getVariantsByModel(modelId: number): Promise<any[]>;
    createBrand(brandData: {
        name: string;
        description?: string;
        website?: string;
        logo?: string;
        categoryId?: number;
        isActive?: boolean;
    }): Promise<{
        id: number;
        name: string;
    }>;
    createModel(modelData: {
        name: string;
        description?: string;
        year?: number;
        engineType?: string;
        transmission?: string;
        fuelType?: string;
        bodyType?: string;
        brandId: number;
        categoryId: number;
        isActive?: boolean;
    }): Promise<{
        id: number;
        name: string;
    }>;
}
