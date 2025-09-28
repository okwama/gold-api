import { Injectable, Logger, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, Between } from 'typeorm';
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
  // New categorized image properties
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
  // Additional fields from database
  currency?: string;
  dealer_name?: string;
  dealer_phone?: string;
  dealer_email?: string;
  dealer_contact?: string;
  whatsappNumber?: string;
  registration_number?: string;
  views_count?: number;
  favorites_count?: number;
  // Enhanced pricing and inventory
  stockStatus?: string;
  unitsAvailable?: number;
  showroomLocation?: string;
  negotiable?: boolean;
  priceType?: string;
  minPrice?: number;
  maxPrice?: number;
  
  // Detailed specifications from variants/models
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
  
  // Dimensions and weight
  curbWeight?: number;
  grossWeight?: number;
  length?: number;
  width?: number;
  height?: number;
  wheelbase?: number;
  groundClearance?: number;
  
  // Fuel economy details
  fuelCapacity?: number;
  cityFuelEconomy?: string;
  highwayFuelEconomy?: string;
  combinedFuelEconomy?: string;
  fuelEconomy?: string;
  co2Emissions?: number;
  
  // Safety and warranty
  euroNcapRating?: string;
  safetyRating?: string;
  warrantyYears?: number;
  warrantyKm?: number;
  
  // Features
  features?: string[];
}

