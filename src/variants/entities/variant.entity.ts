import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Model } from '../../models/entities/model.entity';

@Entity('variants')
export class Variant {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'int' })
  modelId: number;

  @Column({ type: 'int' })
  year: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  engineType: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  engineSize: string;

  @Column({ type: 'decimal', precision: 4, scale: 1, nullable: true })
  displacement: number;

  @Column({ type: 'int', nullable: true })
  cylinders: number;

  @Column({ type: 'varchar', length: 10, nullable: true })
  compressionRatio: string;

  @Column({ type: 'int', nullable: true })
  horsepower: number;

  @Column({ type: 'int', nullable: true })
  torque: number;

  @Column({ type: 'int', nullable: true })
  topSpeed: number;

  @Column({ type: 'varchar', length: 10, nullable: true })
  acceleration: string;

  @Column({ type: 'int', nullable: true })
  towingCapacity: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  transmission: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  fuelType: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  driveType: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  bodyType: string;

  @Column({ type: 'int', nullable: true })
  doors: number;

  @Column({ type: 'int', nullable: true })
  seating: number;

  @Column({ type: 'int', nullable: true })
  curbWeight: number;

  @Column({ type: 'int', nullable: true })
  grossWeight: number;

  @Column({ type: 'int', nullable: true })
  length: number;

  @Column({ type: 'int', nullable: true })
  width: number;

  @Column({ type: 'int', nullable: true })
  height: number;

  @Column({ type: 'int', nullable: true })
  wheelbase: number;

  @Column({ type: 'int', nullable: true })
  groundClearance: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  fuelCapacity: number;

  @Column({ type: 'varchar', length: 20, nullable: true })
  cityFuelEconomy: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  highwayFuelEconomy: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  combinedFuelEconomy: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  cargoCapacity: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  fuelEconomy: string;

  @Column({ type: 'int', nullable: true })
  co2Emissions: number;

  @Column({ type: 'varchar', length: 10, nullable: true })
  euroNcapRating: string;

  @Column({ type: 'varchar', length: 10, nullable: true })
  safetyRating: string;

  @Column({ type: 'int', nullable: true })
  warrantyYears: number;

  @Column({ type: 'int', nullable: true })
  warrantyKm: number;

  @Column({ type: 'json', nullable: true })
  features: string[];

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @ManyToOne(() => Model)
  @JoinColumn({ name: 'modelId' })
  model: Model;
}
