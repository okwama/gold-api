export interface RetryConfig {
    maxAttempts: number;
    delay: number;
    backoffMultiplier?: number;
    maxDelay?: number;
}
export declare class RetryService {
    private readonly logger;
    private readonly defaultConfig;
    executeWithRetry<T>(operation: () => Promise<T>, config?: Partial<RetryConfig>, operationName?: string): Promise<T>;
    private calculateDelay;
    private sleep;
    private isNonRetryableError;
    retryDatabaseOperation<T>(operation: () => Promise<T>, operationName?: string): Promise<T>;
    retryNetworkOperation<T>(operation: () => Promise<T>, operationName?: string): Promise<T>;
}
