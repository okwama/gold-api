import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './products/entities/product.entity';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CurrencyModule } from './currency/currency.module';
import { CarsModule } from './cars/cars.module';
import { AuthModule } from './auth/auth.module';
import { DatabaseModule } from './database/database.module';
import { FinancingModule } from './financing/financing.module';
import { HealthModule } from './health/health.module';
import { FavoritesModule } from './favorites/favorites.module';
import { ImportRequestsModule } from './import-requests/import-requests.module';
import { DatabaseExceptionFilter } from './common/filters/database-exception.filter';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    DatabaseModule,
    CurrencyModule,
    CarsModule,
    AuthModule,
    FinancingModule,
    HealthModule,
    FavoritesModule,
    ImportRequestsModule,
    // Make Product repository available for AppController (sitemap)
    TypeOrmModule.forFeature([Product]),
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_FILTER,
      useClass: DatabaseExceptionFilter,
    },
    {
      provide: APP_FILTER,
      useClass: GlobalExceptionFilter,
    },
  ],
})
export class AppModule {}
