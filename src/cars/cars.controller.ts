import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Query,
  Param,
  Logger,
  UseGuards,
  Request,
  UseInterceptors,
  UploadedFiles,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { CarsService } from './cars.service';
import { CreateCarDto, UpdateCarDto } from './dto/car.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Public } from '../auth/decorators/public.decorator';
import { Timeout } from '../common/decorators/timeout.decorator';
import { TimeoutInterceptor } from '../common/interceptors/timeout.interceptor';
import { CloudinaryService } from '../cloudinary/cloudinary.service';

@Controller('cars')
@UseInterceptors(TimeoutInterceptor)
export class CarsController {
  private readonly logger = new Logger(CarsController.name);

  constructor(
    private readonly carsService: CarsService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  @Public()
  @Get()
  @Timeout(45000) // 45 seconds for complex queries with filters
  async getAllCars(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 20,
    @Query('category') category?: string,
    @Query('brand') brand?: string,
    @Query('model') model?: string,
    @Query('minPrice') minPrice?: number,
    @Query('maxPrice') maxPrice?: number,
    @Query('year') year?: number,
    @Query('search') search?: string,
    @Query('stockType') stockType?: 'local' | 'international',
    @Query('importStatus') importStatus?: 'available' | 'pending' | 'in-transit',
    @Query('carCondition') carCondition?: 'new' | 'used' | 'certified',
    @Query('color') color?: string,
    @Query('interiorColor') interiorColor?: string,
    @Query('minMileage') minMileage?: number,
    @Query('maxMileage') maxMileage?: number,
    @Query('minRating') minRating?: number,
    @Query('sortBy') sortBy?: 'price' | 'year' | 'mileage' | 'rating' | 'createdAt',
    @Query('sortOrder') sortOrder?: 'asc' | 'desc',
  ) {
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

  @Public()
  @Get('featured')
  @Timeout(60000) // 60 seconds for featured cars with complex joins
  async getFeaturedCars(@Query('limit') limit: number = 6) {
    this.logger.log('Fetching featured cars');
    return await this.carsService.getFeaturedCars(limit);
  }

  @Public()
  @Get('categories')
  async getCategories() {
    this.logger.log('Fetching categories');
    return await this.carsService.getCategories();
  }

  @Public()
  @Get('brands')
  async getBrands(@Query('categoryId') categoryId?: number) {
    this.logger.log('Fetching brands', { categoryId });
    return await this.carsService.getBrands(categoryId);
  }

  @Public()
  @Get('models')
  async getModels(@Query('brandId') brandId?: number) {
    this.logger.log('Fetching models', { brandId });
    return await this.carsService.getModels(brandId);
  }

  @Public()
  @Get(':id')
  @Timeout(30000) // 30 seconds for individual car details
  async getCarById(@Param('id') id: number, @Request() req?: any) {
    this.logger.log('Fetching car by ID:', id);
    const car = await this.carsService.getCarById(id);
    
    // Add favorite status if user is authenticated
    if (req?.user?.id) {
      const isFavorite = await this.carsService.isFavorite(req.user.id, id);
      return { ...car, isFavorite };
    }
    
    return { ...car, isFavorite: false };
  }

  @Public()
  @Get(':id/images')
  async getCarImages(@Param('id') id: number) {
    this.logger.log('Fetching car images for ID:', id);
    return await this.carsService.getCarImages(id);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id/favorite')
  async toggleFavorite(@Param('id') id: number, @Request() req: any) {
    this.logger.log('Toggling favorite for car:', id, 'user:', req.user.id);
    return await this.carsService.toggleFavorite(id, req.user.id);
  }

  @Public()
  @Get('filters')
  async getFilterOptions() {
    this.logger.log('Fetching filter options');
    return await this.carsService.getFilterOptions();
  }

  @Public()
  @Get('filters/price-range')
  async getPriceRange() {
    this.logger.log('Fetching price range');
    return await this.carsService.getPriceRange();
  }

  @Public()
  @Get('filters/mileage-range')
  async getMileageRange() {
    this.logger.log('Fetching mileage range');
    return await this.carsService.getMileageRange();
  }

  @Public()
  @Get('health')
  async getHealthStatus() {
    return {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      circuitBreakers: this.carsService.getCircuitBreakerStats(),
      cache: this.carsService.getCacheStats(),
    };
  }

  // === CAR MANAGEMENT ENDPOINTS ===

  @Public()
  @Post()
  @Timeout(30000)
  async createCar(@Body() createCarDto: CreateCarDto) {
    this.logger.log('Creating new car:', createCarDto.name, createCarDto.model);
    this.logger.debug('Full car data received:', JSON.stringify(createCarDto, null, 2));
    try {
      return await this.carsService.createCar(createCarDto);
    } catch (error) {
      this.logger.error('Error creating car:', error);
      throw error;
    }
  }

  @Public()
  @Post(':id/images')
  @Timeout(60000) // Longer timeout for image uploads
  async uploadCarImages(
    @Param('id') carId: number,
    @Body() imagesData: {
      images: Array<{
        url: string;
        type: 'exterior' | 'interior' | '360_exterior' | '360_interior' | 'engine' | 'dashboard' | 'trunk' | 'wheels' | 'other';
        order?: number;
        altText?: string;
        isPrimary?: boolean;
      }>;
    }
  ) {
    this.logger.log('Uploading images for car:', carId, 'count:', imagesData.images.length);
    return await this.carsService.uploadCarImages(carId, imagesData.images);
  }

  @Public()
  @Post('upload-images')
  @UseInterceptors(FilesInterceptor('images', 20)) // Allow up to 20 images
  @Timeout(120000) // 2 minutes for file uploads
  async uploadImagesToCloudinary(
    @UploadedFiles() files: Express.Multer.File[],
    @Body() metadata: {
      carId?: number;
      imageTypes: string[];
      altTexts?: string[];
    }
  ) {
    this.logger.log('🚀 Uploading files to Cloudinary:', files.length);
    this.logger.log('📋 Metadata:', JSON.stringify(metadata, null, 2));
    
    if (!files || files.length === 0) {
      throw new Error('No files provided');
    }

    try {
      const imageTypes = JSON.parse(metadata.imageTypes as any) || [];
      const altTexts = metadata.altTexts ? JSON.parse(metadata.altTexts as any) : [];
      
      this.logger.log('📝 Image types:', imageTypes);
      this.logger.log('📝 Alt texts:', altTexts);
      
      // Upload images to Cloudinary
      this.logger.log('☁️ Starting Cloudinary upload...');
      const cloudinaryResults = await this.cloudinaryService.uploadCarImages(
        files,
        metadata.carId || 0,
        imageTypes
      );

      this.logger.log('✅ Cloudinary upload completed:', cloudinaryResults.length, 'images');
      this.logger.log('🔗 Sample result:', JSON.stringify(cloudinaryResults[0], null, 2));

      // Prepare image data for database storage
      const imageData = cloudinaryResults.map((result, index) => ({
        url: result.secure_url,
        type: result.type as 'exterior' | 'interior' | '360_exterior' | '360_interior' | 'engine' | 'dashboard' | 'trunk' | 'wheels' | 'other',
        order: result.order,
        altText: altTexts[index] || `Car ${result.type} image`,
        isPrimary: index === 0, // First image is primary
        cloudinaryPublicId: result.public_id,
        width: result.width,
        height: result.height,
        format: result.format,
        bytes: result.bytes,
      }));

      this.logger.log('💾 Prepared image data for database:', imageData.length, 'images');
      this.logger.log('🔗 Sample image data:', JSON.stringify(imageData[0], null, 2));

      // If carId is provided, save to database immediately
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

    } catch (error) {
      this.logger.error('❌ Error uploading images:', error);
      this.logger.error('❌ Error stack:', error.stack);
      throw error;
    }
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  @Timeout(30000)
  async updateCar(@Param('id') id: number, @Body() updateCarDto: UpdateCarDto) {
    this.logger.log('Updating car:', id);
    return await this.carsService.updateCar(id, updateCarDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  @Timeout(15000)
  async deleteCar(@Param('id') id: number) {
    this.logger.log('Deleting car:', id);
    return await this.carsService.deleteCar(id);
  }

  @Public()
  @Delete(':id/images/:imageId')
  @Timeout(15000)
  async deleteCarImage(@Param('id') carId: number, @Param('imageId') imageId: number) {
    this.logger.log('Deleting image:', imageId, 'from car:', carId);
    return await this.carsService.deleteCarImage(carId, imageId);
  }


  @Public()
  @Put(':id/images/:imageId')
  @Timeout(15000)
  async updateCarImage(
    @Param('id') carId: number, 
    @Param('imageId') imageId: number,
    @Body() updateData: {
      imageType?: 'exterior' | 'interior' | '360_exterior' | '360_interior' | 'engine' | 'dashboard' | 'trunk' | 'wheels' | 'other';
      imageOrder?: number;
      altText?: string;
      isPrimary?: boolean;
    }
  ) {
    this.logger.log('Updating car image:', carId, imageId, updateData);
    return await this.carsService.updateCarImage(carId, imageId, updateData);
  }

  @Public()
  @Put(':id/images/bulk-update')
  @Timeout(30000)
  async bulkUpdateCarImages(
    @Param('id') carId: number,
    @Body() updateData: {
      imageId: number;
      imageUrl: string;
    }[]
  ) {
    this.logger.log('Bulk updating car images for car:', carId, 'updating', updateData.length, 'images');
    return await this.carsService.bulkUpdateCarImages(carId, updateData);
  }

  // === ADMIN DATA ENDPOINTS ===

  @Public()
  @Get('brands/:brandId/models')
  @Timeout(10000)
  async getModelsByBrand(@Param('brandId') brandId: number) {
    this.logger.log('Fetching models for brand:', brandId);
    return await this.carsService.getModelsByBrand(brandId);
  }

  @Public()
  @Get('models/:modelId/variants')
  @Timeout(10000)
  async getVariantsByModel(@Param('modelId') modelId: number) {
    this.logger.log('Fetching variants for model:', modelId);
    return await this.carsService.getVariantsByModel(modelId);
  }

  // === DEBUG ENDPOINT ===
  @Public()
  @Post('debug')
  async debugCarData(@Body() data: any) {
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

  // === CREATE BRAND/MODEL ENDPOINTS ===

  @Public()
  @Post('brands')
  @Timeout(15000)
  async createBrand(@Body() brandData: {
    name: string;
    description?: string;
    website?: string;
    logo?: string;
    categoryId?: number;
    isActive?: boolean;
  }) {
    this.logger.log('Creating new brand:', brandData.name);
    return await this.carsService.createBrand(brandData);
  }

  @Public()
  @Post('models')
  @Timeout(15000)
  async createModel(@Body() modelData: {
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
  }) {
    this.logger.log('Creating new model:', modelData.name, 'for brand:', modelData.brandId);
    return await this.carsService.createModel(modelData);
  }
}