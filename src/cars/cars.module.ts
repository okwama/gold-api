import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarsController } from './cars.controller';
import { CarsService } from './cars.service';
import { Product } from '../products/entities/product.entity';
import { Brand } from '../brands/entities/brand.entity';
import { Model } from '../models/entities/model.entity';
import { Category } from '../categories/entities/category.entity';
import { CarImage } from '../car-images/entities/car-image.entity';
import { CacheModule } from '../cache/cache.module';
import { CircuitBreakerService } from '../common/services/circuit-breaker.service';
import { RetryService } from '../common/services/retry.service';
import { FavoritesModule } from '../favorites/favorites.module';
import { CloudinaryModule } from '../cloudinary/cloudinary.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Product,
      Brand,
      Model,
      Category,
      CarImage,
    ]),
    CacheModule,
    FavoritesModule,
    CloudinaryModule,
  ],
  controllers: [CarsController],
  providers: [CarsService, CircuitBreakerService, RetryService],
  exports: [CarsService],
})
export class CarsModule {}