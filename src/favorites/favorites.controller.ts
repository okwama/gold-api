import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Query,
  UseGuards,
  Request,
  Logger,
  ParseIntPipe,
  HttpStatus,
} from '@nestjs/common';
import { FavoritesService } from './favorites.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('favorites')
@UseGuards(JwtAuthGuard)
export class FavoritesController {
  private readonly logger = new Logger(FavoritesController.name);

  constructor(private readonly favoritesService: FavoritesService) {}

  @Post(':productId')
  async addToFavorites(
    @Param('productId', ParseIntPipe) productId: number,
    @Request() req: any,
  ) {
    this.logger.log(`Adding product ${productId} to favorites for user ${req.user.id}`);
    
    const result = await this.favoritesService.addToFavorites(req.user.id, productId);
    
    return {
      ...result,
      statusCode: HttpStatus.CREATED,
    };
  }

  @Delete(':productId')
  async removeFromFavorites(
    @Param('productId', ParseIntPipe) productId: number,
    @Request() req: any,
  ) {
    this.logger.log(`Removing product ${productId} from favorites for user ${req.user.id}`);
    
    const result = await this.favoritesService.removeFromFavorites(req.user.id, productId);
    
    return {
      ...result,
      statusCode: HttpStatus.OK,
    };
  }

  @Post(':productId/toggle')
  async toggleFavorite(
    @Param('productId', ParseIntPipe) productId: number,
    @Request() req: any,
  ) {
    this.logger.log(`Toggling favorite for product ${productId} and user ${req.user.id}`);
    
    const result = await this.favoritesService.toggleFavorite(req.user.id, productId);
    
    return {
      ...result,
      statusCode: HttpStatus.OK,
    };
  }

  @Get()
  async getUserFavorites(
    @Request() req: any,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 20,
  ) {
    this.logger.log(`Fetching favorites for user ${req.user.id}, page ${page}, limit ${limit}`);
    
    return await this.favoritesService.getUserFavorites(req.user.id, page, limit);
  }

  @Get('count')
  async getUserFavoriteCount(@Request() req: any) {
    this.logger.log(`Getting favorite count for user ${req.user.id}`);
    
    const count = await this.favoritesService.getUserFavoriteCount(req.user.id);
    
    return {
      count,
      statusCode: HttpStatus.OK,
    };
  }

  @Get(':productId/status')
  async isFavorite(
    @Param('productId', ParseIntPipe) productId: number,
    @Request() req: any,
  ) {
    this.logger.log(`Checking if product ${productId} is favorite for user ${req.user.id}`);
    
    const isFavorite = await this.favoritesService.isFavorite(req.user.id, productId);
    
    return {
      isFavorite,
      statusCode: HttpStatus.OK,
    };
  }

  @Delete()
  async clearUserFavorites(@Request() req: any) {
    this.logger.log(`Clearing all favorites for user ${req.user.id}`);
    
    const result = await this.favoritesService.clearUserFavorites(req.user.id);
    
    return {
      ...result,
      statusCode: HttpStatus.OK,
    };
  }
}
