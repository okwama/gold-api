import { HealthService } from './health.service';
export declare class HealthController {
    private readonly healthService;
    constructor(healthService: HealthService);
    checkHealth(): Promise<{
        status: string;
        database: {
            status: "healthy" | "unhealthy";
            message: string;
            responseTime?: number;
            error?: string;
        };
        timestamp: string;
    }>;
    checkDatabase(): Promise<{
        health: {
            status: "healthy" | "unhealthy";
            message: string;
            responseTime?: number;
            error?: string;
        };
        info: {
            isConnected: boolean;
            databaseName?: string;
            driver?: string;
            version?: string;
            activeConnections?: number;
        };
        timestamp: string;
    }>;
}
