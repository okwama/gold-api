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
var FavoritesController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.FavoritesController = void 0;
const common_1 = require("@nestjs/common");
const favorites_service_1 = require("./favorites.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
let FavoritesController = FavoritesController_1 = class FavoritesController {
    favoritesService;
    logger = new common_1.Logger(FavoritesController_1.name);
    constructor(favoritesService) {
        this.favoritesService = favoritesService;
    }
    async addToFavorites(productId, req) {
        this.logger.log(`Adding product ${productId} to favorites for user ${req.user.id}`);
        const result = await this.favoritesService.addToFavorites(req.user.id, productId);
        return {
            ...result,
            statusCode: common_1.HttpStatus.CREATED,
        };
    }
    async removeFromFavorites(productId, req) {
        this.logger.log(`Removing product ${productId} from favorites for user ${req.user.id}`);
        const result = await this.favoritesService.removeFromFavorites(req.user.id, productId);
        return {
            ...result,
            statusCode: common_1.HttpStatus.OK,
        };
    }
    async toggleFavorite(productId, req) {
        this.logger.log(`Toggling favorite for product ${productId} and user ${req.user.id}`);
        const result = await this.favoritesService.toggleFavorite(req.user.id, productId);
        return {
            ...result,
            statusCode: common_1.HttpStatus.OK,
        };
    }
    async getUserFavorites(req, page = 1, limit = 20) {
        this.logger.log(`Fetching favorites for user ${req.user.id}, page ${page}, limit ${limit}`);
        return await this.favoritesService.getUserFavorites(req.user.id, page, limit);
    }
    async getUserFavoriteCount(req) {
        this.logger.log(`Getting favorite count for user ${req.user.id}`);
        const count = await this.favoritesService.getUserFavoriteCount(req.user.id);
        return {
            count,
            statusCode: common_1.HttpStatus.OK,
        };
    }
    async isFavorite(productId, req) {
        this.logger.log(`Checking if product ${productId} is favorite for user ${req.user.id}`);
        const isFavorite = await this.favoritesService.isFavorite(req.user.id, productId);
        return {
            isFavorite,
            statusCode: common_1.HttpStatus.OK,
        };
    }
    async clearUserFavorites(req) {
        this.logger.log(`Clearing all favorites for user ${req.user.id}`);
        const result = await this.favoritesService.clearUserFavorites(req.user.id);
        return {
            ...result,
            statusCode: common_1.HttpStatus.OK,
        };
    }
};
exports.FavoritesController = FavoritesController;
__decorate([
    (0, common_1.Post)(':productId'),
    __param(0, (0, common_1.Param)('productId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], FavoritesController.prototype, "addToFavorites", null);
__decorate([
    (0, common_1.Delete)(':productId'),
    __param(0, (0, common_1.Param)('productId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], FavoritesController.prototype, "removeFromFavorites", null);
__decorate([
    (0, common_1.Post)(':productId/toggle'),
    __param(0, (0, common_1.Param)('productId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], FavoritesController.prototype, "toggleFavorite", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number, Number]),
    __metadata("design:returntype", Promise)
], FavoritesController.prototype, "getUserFavorites", null);
__decorate([
    (0, common_1.Get)('count'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FavoritesController.prototype, "getUserFavoriteCount", null);
__decorate([
    (0, common_1.Get)(':productId/status'),
    __param(0, (0, common_1.Param)('productId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], FavoritesController.prototype, "isFavorite", null);
__decorate([
    (0, common_1.Delete)(),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FavoritesController.prototype, "clearUserFavorites", null);
exports.FavoritesController = FavoritesController = FavoritesController_1 = __decorate([
    (0, common_1.Controller)('favorites'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [favorites_service_1.FavoritesService])
], FavoritesController);
//# sourceMappingURL=favorites.controller.js.map