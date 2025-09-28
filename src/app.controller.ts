import { Controller, Get, Header, Res } from '@nestjs/common';
import { AppService } from './app.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './products/entities/product.entity';
import type { Response } from 'express';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @InjectRepository(Product) private readonly productRepo: Repository<Product>,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('robots.txt')
  @Header('Content-Type', 'text/plain')
  getRobots(): string {
    return `User-agent: *\nAllow: /\nSitemap: ${process.env.BASE_URL || 'https://goldstandardcars.example.com'}/sitemap.xml`;
  }

  @Get('sitemap.xml')
  @Header('Content-Type', 'application/xml')
  async getSitemap(@Res() res: Response) {
    const base = process.env.BASE_URL || 'https://goldstandardcars.example.com';
    // Static routes
    const urls = ['', '/cars', '/about', '/contact'];
    // Dynamic car routes
    const products = await this.productRepo.find({ select: ['id'], where: { isActive: true } });
    const carUrls = products.map((p) => `/car/${p.id}`);
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `<url><loc>${base}${u}</loc><changefreq>daily</changefreq><priority>${u === '' ? '1.0' : '0.8'}</priority></url>`
  )
  .join('\n')}
${carUrls
  .map(
    (u) => `<url><loc>${base}${u}</loc><changefreq>daily</changefreq><priority>0.9</priority></url>`
  )
  .join('\n')}
</urlset>`;
    res.send(xml);
  }
}
