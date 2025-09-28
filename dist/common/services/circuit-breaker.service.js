"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var CircuitBreakerService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CircuitBreakerService = exports.CircuitState = void 0;
const common_1 = require("@nestjs/common");
var CircuitState;
(function (CircuitState) {
    CircuitState["CLOSED"] = "CLOSED";
    CircuitState["OPEN"] = "OPEN";
    CircuitState["HALF_OPEN"] = "HALF_OPEN";
})(CircuitState || (exports.CircuitState = CircuitState = {}));
let CircuitBreakerService = CircuitBreakerService_1 = class CircuitBreakerService {
    logger = new common_1.Logger(CircuitBreakerService_1.name);
    circuits = new Map();
    defaultConfig = {
        failureThreshold: 5,
        timeout: 60000,
        retryTimeout: 30000,
    };
    async execute(key, operation, fallback, config) {
        const circuitConfig = { ...this.defaultConfig, ...config };
        const circuit = this.getOrCreateCircuit(key, circuitConfig);
        if (circuit.state === CircuitState.OPEN) {
            const timeSinceLastFailure = Date.now() - circuit.lastFailureTime;
            if (timeSinceLastFailure < circuit.config.timeout) {
                this.logger.warn(`Circuit breaker is OPEN for ${key}, using fallback`);
                return fallback ? await fallback() : this.getDefaultFallback();
            }
            else {
                circuit.state = CircuitState.HALF_OPEN;
                this.logger.log(`Circuit breaker moved to HALF_OPEN for ${key}`);
            }
        }
        try {
            const result = await operation();
            if (circuit.state === CircuitState.HALF_OPEN) {
                circuit.state = CircuitState.CLOSED;
                circuit.failures = 0;
                this.logger.log(`Circuit breaker reset to CLOSED for ${key}`);
            }
            return result;
        }
        catch (error) {
            circuit.failures++;
            circuit.lastFailureTime = Date.now();
            this.logger.error(`Circuit breaker failure for ${key}: ${error.message}`, {
                failures: circuit.failures,
                threshold: circuit.config.failureThreshold,
            });
            if (circuit.failures >= circuit.config.failureThreshold) {
                circuit.state = CircuitState.OPEN;
                this.logger.warn(`Circuit breaker opened for ${key} after ${circuit.failures} failures`);
            }
            if (fallback) {
                this.logger.log(`Using fallback for ${key}`);
                return await fallback();
            }
            throw error;
        }
    }
    getOrCreateCircuit(key, config) {
        if (!this.circuits.has(key)) {
            this.circuits.set(key, {
                state: CircuitState.CLOSED,
                failures: 0,
                lastFailureTime: 0,
                config,
            });
        }
        return this.circuits.get(key);
    }
    getDefaultFallback() {
        return {
            error: 'Service temporarily unavailable',
            message: 'Please try again later',
            timestamp: new Date().toISOString(),
        };
    }
    getCircuitState(key) {
        const circuit = this.circuits.get(key);
        return circuit ? circuit.state : null;
    }
    getCircuitStats() {
        const stats = {};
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
    resetCircuit(key) {
        const circuit = this.circuits.get(key);
        if (circuit) {
            circuit.state = CircuitState.CLOSED;
            circuit.failures = 0;
            circuit.lastFailureTime = 0;
            this.logger.log(`Circuit breaker manually reset for ${key}`);
        }
    }
};
exports.CircuitBreakerService = CircuitBreakerService;
exports.CircuitBreakerService = CircuitBreakerService = CircuitBreakerService_1 = __decorate([
    (0, common_1.Injectable)()
], CircuitBreakerService);
//# sourceMappingURL=circuit-breaker.service.js.map