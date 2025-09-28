import { Product } from '../../products/entities/product.entity';
import { User } from '../../auth/entities/user.entity';
export declare class Appointment {
    id: number;
    productId: number;
    userId: number;
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    customerNotes: string;
    appointmentType: 'test_drive' | 'inspection' | 'viewing' | 'delivery' | 'pickup' | 'consultation';
    appointmentDate: Date;
    appointmentDuration: number;
    status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled' | 'no_show';
    confirmedAt: Date;
    completedAt: Date;
    salesRepId: number;
    location: string;
    specialRequests: string;
    internalNotes: string;
    createdAt: Date;
    updatedAt: Date;
    product: Product;
    user: User;
}
