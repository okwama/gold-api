export declare enum CircuitState {
    CLOSED = "CLOSED",
    OPEN = "OPEN",
    HALF_OPEN = "HALF_OPEN"
}
interface CircuitBreakerConfig {
    failureThreshold: number;
    timeout: number;
    retryTimeout: number;
}
export declare class CircuitBreakerService {
    private readonly logger;
    private circuits;
    private readonly defaultConfig;
    execute<T>(key: string, operation: () => Promise<T>, fallback?: () => T | Promise<T>, config?: Partial<CircuitBreakerConfig>): Promise<T>;
    private getOrCreateCircuit;
    private getDefaultFallback;
    getCircuitState(key: string): CircuitState | null;
    getCircuitStats(): Record<string, any>;
    resetCircuit(key: string): void;
}
export {};
