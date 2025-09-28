import { Injectable, Logger } from '@nestjs/common';

interface CacheItem<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

@Injectable()
export class CacheService {
  private readonly logger = new Logger(CacheService.name);
  private cache = new Map<string, CacheItem<any>>();

  // Default TTL: 5 minutes for most data, 1 hour for static data
  private readonly DEFAULT_TTL = 5 * 60 * 1000; // 5 minutes
  private readonly STATIC_DATA_TTL = 60 * 60 * 1000; // 1 hour

  set<T>(key: string, data: T, ttl?: number): void {
    const cacheTTL = ttl || this.DEFAULT_TTL;
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl: cacheTTL,
    });
    
    this.logger.debug(`Cached data for key: ${key} with TTL: ${cacheTTL}ms`);
  }

  get<T>(key: string): T | null {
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

  delete(key: string): boolean {
    const deleted = this.cache.delete(key);
    if (deleted) {
      this.logger.debug(`Deleted cache for key: ${key}`);
    }
    return deleted;
  }

  clear(): void {
    this.cache.clear();
    this.logger.debug('Cache cleared');
  }

  // Utility methods for common cache keys
  generateKey(prefix: string, ...params: any[]): string {
    return `${prefix}:${params.join(':')}`;
  }

  // Cache keys for different data types
  getFeaturedCarsKey(limit: number): string {
    return this.generateKey('featured_cars', limit.toString());
  }

  getCategoriesKey(): string {
    return this.generateKey('categories');
  }

  getBrandsKey(categoryId?: number): string {
    return this.generateKey('brands', categoryId?.toString() || 'all');
  }

  getModelsKey(brandId?: number): string {
    return this.generateKey('models', brandId?.toString() || 'all');
  }

  getCarKey(id: number): string {
    return this.generateKey('car', id.toString());
  }

  getCarsListKey(filters: any): string {
    const filterString = Object.entries(filters)
      .filter(([_, value]) => value !== undefined && value !== null && value !== '')
      .map(([key, value]) => `${key}=${value}`)
      .join('&');
    return this.generateKey('cars_list', filterString);
  }

  // Get cache statistics
  getStats(): {
    size: number;
    keys: string[];
    memoryUsage: string;
  } {
    const keys = Array.from(this.cache.keys());
    const size = this.cache.size;
    
    // Estimate memory usage (rough calculation)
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
}
