import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Category } from '../../categories/entities/category.entity';
import { Brand } from '../../brands/entities/brand.entity';
import { Model } from '../../models/entities/model.entity';
import { Variant } from '../../variants/entities/variant.entity';
import { CarImage } from '../../car-images/entities/car-image.entity';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  originalPrice: number;

  @Column({ type: 'int', default: 0 })
  stock: number;


  @Column({ type: 'varchar', length: 255, nullable: true })
  origin: string;

  @Column({ type: 'int', default: 0 })
  reviewCount: number;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column({ 
    type: 'enum', 
    enum: ['available', 'reserved', 'sold', 'on_hold', 'in_transit'],
    default: 'available'
  })
  stockStatus: 'available' | 'reserved' | 'sold' | 'on_hold' | 'in_transit';

  @Column({ type: 'int', default: 1 })
  unitsAvailable: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  showroomLocation: string;

  @Column({ type: 'datetime', nullable: true })
  reservedUntil: Date;

  @Column({ type: 'timestamp', nullable: true })
  lastPriceUpdate: Date;

  @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true })
  minPrice: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true })
  maxPrice: number;

  @Column({ type: 'boolean', default: true })
  negotiable: boolean;

  @Column({ 
    type: 'enum', 
    enum: ['fixed', 'negotiable', 'auction', 'quote_only'],
    default: 'negotiable'
  })
  priceType: 'fixed' | 'negotiable' | 'auction' | 'quote_only';

  @Column({ type: 'boolean', default: false })
  isFeatured: boolean;

  // @Column({ type: 'boolean', default: false })
  // requiresAgeVerification: boolean; // This field doesn't exist in the database

  @Column({ type: 'int' })
  categoryId: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  image: string;

  @Column({ type: 'int' })
  year: number;

  @Column({ type: 'int', default: 0 })
  rating: number;

  @Column({ type: 'json', nullable: true })
  images: string[];

  @Column({ type: 'json', nullable: true })
  tags: string[];

  @Column({ type: 'int', nullable: true })
  subcategoryId: number;

  @Column({ type: 'int', nullable: true })
  brandId: number;

  @Column({ type: 'varchar', length: 100 })
  model: string;

  @Column({ type: 'int' })
  modelId: number;

  @Column({ type: 'int', nullable: true })
  variantId: number;

  @Column({ 
    type: 'enum', 
    enum: ['local', 'international'], 
    default: 'local',
    comment: 'Stock location'
  })
  stock_location: 'local' | 'international';

  @Column({ 
    type: 'enum', 
    enum: ['available', 'pending', 'in-transit', 'clearing'], 
    default: 'available',
    comment: 'Import status for international cars'
  })
  import_status: 'available' | 'pending' | 'in-transit' | 'clearing';

  @Column({ 
    type: 'enum', 
    enum: ['new', 'used', 'certified'], 
    default: 'new',
    comment: 'Car condition'
  })
  car_condition: 'new' | 'used' | 'certified';

  @Column({ type: 'int', nullable: true, comment: 'Mileage for used cars' })
  mileage: number;

  @Column({ type: 'varchar', length: 100, nullable: true, comment: 'Car color' })
  color: string;

  @Column({ type: 'varchar', length: 100, nullable: true, comment: 'Interior color' })
  interior_color: string;

  @Column({ type: 'varchar', length: 17, nullable: true, comment: 'Vehicle Identification Number' })
  vin_number: string;

  @Column({ type: 'varchar', length: 50, nullable: true, comment: 'Registration number' })
  registration_number: string;

  @Column({ type: 'varchar', length: 255, nullable: true, comment: 'Dealer/seller name' })
  dealer_name: string;

  @Column({ type: 'varchar', length: 255, nullable: true, comment: 'Dealer contact info' })
  dealer_contact: string;

  @Column({ type: 'varchar', length: 255, nullable: true, comment: 'Dealer email' })
  dealer_email: string;

  @Column({ type: 'varchar', length: 50, nullable: true, comment: 'Dealer phone' })
  dealer_phone: string;

  @Column({ type: 'varchar', length: 3, default: 'KES', comment: 'Price currency' })
  currency: string;

  @Column({ type: 'date', nullable: true, comment: 'Featured until date' })
  featured_until: Date;

  @Column({ type: 'int', default: 0, comment: 'Number of views' })
  views_count: number;

  @Column({ type: 'int', default: 0, comment: 'Number of favorites' })
  favorites_count: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @ManyToOne(() => Category)
  @JoinColumn({ name: 'categoryId' })
  category: Category;

  @ManyToOne(() => Brand)
  @JoinColumn({ name: 'brandId' })
  brandRelation: Brand;

  @ManyToOne(() => Model)
  @JoinColumn({ name: 'modelId' })
  modelRelation: Model;

  @ManyToOne(() => Variant)
  @JoinColumn({ name: 'variantId' })
  variantRelation: Variant;

  @OneToMany(() => CarImage, (carImage) => carImage.product)
  carImages: CarImage[];
}
