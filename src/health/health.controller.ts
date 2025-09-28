import { Controller, Get, HttpStatus, HttpException } from '@nestjs/common';
import { HealthService } from './health.service';

@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  async checkHealth() {
    const dbHealth = await this.healthService.checkDatabaseHealth();
    
    if (dbHealth.status === 'unhealthy') {
      throw new HttpException(
        {
          status: 'unhealthy',
          database: dbHealth,
          timestamp: new Date().toISOString(),
        },
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }

    return {
      status: 'healthy',
      database: dbHealth,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('database')
  async checkDatabase() {
    const dbHealth = await this.healthService.checkDatabaseHealth();
    const dbInfo = await this.healthService.getDatabaseInfo();
    
    return {
      health: dbHealth,
      info: dbInfo,
      timestamp: new Date().toISOString(),
    };
  }
}
