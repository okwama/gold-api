import { Product } from '../../products/entities/product.entity';
export declare class CarImage {
    id: number;
    carId: number;
    imageUrl: string;
    imageType: string;
    imageOrder: number;
    altText: string;
    isPrimary: boolean;
    isActive: boolean;
    createdAt: Date;
    product: Product;
}
