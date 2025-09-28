"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
const typeorm_1 = require("typeorm");
const category_entity_1 = require("../../categories/entities/category.entity");
const brand_entity_1 = require("../../brands/entities/brand.entity");
const model_entity_1 = require("../../models/entities/model.entity");
const variant_entity_1 = require("../../variants/entities/variant.entity");
const car_image_entity_1 = require("../../car-images/entities/car-image.entity");
let Product = class Product {
    id;
    name;
    description;
    price;
    originalPrice;
    stock;
    origin;
    reviewCount;
    isActive;
    stockStatus;
    unitsAvailable;
    showroomLocation;
    reservedUntil;
    lastPriceUpdate;
    minPrice;
    maxPrice;
    negotiable;
    priceType;
    isFeatured;
    categoryId;
    image;
    year;
    rating;
    images;
    tags;
    subcategoryId;
    brandId;
    model;
    modelId;
    variantId;
    stock_location;
    import_status;
    car_condition;
    mileage;
    color;
    interior_color;
    vin_number;
    registration_number;
    dealer_name;
    dealer_contact;
    dealer_email;
    dealer_phone;
    currency;
    featured_until;
    views_count;
    favorites_count;
    createdAt;
    updatedAt;
    category;
    brandRelation;
    modelRelation;
    variantRelation;
    carImages;
};
exports.Product = Product;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Product.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], Product.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Product.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], Product.prototype, "price", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], Product.prototype, "originalPrice", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], Product.prototype, "stock", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", String)
], Product.prototype, "origin", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], Product.prototype, "reviewCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Product.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ['available', 'reserved', 'sold', 'on_hold', 'in_transit'],
        default: 'available'
    }),
    __metadata("design:type", String)
], Product.prototype, "stockStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 1 }),
    __metadata("design:type", Number)
], Product.prototype, "unitsAvailable", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", String)
], Product.prototype, "showroomLocation", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], Product.prototype, "reservedUntil", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], Product.prototype, "lastPriceUpdate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 12, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], Product.prototype, "minPrice", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 12, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], Product.prototype, "maxPrice", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Product.prototype, "negotiable", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ['fixed', 'negotiable', 'auction', 'quote_only'],
        default: 'negotiable'
    }),
    __metadata("design:type", String)
], Product.prototype, "priceType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Product.prototype, "isFeatured", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Product.prototype, "categoryId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", String)
], Product.prototype, "image", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Product.prototype, "year", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], Product.prototype, "rating", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], Product.prototype, "images", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], Product.prototype, "tags", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Number)
], Product.prototype, "subcategoryId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Number)
], Product.prototype, "brandId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], Product.prototype, "model", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Product.prototype, "modelId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Number)
], Product.prototype, "variantId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ['local', 'international'],
        default: 'local',
        comment: 'Stock location'
    }),
    __metadata("design:type", String)
], Product.prototype, "stock_location", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ['available', 'pending', 'in-transit', 'clearing'],
        default: 'available',
        comment: 'Import status for international cars'
    }),
    __metadata("design:type", String)
], Product.prototype, "import_status", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ['new', 'used', 'certified'],
        default: 'new',
        comment: 'Car condition'
    }),
    __metadata("design:type", String)
], Product.prototype, "car_condition", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true, comment: 'Mileage for used cars' }),
    __metadata("design:type", Number)
], Product.prototype, "mileage", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100, nullable: true, comment: 'Car color' }),
    __metadata("design:type", String)
], Product.prototype, "color", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100, nullable: true, comment: 'Interior color' }),
    __metadata("design:type", String)
], Product.prototype, "interior_color", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 17, nullable: true, comment: 'Vehicle Identification Number' }),
    __metadata("design:type", String)
], Product.prototype, "vin_number", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 50, nullable: true, comment: 'Registration number' }),
    __metadata("design:type", String)
], Product.prototype, "registration_number", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true, comment: 'Dealer/seller name' }),
    __metadata("design:type", String)
], Product.prototype, "dealer_name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true, comment: 'Dealer contact info' }),
    __metadata("design:type", String)
], Product.prototype, "dealer_contact", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true, comment: 'Dealer email' }),
    __metadata("design:type", String)
], Product.prototype, "dealer_email", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 50, nullable: true, comment: 'Dealer phone' }),
    __metadata("design:type", String)
], Product.prototype, "dealer_phone", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 3, default: 'KES', comment: 'Price currency' }),
    __metadata("design:type", String)
], Product.prototype, "currency", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true, comment: 'Featured until date' }),
    __metadata("design:type", Date)
], Product.prototype, "featured_until", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, comment: 'Number of views' }),
    __metadata("design:type", Number)
], Product.prototype, "views_count", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, comment: 'Number of favorites' }),
    __metadata("design:type", Number)
], Product.prototype, "favorites_count", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Product.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], Product.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => category_entity_1.Category),
    (0, typeorm_1.JoinColumn)({ name: 'categoryId' }),
    __metadata("design:type", category_entity_1.Category)
], Product.prototype, "category", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => brand_entity_1.Brand),
    (0, typeorm_1.JoinColumn)({ name: 'brandId' }),
    __metadata("design:type", brand_entity_1.Brand)
], Product.prototype, "brandRelation", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => model_entity_1.Model),
    (0, typeorm_1.JoinColumn)({ name: 'modelId' }),
    __metadata("design:type", model_entity_1.Model)
], Product.prototype, "modelRelation", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => variant_entity_1.Variant),
    (0, typeorm_1.JoinColumn)({ name: 'variantId' }),
    __metadata("design:type", variant_entity_1.Variant)
], Product.prototype, "variantRelation", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => car_image_entity_1.CarImage, (carImage) => carImage.product),
    __metadata("design:type", Array)
], Product.prototype, "carImages", void 0);
exports.Product = Product = __decorate([
    (0, typeorm_1.Entity)('products')
], Product);
//# sourceMappingURL=product.entity.js.map