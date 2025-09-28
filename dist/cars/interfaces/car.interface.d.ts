export interface Car {
    id: string;
    variantId: number;
    make: string;
    model: string;
    variant?: string;
    year: number;
    price: number;
    currency: string;
    mileage: number;
    location: string;
    image: string;
    condition: 'new' | 'used';
    fuelType: string;
    transmission: string;
    color?: string;
    description?: string;
    stockType: 'local' | 'international';
    country?: string;
    importStatus?: 'available' | 'pending' | 'in-transit';
    exteriorImages?: string[];
    interiorImages?: string[];
    exterior360?: string;
    interior360?: string;
    features?: string[];
    contact_name?: string;
    contact_phone?: string;
    contact_email?: string;
    created_at?: string;
    is_featured?: boolean;
}
export interface CarWithConvertedPrice extends Car {
    convertedPrice?: number;
    originalPrice: number;
    originalCurrency: string;
    displayCurrency: string;
    exchangeRate?: number;
    lastUpdated: Date;
}
export interface CarSearchResult {
    cars: CarWithConvertedPrice[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
}
export interface CarStats {
    totalCars: number;
    totalValue: number;
    averagePrice: number;
    currency: string;
    byCondition: {
        new: number;
        used: number;
    };
    byStockType: {
        local: number;
        international: number;
    };
    byMake: Record<string, number>;
}
