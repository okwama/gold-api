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
var FavoritesService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.FavoritesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_favorite_entity_1 = require("./entities/user-favorite.entity");
const product_entity_1 = require("../products/entities/product.entity");
const user_entity_1 = require("../auth/entities/user.entity");
let FavoritesService = FavoritesService_1 = class FavoritesService {
    userFavoriteRepository;
    productRepository;
    userRepository;
    logger = new common_1.Logger(FavoritesService_1.name);
    constructor(userFavoriteRepository, productRepository, userRepository) {
        this.userFavoriteRepository = userFavoriteRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }
    async addToFavorites(userId, productId) {
        this.logger.log(`Adding product ${productId} to favorites for user ${userId}`);
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        const product = await this.productRepository.findOne({
            where: { id: productId, isActive: true }
        });
        if (!product) {
            throw new common_1.NotFoundException('Product not found');
        }
        const existingFavorite = await this.userFavoriteRepository.findOne({
            where: { userId, productId }
        });
        if (existingFavorite) {
            throw new common_1.ConflictException('Product is already in favorites');
        }
        const favorite = this.userFavoriteRepository.create({
            userId,
            productId,
        });
        await this.userFavoriteRepository.save(favorite);
        await this.updateProductFavoritesCount(productId);
        this.logger.log(`Successfully added product ${productId} to favorites for user ${userId}`);
        return {
            success: true,
            message: 'Product added to favorites successfully'
        };
    }
    async removeFromFavorites(userId, productId) {
        this.logger.log(`Removing product ${productId} from favorites for user ${userId}`);
        const favorite = await this.userFavoriteRepository.findOne({
            where: { userId, productId }
        });
        if (!favorite) {
            throw new common_1.NotFoundException('Product not found in favorites');
        }
        await this.userFavoriteRepository.remove(favorite);
        await this.updateProductFavoritesCount(productId);
        this.logger.log(`Successfully removed product ${productId} from favorites for user ${userId}`);
        return {
            success: true,
            message: 'Product removed from favorites successfully'
        };
    }
    async toggleFavorite(userId, productId) {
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
        }
        else {
            await this.addToFavorites(userId, productId);
            return {
                success: true,
                message: 'Product added to favorites',
                isFavorite: true
            };
        }
    }
    async getUserFavorites(userId, page = 1, limit = 20) {
        this.logger.log(`Fetching favorites for user ${userId}, page ${page}, limit ${limit}`);
        const skip = (page - 1) * limit;
        const [favorites, total] = await this.userFavoriteRepository.findAndCount({
            where: { userId },
            relations: ['product', 'product.category', 'product.brandRelation', 'product.modelRelation', 'product.carImages'],
            order: { createdAt: 'DESC' },
            skip,
            take: limit,
        });
        const favoriteCars = favorites.map(favorite => {
            const product = favorite.product;
            const images = product.carImages
                ?.sort((a, b) => a.imageOrder - b.imageOrder)
                .map(img => img.imageUrl) || [];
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
    async isFavorite(userId, productId) {
        const favorite = await this.userFavoriteRepository.findOne({
            where: { userId, productId }
        });
        return !!favorite;
    }
    async getUserFavoriteCount(userId) {
        return await this.userFavoriteRepository.count({
            where: { userId }
        });
    }
    async getProductFavoritesCount(productId) {
        return await this.userFavoriteRepository.count({
            where: { productId }
        });
    }
    async updateProductFavoritesCount(productId) {
        const count = await this.getProductFavoritesCount(productId);
        await this.productRepository.update(productId, { favorites_count: count });
    }
    async clearUserFavorites(userId) {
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
};
exports.FavoritesService = FavoritesService;
exports.FavoritesService = FavoritesService = FavoritesService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_favorite_entity_1.UserFavorite)),
    __param(1, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __param(2, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], FavoritesService);
//# sourceMappingURL=favorites.service.js.map