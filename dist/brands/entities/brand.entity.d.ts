import { Category } from '../../categories/entities/category.entity';
import { Model } from '../../models/entities/model.entity';
export declare class Brand {
    id: number;
    name: string;
    isActive: boolean;
    categoryId: number;
    logo: string;
    description: string;
    website: string;
    createdAt: Date;
    updatedAt: Date;
    category: Category;
    models: Model[];
}
