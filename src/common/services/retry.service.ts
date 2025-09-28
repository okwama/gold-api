import { Injectable, Logger } from '@nestjs/common';

export interface RetryConfig {
  maxAttempts: number;
  delay: number;
  backoffMultiplier?: number;
  maxDelay?: number;
}

@Injectable()
export class RetryService {
  private readonly logger = new Logger(RetryService.name);

  private readonly defaultConfig: RetryConfig = {
    maxAttempts: 3,
    delay: 1000,
    backoffMultiplier: 2,
    maxDelay: 10000,
  };

  async executeWithRetry<T>(
    operation: () => Promise<T>,
    config?: Partial<RetryConfig>,
    operationName?: string
  ): Promise<T> {
    const retryConfig = { ...this.defaultConfig, ...config };
    let lastError: Error;

    for (let attempt = 1; attempt <= retryConfig.maxAttempts; attempt++) {
      try {
        if (attempt > 1) {
          const delay = this.calculateDelay(attempt - 1, retryConfig);
          this.logger.log(`${operationName || 'Operation'} - Retry attempt ${attempt}/${retryConfig.maxAttempts} after ${delay}ms delay`);
          await this.sleep(delay);
        }

        const result = await operation();
        
        if (attempt > 1) {
          this.logger.log(`${operationName || 'Operation'} succeeded on attempt ${attempt}`);
        }
        
        return result;
      } catch (error) {
        lastError = error as Error;
        
        this.logger.warn(`${operationName || 'Operation'} failed on attempt ${attempt}/${retryConfig.maxAttempts}: ${error.message}`);
        
        // Don't retry on certain types of errors
        if (this.isNonRetryableError(error)) {
          this.logger.error(`Non-retryable error encountered: ${error.message}`);
          throw error;
        }

        // If this is the last attempt, throw the error
        if (attempt === retryConfig.maxAttempts) {
          this.logger.error(`${operationName || 'Operation'} failed after ${retryConfig.maxAttempts} attempts`);
          throw lastError;
        }
      }
    }

    throw lastError!;
  }

  private calculateDelay(attempt: number, config: RetryConfig): number {
    let delay = config.delay * Math.pow(config.backoffMultiplier || 2, attempt - 1);
    
    if (config.maxDelay && delay > config.maxDelay) {
      delay = config.maxDelay;
    }
    
    return Math.floor(delay);
  }

  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private isNonRetryableError(error: any): boolean {
    // Don't retry on authentication/authorization errors
    if (error.message?.includes('ER_ACCESS_DENIED_ERROR')) {
      return true;
    }
    
    // Don't retry on validation errors
    if (error.message?.includes('ER_BAD_FIELD_ERROR')) {
      return true;
    }
    
    // Don't retry on syntax errors
    if (error.message?.includes('ER_PARSE_ERROR')) {
      return true;
    }
    
    return false;
  }

  // Convenience methods for common retry scenarios
  async retryDatabaseOperation<T>(
    operation: () => Promise<T>,
    operationName?: string
  ): Promise<T> {
    return this.executeWithRetry(operation, {
      maxAttempts: 3,
      delay: 2000,
      backoffMultiplier: 2,
      maxDelay: 8000,
    }, operationName);
  }

  async retryNetworkOperation<T>(
    operation: () => Promise<T>,
    operationName?: string
  ): Promise<T> {
    return this.executeWithRetry(operation, {
      maxAttempts: 5,
      delay: 1000,
      backoffMultiplier: 1.5,
      maxDelay: 5000,
    }, operationName);
  }
}
