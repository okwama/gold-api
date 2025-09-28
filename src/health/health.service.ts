import { Injectable, Logger } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

@Injectable()
export class HealthService {
  private readonly logger = new Logger(HealthService.name);

  constructor(
    @InjectDataSource()
    private dataSource: DataSource,
  ) {}

  async checkDatabaseHealth(): Promise<{
    status: 'healthy' | 'unhealthy';
    message: string;
    responseTime?: number;
    error?: string;
  }> {
    const startTime = Date.now();
    
    try {
      // Simple query to test database connectivity
      await this.dataSource.query('SELECT 1 as health_check');
      
      const responseTime = Date.now() - startTime;
      
      return {
        status: 'healthy',
        message: 'Database connection is healthy',
        responseTime,
      };
    } catch (error) {
      const responseTime = Date.now() - startTime;
      this.logger.error('Database health check failed:', error);
      
      return {
        status: 'unhealthy',
        message: 'Database connection failed',
        responseTime,
        error: error.message,
      };
    }
  }

  async getDatabaseInfo(): Promise<{
    isConnected: boolean;
    databaseName?: string;
    driver?: string;
    version?: string;
    activeConnections?: number;
  }> {
    try {
      const isConnected = this.dataSource.isInitialized;
      
      if (!isConnected) {
        return { isConnected: false };
      }

      // Get database information
      const [versionResult] = await this.dataSource.query('SELECT VERSION() as version');
      const [dbResult] = await this.dataSource.query('SELECT DATABASE() as database_name');
      const [connectionsResult] = await this.dataSource.query(
        'SELECT COUNT(*) as active_connections FROM information_schema.processlist WHERE DB = DATABASE()'
      );

      return {
        isConnected: true,
        databaseName: dbResult.database_name,
        driver: this.dataSource.options.type,
        version: versionResult.version,
        activeConnections: connectionsResult.active_connections,
      };
    } catch (error) {
      this.logger.error('Failed to get database info:', error);
      return {
        isConnected: false,
      };
    }
  }
}
