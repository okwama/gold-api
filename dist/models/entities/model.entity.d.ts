import { Brand } from '../../brands/entities/brand.entity';
import { Category } from '../../categories/entities/category.entity';
export declare class Model {
    id: number;
    name: string;
    description: string;
    image: string;
    isActive: boolean;
    year: number;
    engineType: string;
    transmission: string;
    fuelType: string;
    bodyType: string;
    brandId: number;
    categoryId: number;
    createdAt: Date;
    updatedAt: Date;
    brand: Brand;
    category: Category;
}
