import { Repository } from 'typeorm';
import { UserFavorite } from './entities/user-favorite.entity';
import { Product } from '../products/entities/product.entity';
import { User } from '../auth/entities/user.entity';
export declare class FavoritesService {
    private userFavoriteRepository;
    private productRepository;
    private userRepository;
    private readonly logger;
    constructor(userFavoriteRepository: Repository<UserFavorite>, productRepository: Repository<Product>, userRepository: Repository<User>);
    addToFavorites(userId: number, productId: number): Promise<{
        success: boolean;
        message: string;
    }>;
    removeFromFavorites(userId: number, productId: number): Promise<{
        success: boolean;
        message: string;
    }>;
    toggleFavorite(userId: number, productId: number): Promise<{
        success: boolean;
        message: string;
        isFavorite: boolean;
    }>;
    getUserFavorites(userId: number, page?: number, limit?: number): Promise<{
        favorites: any[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    isFavorite(userId: number, productId: number): Promise<boolean>;
    getUserFavoriteCount(userId: number): Promise<number>;
    getProductFavoritesCount(productId: number): Promise<number>;
    private updateProductFavoritesCount;
    clearUserFavorites(userId: number): Promise<{
        success: boolean;
        message: string;
    }>;
}
