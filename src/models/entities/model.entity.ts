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
import { Brand } from '../../brands/entities/brand.entity';
import { Category } from '../../categories/entities/category.entity';

@Entity('models')
export class Model {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255, unique: true })
  name: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  description: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  image: string;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column({ type: 'int', nullable: true })
  year: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  engineType: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  transmission: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  fuelType: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  bodyType: string;

  @Column({ type: 'int', nullable: true })
  brandId: number;

  @Column({ type: 'int' })
  categoryId: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @ManyToOne(() => Brand, (brand) => brand.models)
  @JoinColumn({ name: 'brandId' })
  brand: Brand;

  @ManyToOne(() => Category)
  @JoinColumn({ name: 'categoryId' })
  category: Category;
}

