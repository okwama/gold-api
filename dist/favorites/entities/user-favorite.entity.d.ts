import { User } from '../../auth/entities/user.entity';
import { Product } from '../../products/entities/product.entity';
export declare class UserFavorite {
    id: number;
    userId: number;
    productId: number;
    createdAt: Date;
    updatedAt: Date;
    user: User;
    product: Product;
}