@Injectable()
export class CarsService {
  private readonly logger = new Logger(CarsService.name);

  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
    @InjectRepository(Brand)
    private brandRepository: Repository<Brand>,
    @InjectRepository(Model)
    private modelRepository: Repository<Model>,
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
    @InjectRepository(CarImage)
    private carImageRepository: Repository<CarImage>,
    private cacheService: CacheService,
    private circuitBreakerService: CircuitBreakerService,
    private retryService: RetryService,
    private favoritesService: FavoritesService,
  ) {}

  async getAllCars(filters: CarFilters) {
    const query = this.productRepository
      .createQueryBuilder('product')
      .leftJoinAndSelect('product.category', 'category')
      .leftJoinAndSelect('product.brandRelation', 'brandRelation')
      .leftJoinAndSelect('product.modelRelation', 'modelRelation')
      .leftJoinAndSelect('product.carImages', 'carImages')
      .where('product.isActive = 1');

    // Apply filters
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
    } else if (filters.minPrice) {
      query.andWhere('product.price >= :minPrice', { minPrice: filters.minPrice });
    } else if (filters.maxPrice) {
      query.andWhere('product.price <= :maxPrice', { maxPrice: filters.maxPrice });
    }

    if (filters.year) {
      query.andWhere('product.year = :year', { year: filters.year });
    }

    if (filters.search) {
      query.andWhere(
        '(product.name LIKE :search OR product.description LIKE :search OR brandRelation.name LIKE :search OR modelRelation.name LIKE :search)',
        { search: `%${filters.search}%` }
      );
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
    } else if (filters.minMileage) {
      query.andWhere('product.mileage >= :minMileage', { minMileage: filters.minMileage });
    } else if (filters.maxMileage) {
      query.andWhere('product.mileage <= :maxMileage', { maxMileage: filters.maxMileage });
    }

    if (filters.minRating) {
      query.andWhere('product.rating >= :minRating', { minRating: filters.minRating });
    }

    // Apply pagination
    const skip = (filters.page - 1) * filters.limit;
    query.skip(skip).take(filters.limit);

    // Apply sorting
    if (filters.sortBy && filters.sortOrder) {
      query.orderBy(`product.${filters.sortBy}`, filters.sortOrder.toUpperCase() as 'ASC' | 'DESC');
    } else {
      // Default order by featured first, then by creation date
      query.orderBy('product.isFeatured', 'DESC')
            .addOrderBy('product.createdAt', 'DESC');
    }

    const [products, total] = await query.getManyAndCount();

    // Map products to cars with categorized images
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

  async getFeaturedCars(limit: number = 6): Promise<CarResponse[]> {
    // Check cache first
    const cacheKey = this.cacheService.getFeaturedCarsKey(limit);
    const cachedResult = this.cacheService.get<CarResponse[]>(cacheKey);
    
    if (cachedResult) {
      this.logger.debug(`Returning cached featured cars for limit: ${limit}`);
      return cachedResult;
    }

    // Use circuit breaker with fallback data
    return await this.circuitBreakerService.execute(
      'featured-cars',
      async () => {
        return await this.retryService.retryDatabaseOperation(
          async () => {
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

            // Map products to cars with images (images already loaded via join)
            const productsWithImages = products.map((product) => {
              return this.mapProductToCarWithCategorizedImages(product);
            });

            // Cache the result for 10 minutes (featured cars don't change often)
            this.cacheService.set(cacheKey, productsWithImages, 10 * 60 * 1000);
            
            return productsWithImages;
          },
          'getFeaturedCars'
        );
      },
      // Fallback data when database is unavailable
      () => {
        this.logger.warn('Using fallback data for featured cars');
        return this.getFallbackFeaturedCars(limit);
      },
      {
        failureThreshold: 3,
        timeout: 60000, // 1 minute
        retryTimeout: 30000, // 30 seconds
      }
    );
  }

  private getFallbackFeaturedCars(limit: number): CarResponse[] {
    // Return a minimal set of fallback data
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

  async getCarById(id: number): Promise<CarResponse> {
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
      throw new NotFoundException(`Car with ID ${id} not found`);
    }

    return this.mapProductToCarWithCategorizedImages(product);
  }

  async getCategories() {
    // Check cache first
    const cacheKey = this.cacheService.getCategoriesKey();
    const cachedResult = this.cacheService.get<Category[]>(cacheKey);
    
    if (cachedResult) {
      this.logger.debug('Returning cached categories');
      return cachedResult;
    }

    this.logger.log('Fetching categories from database');
    const categories = await this.categoryRepository.find({
      where: { isActive: true },
      order: { name: 'ASC' },
    });

    // Cache for 1 hour (categories rarely change)
    this.cacheService.set(cacheKey, categories, 60 * 60 * 1000);
    
    return categories;
  }

  async getBrands(categoryId?: number) {
    const query = this.brandRepository
      .createQueryBuilder('brand')
      .leftJoinAndSelect('brand.category', 'category')
      .where('brand.isActive = :isActive', { isActive: true });

    if (categoryId) {
      query.andWhere('brand.categoryId = :categoryId', { categoryId });
    }

    return await query.orderBy('brand.name', 'ASC').getMany();
  }

  async getModels(brandId?: number) {
    const query = this.modelRepository
      .createQueryBuilder('model')
      .leftJoinAndSelect('model.brand', 'brand')
      .where('model.isActive = :isActive', { isActive: true });

    if (brandId) {
      query.andWhere('model.brandId = :brandId', { brandId });
    }

    return await query.orderBy('model.name', 'ASC').getMany();
  }
  


  private async getProductImages(productId: number): Promise<string[]> {
    // Try to get images from car_images table first
    const carImages = await this.carImageRepository.find({
      where: { carId: productId },
      order: { imageOrder: 'ASC' },
    });

    if (carImages.length > 0) {
      return carImages.map(image => image.imageUrl);
    }

    // Fallback to product.image field
    const product = await this.productRepository.findOne({
      where: { id: productId },
      select: ['image'],
    });

    return product?.image ? [product.image] : [];
  }

  private mapProductToCar(product: Product, images: string[]): CarResponse {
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
      // Default empty arrays for categorized images (for backward compatibility)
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
      // Additional fields from database
      currency: product.currency,
      dealer_name: product.dealer_name,
      dealer_phone: product.dealer_phone,
      dealer_email: product.dealer_email,
      dealer_contact: product.dealer_contact,
      whatsappNumber: process.env.DEFAULT_WHATSAPP_PHONE,
      registration_number: product.registration_number,
      views_count: product.views_count,
      favorites_count: product.favorites_count,
      
      // Enhanced pricing and inventory
      stockStatus: product.stockStatus,
      unitsAvailable: product.unitsAvailable,
      showroomLocation: product.showroomLocation,
      negotiable: product.negotiable,
      priceType: product.priceType,
      minPrice: product.minPrice,
      maxPrice: product.maxPrice,
      
      // Detailed specifications from variants/models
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
      
      // Dimensions and weight
      curbWeight: product.variantRelation?.curbWeight,
      grossWeight: product.variantRelation?.grossWeight,
      length: product.variantRelation?.length,
      width: product.variantRelation?.width,
      height: product.variantRelation?.height,
      wheelbase: product.variantRelation?.wheelbase,
      groundClearance: product.variantRelation?.groundClearance,
      
      // Fuel economy details
      fuelCapacity: product.variantRelation?.fuelCapacity,
      cityFuelEconomy: product.variantRelation?.cityFuelEconomy,
      highwayFuelEconomy: product.variantRelation?.highwayFuelEconomy,
      combinedFuelEconomy: product.variantRelation?.combinedFuelEconomy,
      fuelEconomy: product.variantRelation?.fuelEconomy,
      co2Emissions: product.variantRelation?.co2Emissions,
      
      // Safety and warranty
      euroNcapRating: product.variantRelation?.euroNcapRating,
      safetyRating: product.variantRelation?.safetyRating,
      warrantyYears: product.variantRelation?.warrantyYears,
      warrantyKm: product.variantRelation?.warrantyKm,
      
      // Features
      features: product.variantRelation?.features || [],
    };
  }

  private getRecentlyViewedKey(userId: number): string {
    return `recently_viewed:user:${userId}`;
  }

  async addRecentlyViewed(userId: number, productId: number): Promise<void> {
    try {
      const key = this.getRecentlyViewedKey(userId);
      const existing = (this.cacheService.get<number[]>(key) || []).filter((id) => id !== productId);
      const next = [productId, ...existing].slice(0, 10);
      // 30 days TTL
      this.cacheService.set(key, next, 30 * 24 * 60 * 60 * 1000);
    } catch (error) {
      this.logger.warn(`Failed to add recently viewed for user ${userId}: ${error}`);
    }
  }

  async getRecentlyViewed(userId: number): Promise<CarResponse[]> {
    const key = this.getRecentlyViewedKey(userId);
    const ids = this.cacheService.get<number[]>(key) || [];
    if (ids.length === 0) return [];

    const products = await this.productRepository.findBy({ id: ids as any });
    const byId = new Map(products.map((p) => [p.id, p] as const));
    const ordered = ids.map((i) => byId.get(i)).filter(Boolean) as Product[];
    return ordered.map((p) => this.mapProductToCarWithCategorizedImages(p));
  }

  private mapProductToCarWithCategorizedImages(product: Product): CarResponse {
    // Sort car images by order
    const sortedCarImages = product.carImages
      ?.sort((a, b) => a.imageOrder - b.imageOrder) || [];

    // Categorize images by type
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

    // Get 360 images (single image each)
    const exterior360 = sortedCarImages
      .find(img => img.imageType === '360_exterior')?.imageUrl;
    
    const interior360 = sortedCarImages
      .find(img => img.imageType === '360_interior')?.imageUrl;

    // Create combined images array for backward compatibility
    const allImages = sortedCarImages.map(img => img.imageUrl);
    
    // Fallback to product.image if no car images
    if (allImages.length === 0 && product.image) {
      allImages.push(product.image);
      exteriorImages.push(product.image); // Default to exterior if type unknown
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
      // Additional fields from database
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

  async isFavorite(userId: number, productId: number): Promise<boolean> {
    return await this.favoritesService.isFavorite(userId, productId);
  }

  async toggleFavorite(productId: number, userId: number) {
    return await this.favoritesService.toggleFavorite(userId, productId);
  }

  /**
   * Get available filter options
   */
  async getFilterOptions() {
    try {
      // Use raw queries to avoid TypeORM query builder issues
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
    } catch (error) {
      console.error('Error in getFilterOptions:', error);
      // Return empty arrays as fallback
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

  /**
   * Get price range statistics
   */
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
    } catch (error) {
      console.error('Error in getPriceRange:', error);
      return {
        minPrice: 0,
        maxPrice: 1000000
      };
    }
  }

  /**
   * Get mileage range statistics
   */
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
    } catch (error) {
      console.error('Error in getMileageRange:', error);
      return {
        minMileage: 0,
        maxMileage: 200000
      };
    }
  }

  // === CAR MANAGEMENT METHODS ===

  async createCar(createCarDto: CreateCarDto): Promise<CarResponse> {
    try {
      // Validate category exists
      const category = await this.categoryRepository.findOne({
        where: { id: createCarDto.categoryId, isActive: true }
      });
      if (!category) {
        throw new BadRequestException(`Category with ID ${createCarDto.categoryId} not found`);
      }

      // Validate brand if provided
      if (createCarDto.brandId) {
        const brand = await this.brandRepository.findOne({
          where: { id: createCarDto.brandId, isActive: true }
        });
        if (!brand) {
          throw new BadRequestException(`Brand with ID ${createCarDto.brandId} not found`);
        }
      }

      // Create new product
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
        images: [], // Empty array for legacy field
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

      // Return the created car with categorized images (empty for new car)
      return this.mapProductToCarWithCategorizedImages(savedProduct);

    } catch (error) {
      this.logger.error('Error creating car:', error);
      throw error;
    }
  }

  async uploadCarImages(carId: number, images: Array<{
    url: string;
    type: 'exterior' | 'interior' | '360_exterior' | '360_interior' | 'engine' | 'dashboard' | 'trunk' | 'wheels' | 'other';
    order?: number;
    altText?: string;
    isPrimary?: boolean;
  }>): Promise<{ message: string; uploadedCount: number; images: any[] }> {
    try {
      // Verify car exists
      const car = await this.productRepository.findOne({ where: { id: carId } });
      if (!car) {
        throw new NotFoundException(`Car with ID ${carId} not found`);
      }

      const uploadedImages: CarImage[] = [];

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

    } catch (error) {
      this.logger.error('Error uploading car images:', error);
      throw error;
    }
  }

  async updateCar(id: number, updateCarDto: UpdateCarDto): Promise<CarResponse> {
    try {
      const car = await this.productRepository.findOne({ where: { id } });
      if (!car) {
        throw new NotFoundException(`Car with ID ${id} not found`);
      }

      // Validate category if provided
      if (updateCarDto.categoryId) {
        const category = await this.categoryRepository.findOne({
          where: { id: updateCarDto.categoryId, isActive: true }
        });
        if (!category) {
          throw new BadRequestException(`Category with ID ${updateCarDto.categoryId} not found`);
        }
      }

      // Update fields
      Object.assign(car, updateCarDto);
      
      const updatedCar = await this.productRepository.save(car);
      
      this.logger.log(`Updated car: ${updatedCar.name} (ID: ${updatedCar.id})`);

      // Return updated car with images
      return this.getCarById(id);

    } catch (error) {
      this.logger.error('Error updating car:', error);
      throw error;
    }
  }

  async deleteCar(id: number): Promise<{ message: string }> {
    try {
      const car = await this.productRepository.findOne({ where: { id } });
      if (!car) {
        throw new NotFoundException(`Car with ID ${id} not found`);
      }

      // Delete associated images first
      await this.carImageRepository.delete({ carId: id });
      
      // Delete the car
      await this.productRepository.delete(id);
      
      this.logger.log(`Deleted car: ${car.name} (ID: ${id})`);

      return { message: `Car ${car.name} successfully deleted` };

    } catch (error) {
      this.logger.error('Error deleting car:', error);
      throw error;
    }
  }

  async deleteCarImage(carId: number, imageId: number): Promise<{ message: string }> {
    try {
      const image = await this.carImageRepository.findOne({
        where: { id: imageId, carId: carId }
      });

      if (!image) {
        throw new NotFoundException(`Image with ID ${imageId} not found for car ${carId}`);
      }

      await this.carImageRepository.delete(imageId);
      
      this.logger.log(`Deleted image ${imageId} from car ${carId}`);

      return { message: 'Image successfully deleted' };

    } catch (error) {
      this.logger.error('Error deleting car image:', error);
      throw error;
    }
  }

  async getCarImages(carId: number): Promise<any[]> {
    try {
      this.logger.log(`🔍 getCarImages called for car ID: ${carId}`);
      
      // Verify car exists
      const car = await this.productRepository.findOne({ where: { id: carId } });
      if (!car) {
        throw new NotFoundException(`Car with ID ${carId} not found`);
      }
      this.logger.log(`✅ Car found: ${car.name}`);

      // Get all images for this car
      const images = await this.carImageRepository.find({
        where: { carId: carId, isActive: true },
        order: { imageOrder: 'ASC' }
      });

      this.logger.log(`📊 Found ${images.length} images for car ${carId}`);
      this.logger.log(`🎯 Sample image data:`, images[0]);
      this.logger.log(`🔗 Full images array:`, JSON.stringify(images, null, 2));

      return images;

    } catch (error) {
      this.logger.error('❌ Error getting car images:', error);
      throw error;
    }
  }

  async updateCarImage(carId: number, imageId: number, updateData: {
    imageType?: 'exterior' | 'interior' | '360_exterior' | '360_interior' | 'engine' | 'dashboard' | 'trunk' | 'wheels' | 'other';
    imageOrder?: number;
    altText?: string;
    isPrimary?: boolean;
  }): Promise<any> {
    try {
      // Verify car exists
      const car = await this.productRepository.findOne({ where: { id: carId } });
      if (!car) {
        throw new NotFoundException(`Car with ID ${carId} not found`);
      }

      // Find the image
      const image = await this.carImageRepository.findOne({
        where: { id: imageId, carId: carId }
      });

      if (!image) {
        throw new NotFoundException(`Image with ID ${imageId} not found for car ${carId}`);
      }

      // If setting as primary, remove primary flag from other images
      if (updateData.isPrimary) {
        await this.carImageRepository.update(
          { carId: carId },
          { isPrimary: false }
        );
      }

      // Update the image
      Object.assign(image, updateData);
      const updatedImage = await this.carImageRepository.save(image);

      this.logger.log(`Updated image ${imageId} for car ${carId}`);

      return updatedImage;

    } catch (error) {
      this.logger.error('Error updating car image:', error);
      throw error;
    }
  }

  async bulkUpdateCarImages(carId: number, updateData: {
    imageId: number;
    imageUrl: string;
  }[]): Promise<{ message: string; updatedCount: number; updatedImages: any[] }> {
    try {
      // Verify car exists
      const car = await this.productRepository.findOne({ where: { id: carId } });
      if (!car) {
        throw new NotFoundException(`Car with ID ${carId} not found`);
      }

      const updatedImages: any[] = [];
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
        } else {
          this.logger.warn(`Image with ID ${update.imageId} not found for car ${carId}`);
        }
      }

      this.logger.log(`Bulk updated ${updatedCount} images for car ${carId}`);

      return {
        message: `Successfully updated ${updatedCount} images`,
        updatedCount,
        updatedImages
      };

    } catch (error) {
      this.logger.error('Error bulk updating car images:', error);
      throw error;
    }
  }

  // === ADMIN DATA METHODS ===

  async getModelsByBrand(brandId: number): Promise<any[]> {
    try {
      return await this.modelRepository.find({
        where: { 
          brandId: brandId,
          isActive: true 
        },
        order: { name: 'ASC' },
        select: ['id', 'name', 'brandId', 'categoryId', 'year', 'engineType', 'transmission', 'fuelType', 'bodyType']
      });
    } catch (error) {
      this.logger.error('Error fetching models for brand:', brandId, error);
      throw error;
    }
  }

  async getVariantsByModel(modelId: number): Promise<any[]> {
    try {
      // Variants functionality not implemented yet - return empty array
      // TODO: Implement variant entity and repository if needed
      this.logger.log('Variants not implemented yet for model:', modelId);
      return [];
    } catch (error) {
      this.logger.error('Error fetching variants for model:', modelId, error);
      return [];
    }
  }

  // === CREATE BRAND/MODEL METHODS ===

  async createBrand(brandData: {
    name: string;
    description?: string;
    website?: string;
    logo?: string;
    categoryId?: number;
    isActive?: boolean;
  }): Promise<{ id: number; name: string }> {
    try {
      // Check if brand already exists
      const existingBrand = await this.brandRepository.findOne({
        where: { name: brandData.name }
      });

      if (existingBrand) {
        throw new BadRequestException(`Brand "${brandData.name}" already exists`);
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

    } catch (error) {
      this.logger.error('Error creating brand:', error);
      throw error;
    }
  }

  async createModel(modelData: {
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
  }): Promise<{ id: number; name: string }> {
    try {
      // Verify brand exists
      const brand = await this.brandRepository.findOne({
        where: { id: modelData.brandId, isActive: true }
      });

      if (!brand) {
        throw new BadRequestException(`Brand with ID ${modelData.brandId} not found`);
      }

      // Verify category exists
      const category = await this.categoryRepository.findOne({
        where: { id: modelData.categoryId, isActive: true }
      });

      if (!category) {
        throw new BadRequestException(`Category with ID ${modelData.categoryId} not found`);
      }

      // Check if model already exists for this brand
      const existingModel = await this.modelRepository.findOne({
        where: { 
          name: modelData.name,
          brandId: modelData.brandId 
        }
      });

      if (existingModel) {
        throw new BadRequestException(`Model "${modelData.name}" already exists for this brand`);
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

    } catch (error) {
      this.logger.error('Error creating model:', error);
      throw error;
    }
  }
}