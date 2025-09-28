import { CarsService } from './cars.service';
import { CreateCarDto, UpdateCarDto } from './dto/car.dto';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
export declare class CarsController {
    private readonly carsService;
    private readonly cloudinaryService;
    private readonly logger;
    constructor(carsService: CarsService, cloudinaryService: CloudinaryService);
    getAllCars(page?: number, limit?: number, category?: string, brand?: string, model?: string, minPrice?: number, maxPrice?: number, year?: number, search?: string, stockType?: 'local' | 'international', importStatus?: 'available' | 'pending' | 'in-transit', carCondition?: 'new' | 'used' | 'certified', color?: string, interiorColor?: string, minMileage?: number, maxMileage?: number, minRating?: number, sortBy?: 'price' | 'year' | 'mileage' | 'rating' | 'createdAt', sortOrder?: 'asc' | 'desc'): Promise<{
        cars: import("./cars.service").CarResponse[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    getFeaturedCars(limit?: number): Promise<import("./cars.service").CarResponse[]>;
    getCategories(): Promise<import("../categories/entities/category.entity").Category[]>;
    getBrands(categoryId?: number): Promise<import("../brands/entities/brand.entity").Brand[]>;
    getModels(brandId?: number): Promise<import("../models/entities/model.entity").Model[]>;
    getCarById(id: number, req?: any): Promise<{
        isFavorite: boolean;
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
        stockType: "local" | "international";
        importStatus?: "available" | "pending" | "in-transit" | "clearing";
        carCondition: "new" | "used" | "certified";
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
    }>;
    getCarImages(id: number): Promise<any[]>;
    toggleFavorite(id: number, req: any): Promise<{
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
    getHealthStatus(): Promise<{
        status: string;
        timestamp: string;
        circuitBreakers: Record<string, any>;
        cache: {
            size: number;
            keys: string[];
            memoryUsage: string;
        };
    }>;
    createCar(createCarDto: CreateCarDto): Promise<import("./cars.service").CarResponse>;
    uploadCarImages(carId: number, imagesData: {
        images: Array<{
            url: string;
            type: 'exterior' | 'interior' | '360_exterior' | '360_interior' | 'engine' | 'dashboard' | 'trunk' | 'wheels' | 'other';
            order?: number;
            altText?: string;
            isPrimary?: boolean;
        }>;
    }): Promise<{
        message: string;
        uploadedCount: number;
        images: any[];
    }>;
    uploadImagesToCloudinary(files: Express.Multer.File[], metadata: {
        carId?: number;
        imageTypes: string[];
        altTexts?: string[];
    }): Promise<{
        message: string;
        images: {
            url: string;
            type: "exterior" | "interior" | "360_exterior" | "360_interior" | "engine" | "dashboard" | "trunk" | "wheels" | "other";
            order: number;
            altText: any;
            isPrimary: boolean;
            cloudinaryPublicId: string;
            width: number;
            height: number;
            format: string;
            bytes: number;
        }[];
        cloudinaryResults: {
            url: string;
            publicId: string;
            type: string;
            order: number;
        }[];
    }>;
    updateCar(id: number, updateCarDto: UpdateCarDto): Promise<import("./cars.service").CarResponse>;
    deleteCar(id: number): Promise<{
        message: string;
    }>;
    deleteCarImage(carId: number, imageId: number): Promise<{
        message: string;
    }>;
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
    debugCarData(data: any): Promise<{
        received: boolean;
        data: any;
    }>;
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
