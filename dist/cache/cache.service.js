"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var CacheService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CacheService = void 0;
const common_1 = require("@nestjs/common");
let CacheService = CacheService_1 = class CacheService {
    logger = new common_1.Logger(CacheService_1.name);
    cache = new Map();
    DEFAULT_TTL = 5 * 60 * 1000;
    STATIC_DATA_TTL = 60 * 60 * 1000;
    set(key, data, ttl) {
        const cacheTTL = ttl || this.DEFAULT_TTL;
        this.cache.set(key, {
            data,
            timestamp: Date.now(),
            ttl: cacheTTL,
        });
        this.logger.debug(`Cached data for key: ${key} with TTL: ${cacheTTL}ms`);
    }
    get(key) {
        const item = this.cache.get(key);
        if (!item) {
            return null;
        }
        const now = Date.now();
        const isExpired = now - item.timestamp > item.ttl;
        if (isExpired) {
            this.cache.delete(key);
            this.logger.debug(`Cache expired for key: ${key}`);
            return null;
        }
        this.logger.debug(`Cache hit for key: ${key}`);
        return item.data;
    }
    delete(key) {
        const deleted = this.cache.delete(key);
        if (deleted) {
            this.logger.debug(`Deleted cache for key: ${key}`);
        }
        return deleted;
    }
    clear() {
        this.cache.clear();
        this.logger.debug('Cache cleared');
    }
    generateKey(prefix, ...params) {
        return `${prefix}:${params.join(':')}`;
    }
    getFeaturedCarsKey(limit) {
        return this.generateKey('featured_cars', limit.toString());
    }
    getCategoriesKey() {
        return this.generateKey('categories');
    }
    getBrandsKey(categoryId) {
        return this.generateKey('brands', categoryId?.toString() || 'all');
    }
    getModelsKey(brandId) {
        return this.generateKey('models', brandId?.toString() || 'all');
    }
    getCarKey(id) {
        return this.generateKey('car', id.toString());
    }
    getCarsListKey(filters) {
        const filterString = Object.entries(filters)
            .filter(([_, value]) => value !== undefined && value !== null && value !== '')
            .map(([key, value]) => `${key}=${value}`)
            .join('&');
        return this.generateKey('cars_list', filterString);
    }
    getStats() {
        const keys = Array.from(this.cache.keys());
        const size = this.cache.size;
        const estimatedMemory = keys.reduce((total, key) => {
            const item = this.cache.get(key);
            return total + key.length + JSON.stringify(item?.data || {}).length;
        }, 0);
        return {
            size,
            keys,
            memoryUsage: `${(estimatedMemory / 1024).toFixed(2)} KB`,
        };
    }
};
exports.CacheService = CacheService;
exports.CacheService = CacheService = CacheService_1 = __decorate([
    (0, common_1.Injectable)()
], CacheService);
//# sourceMappingURL=cache.service.js.map