import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Product } from '../../products/entities/product.entity';

@Entity('car_images')
export class CarImage {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  carId: number;

  @Column({ type: 'varchar', length: 500 })
  imageUrl: string;

  @Column({ 
    type: 'enum', 
    enum: ['exterior', 'interior', '360_exterior', '360_interior', 'engine', 'dashboard', 'trunk', 'wheels', 'other'] 
  })
  imageType: string;

  @Column({ type: 'int', default: 0 })
  imageOrder: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  altText: string;

  @Column({ type: 'boolean', default: false })
  isPrimary: boolean;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  // Relations
  @ManyToOne(() => Product, (product) => product.carImages)
  @JoinColumn({ name: 'carId' })
  product: Product;
}
