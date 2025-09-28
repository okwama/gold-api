import { Injectable, Logger } from '@nestjs/common';

export enum CircuitState {
  CLOSED = 'CLOSED',     // Normal operation
  OPEN = 'OPEN',         // Circuit is open, failing fast
  HALF_OPEN = 'HALF_OPEN' // Testing if service is back
}

interface CircuitBreakerConfig {
  failureThreshold: number;    // Number of failures before opening circuit
  timeout: number;            // Time to wait before trying again (ms)
  retryTimeout: number;       // Time to wait in half-open state (ms)
}

@Injectable()
export class CircuitBreakerService {
  private readonly logger = new Logger(CircuitBreakerService.name);
  private circuits = new Map<string, {
    state: CircuitState;
    failures: number;
    lastFailureTime: number;
    config: CircuitBreakerConfig;
  }>();

  private readonly defaultConfig: CircuitBreakerConfig = {
    failureThreshold: 5,
    timeout: 60000,      // 1 minute
    retryTimeout: 30000, // 30 seconds
  };

  async execute<T>(
    key: string,
    operation: () => Promise<T>,
    fallback?: () => T | Promise<T>,
    config?: Partial<CircuitBreakerConfig>
  ): Promise<T> {
    const circuitConfig = { ...this.defaultConfig, ...config };
    const circuit = this.getOrCreateCircuit(key, circuitConfig);

    // Check if circuit is open
    if (circuit.state === CircuitState.OPEN) {
      const timeSinceLastFailure = Date.now() - circuit.lastFailureTime;
      if (timeSinceLastFailure < circuit.config.timeout) {
        this.logger.warn(`Circuit breaker is OPEN for ${key}, using fallback`);
        return fallback ? await fallback() : this.getDefaultFallback();
      } else {
        // Move to half-open state
        circuit.state = CircuitState.HALF_OPEN;
        this.logger.log(`Circuit breaker moved to HALF_OPEN for ${key}`);
      }
    }

    try {
      const result = await operation();
      
      // Success - reset circuit
      if (circuit.state === CircuitState.HALF_OPEN) {
        circuit.state = CircuitState.CLOSED;
        circuit.failures = 0;
        this.logger.log(`Circuit breaker reset to CLOSED for ${key}`);
      }
      
      return result;
    } catch (error) {
      circuit.failures++;
      circuit.lastFailureTime = Date.now();

      this.logger.error(`Circuit breaker failure for ${key}: ${error.message}`, {
        failures: circuit.failures,
        threshold: circuit.config.failureThreshold,
      });

      // Check if we should open the circuit
      if (circuit.failures >= circuit.config.failureThreshold) {
        circuit.state = CircuitState.OPEN;
        this.logger.warn(`Circuit breaker opened for ${key} after ${circuit.failures} failures`);
      }

      // Use fallback if available
      if (fallback) {
        this.logger.log(`Using fallback for ${key}`);
        return await fallback();
      }

      throw error;
    }
  }

  private getOrCreateCircuit(key: string, config: CircuitBreakerConfig) {
    if (!this.circuits.has(key)) {
      this.circuits.set(key, {
        state: CircuitState.CLOSED,
        failures: 0,
        lastFailureTime: 0,
        config,
      });
    }
    return this.circuits.get(key)!;
  }

  private getDefaultFallback(): any {
    return {
      error: 'Service temporarily unavailable',
      message: 'Please try again later',
      timestamp: new Date().toISOString(),
    };
  }

  getCircuitState(key: string): CircuitState | null {
    const circuit = this.circuits.get(key);
    return circuit ? circuit.state : null;
  }

  getCircuitStats(): Record<string, any> {
    const stats: Record<string, any> = {};
    this.circuits.forEach((circuit, key) => {
      stats[key] = {
        state: circuit.state,
        failures: circuit.failures,
        lastFailureTime: new Date(circuit.lastFailureTime).toISOString(),
        config: circuit.config,
      };
    });
    return stats;
  }

  resetCircuit(key: string): void {
    const circuit = this.circuits.get(key);
    if (circuit) {
      circuit.state = CircuitState.CLOSED;
      circuit.failures = 0;
      circuit.lastFailureTime = 0;
      this.logger.log(`Circuit breaker manually reset for ${key}`);
    }
  }
}
