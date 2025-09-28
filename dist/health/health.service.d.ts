import { DataSource } from 'typeorm';
export declare class HealthService {
    private dataSource;
    private readonly logger;
    constructor(dataSource: DataSource);
    checkDatabaseHealth(): Promise<{
        status: 'healthy' | 'unhealthy';
        message: string;
        responseTime?: number;
        error?: string;
    }>;
    getDatabaseInfo(): Promise<{
        isConnected: boolean;
        databaseName?: string;
        driver?: string;
        version?: string;
        activeConnections?: number;
    }>;
}
