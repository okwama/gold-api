import { AppService } from './app.service';
import { Repository } from 'typeorm';
import { Product } from './products/entities/product.entity';
import type { Response } from 'express';
export declare class AppController {
    private readonly appService;
    private readonly productRepo;
    constructor(appService: AppService, productRepo: Repository<Product>);
    getHello(): string;
    getRobots(): string;
    getSitemap(res: Response): Promise<void>;
}
