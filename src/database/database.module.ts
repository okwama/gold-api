import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST') || 'localhost',
        port: configService.get<number>('DB_PORT') || 3306,
        username: configService.get<string>('DB_USERNAME') || 'root',
        password: configService.get<string>('DB_PASSWORD') || '',
        database: configService.get<string>('DB_DATABASE') || 'gold_standard_cars',
        entities: [__dirname + '/../**/*.entity{.ts,.js}'],
        synchronize: false, // Disable synchronization - we're using existing database
        logging: configService.get<boolean>('DB_LOGGING') || false, // Disable logging in production
        autoLoadEntities: true,
        // Connection timeout and retry settings for remote database
        connectTimeout: 30000, // 30 seconds
        acquireTimeout: 30000, // 30 seconds
        timeout: 30000, // 30 seconds
        // Connection pool settings to handle high load and disconnects
        extra: {
          connectionLimit: 15, // Increased pool size
          queueLimit: 50, // Queue up to 50 connection requests
          acquireTimeout: 30000,
          timeout: 30000,
          reconnect: true, // Auto-reconnect on connection loss
          charset: 'utf8mb4',
          // Handle connection resets
          keepAliveInitialDelay: 10000, // 10 seconds
          enableKeepAlive: true,
          // Retry configuration
          retryDelay: 1000, // 1 second delay between retries
          retryDelayMultiplier: 1.5,
          maxRetries: 3,
        },
        // MySQL driver specific options
        options: {
          useUTC: false,
          dateStrings: true,
        },
        // Enable connection pooling and retries
        retryAttempts: 5,
        retryDelay: 3000, // 3 seconds between TypeORM retry attempts
        maxQueryExecutionTime: 25000, // 25 seconds max query time
      }),
      inject: [ConfigService],
    }),
  ],
})
export class DatabaseModule {}
