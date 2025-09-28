import { HttpStatus } from '@nestjs/common';
import { FavoritesService } from './favorites.service';
export declare class FavoritesController {
    private readonly favoritesService;
    private readonly logger;
    constructor(favoritesService: FavoritesService);
    addToFavorites(productId: number, req: any): Promise<{
        statusCode: HttpStatus;
        success: boolean;
        message: string;
    }>;
    removeFromFavorites(productId: number, req: any): Promise<{
        statusCode: HttpStatus;
        success: boolean;
        message: string;
    }>;
    toggleFavorite(productId: number, req: any): Promise<{
        statusCode: HttpStatus;
        success: boolean;
        message: string;
        isFavorite: boolean;
    }>;
    getUserFavorites(req: any, page?: number, limit?: number): Promise<{
        favorites: any[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    getUserFavoriteCount(req: any): Promise<{
        count: number;
        statusCode: HttpStatus;
    }>;
    isFavorite(productId: number, req: any): Promise<{
        isFavorite: boolean;
        statusCode: HttpStatus;
    }>;
    clearUserFavorites(req: any): Promise<{
        statusCode: HttpStatus;
        success: boolean;
        message: string;
    }>;
}
