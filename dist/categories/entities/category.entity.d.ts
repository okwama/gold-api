import { Brand } from '../../brands/entities/brand.entity';
import { Model } from '../../models/entities/model.entity';
export declare class Category {
    id: number;
    name: string;
    isActive: boolean;
    description: string;
    image: string;
    createdAt: Date;
    updatedAt: Date;
    brands: Brand[];
    models: Model[];
}
