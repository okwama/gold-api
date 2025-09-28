import { Injectable, Logger, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserFavorite } from './entities/user-favorite.entity';
import { Product } from '../products/entities/product.entity';
import { User } from '../auth/entities/user.entity';

@Injectable()
export class FavoritesService {
  private readonly logger = new Logger(FavoritesService.name);

  constructor(
    @InjectRepository(UserFavorite)
    private userFavoriteRepository: Repository<UserFavorite>,
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async addToFavorites(userId: number, productId: number): Promise<{ success: boolean; message: string }> {
    this.logger.log(`Adding product ${productId} to favorites for user ${userId}`);

    // Check if user exists
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Check if product exists
    const product = await this.productRepository.findOne({ 
      where: { id: productId, isActive: true } 
    });
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    // Check if already in favorites
    const existingFavorite = await this.userFavoriteRepository.findOne({
      where: { userId, productId }
    });

    if (existingFavorite) {
      throw new ConflictException('Product is already in favorites');
    }

    // Add to favorites
    const favorite = this.userFavoriteRepository.create({
      userId,
      productId,
    });

    await this.userFavoriteRepository.save(favorite);

    // Update product favorites count
    await this.updateProductFavoritesCount(productId);

    this.logger.log(`Successfully added product ${productId} to favorites for user ${userId}`);
    
    return {
      success: true,
      message: 'Product added to favorites successfully'
    };
  }

  async removeFromFavorites(userId: number, productId: number): Promise<{ success: boolean; message: string }> {
    this.logger.log(`Removing product ${productId} from favorites for user ${userId}`);

    const favorite = await this.userFavoriteRepository.findOne({
      where: { userId, productId }
    });

    if (!favorite) {
      throw new NotFoundException('Product not found in favorites');
    }

    await this.userFavoriteRepository.remove(favorite);

    // Update product favorites count
    await this.updateProductFavoritesCount(productId);

    this.logger.log(`Successfully removed product ${productId} from favorites for user ${userId}`);
    
    return {
      success: true,
      message: 'Product removed from favorites successfully'
    };
  }

  async toggleFavorite(userId: number, productId: number): Promise<{ success: boolean; message: string; isFavorite: boolean }> {
    this.logger.log(`Toggling favorite for product ${productId} and user ${userId}`);

    const existingFavorite = await this.userFavoriteRepository.findOne({
      where: { userId, productId }
    });

    if (existingFavorite) {
      await this.removeFromFavorites(userId, productId);
      return {
        success: true,
        message: 'Product removed from favorites',
        isFavorite: false
      };
    } else {
      await this.addToFavorites(userId, productId);
      return {
        success: true,
        message: 'Product added to favorites',
        isFavorite: true
      };
    }
  }

  async getUserFavorites(userId: number, page: number = 1, limit: number = 20): Promise<{
    favorites: any[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  }> {
    this.logger.log(`Fetching favorites for user ${userId}, page ${page}, limit ${limit}`);

    const skip = (page - 1) * limit;

    const [favorites, total] = await this.userFavoriteRepository.findAndCount({
      where: { userId },
      relations: ['product', 'product.category', 'product.brandRelation', 'product.modelRelation', 'product.carImages'],
      order: { createdAt: 'DESC' },
      skip,
      take: limit,
    });

    // Map favorites to car response format
    const favoriteCars = favorites.map(favorite => {
      const product = favorite.product;
      const images = product.carImages
        ?.sort((a, b) => a.imageOrder - b.imageOrder)
        .map(img => img.imageUrl) || [];
      
      // Fallback to product.image if no car images
      if (images.length === 0 && product.image) {
        images.push(product.image);
      }

      return {
        id: product.id,
        name: product.name,
        description: product.description || '',
        price: product.price,
        originalPrice: product.originalPrice,
        year: product.year,
        brand: product.brandRelation?.name || 'Unknown',
        model: product.modelRelation?.name || product.model || 'Unknown',
        category: product.category?.name || 'Unknown',
        images,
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
        registration_number: product.registration_number,
        views_count: product.views_count,
        favorites_count: product.favorites_count,
        favoritedAt: favorite.createdAt.toISOString(),
      };
    });

    return {
      favorites: favoriteCars,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async isFavorite(userId: number, productId: number): Promise<boolean> {
    const favorite = await this.userFavoriteRepository.findOne({
      where: { userId, productId }
    });
    return !!favorite;
  }

  async getUserFavoriteCount(userId: number): Promise<number> {
    return await this.userFavoriteRepository.count({
      where: { userId }
    });
  }

  async getProductFavoritesCount(productId: number): Promise<number> {
    return await this.userFavoriteRepository.count({
      where: { productId }
    });
  }

  private async updateProductFavoritesCount(productId: number): Promise<void> {
    const count = await this.getProductFavoritesCount(productId);
    await this.productRepository.update(productId, { favorites_count: count });
  }

  async clearUserFavorites(userId: number): Promise<{ success: boolean; message: string }> {
    this.logger.log(`Clearing all favorites for user ${userId}`);

    const favorites = await this.userFavoriteRepository.find({
      where: { userId }
    });

    if (favorites.length === 0) {
      return {
        success: true,
        message: 'No favorites to clear'
      };
    }

    await this.userFavoriteRepository.remove(favorites);

    // Update favorites count for all affected products
    const productIds = favorites.map(f => f.productId);
    for (const productId of productIds) {
      await this.updateProductFavoritesCount(productId);
    }

    this.logger.log(`Successfully cleared ${favorites.length} favorites for user ${userId}`);
    
    return {
      success: true,
      message: `Cleared ${favorites.length} favorites successfully`
    };
  }
}
