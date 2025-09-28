export declare class CacheService {
    private readonly logger;
    private cache;
    private readonly DEFAULT_TTL;
    private readonly STATIC_DATA_TTL;
    set<T>(key: string, data: T, ttl?: number): void;
    get<T>(key: string): T | null;
    delete(key: string): boolean;
    clear(): void;
    generateKey(prefix: string, ...params: any[]): string;
    getFeaturedCarsKey(limit: number): string;
    getCategoriesKey(): string;
    getBrandsKey(categoryId?: number): string;
    getModelsKey(brandId?: number): string;
    getCarKey(id: number): string;
    getCarsListKey(filters: any): string;
    getStats(): {
        size: number;
        keys: string[];
        memoryUsage: string;
    };
}
