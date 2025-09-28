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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppController = void 0;
const common_1 = require("@nestjs/common");
const app_service_1 = require("./app.service");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const product_entity_1 = require("./products/entities/product.entity");
let AppController = class AppController {
    appService;
    productRepo;
    constructor(appService, productRepo) {
        this.appService = appService;
        this.productRepo = productRepo;
    }
    getHello() {
        return this.appService.getHello();
    }
    getRobots() {
        return `User-agent: *\nAllow: /\nSitemap: ${process.env.BASE_URL || 'https://goldstandardcars.example.com'}/sitemap.xml`;
    }
    async getSitemap(res) {
        const base = process.env.BASE_URL || 'https://goldstandardcars.example.com';
        const urls = ['', '/cars', '/about', '/contact'];
        const products = await this.productRepo.find({ select: ['id'], where: { isActive: true } });
        const carUrls = products.map((p) => `/car/${p.id}`);
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
            .map((u) => `<url><loc>${base}${u}</loc><changefreq>daily</changefreq><priority>${u === '' ? '1.0' : '0.8'}</priority></url>`)
            .join('\n')}
${carUrls
            .map((u) => `<url><loc>${base}${u}</loc><changefreq>daily</changefreq><priority>0.9</priority></url>`)
            .join('\n')}
</urlset>`;
        res.send(xml);
    }
};
exports.AppController = AppController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", String)
], AppController.prototype, "getHello", null);
__decorate([
    (0, common_1.Get)('robots.txt'),
    (0, common_1.Header)('Content-Type', 'text/plain'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", String)
], AppController.prototype, "getRobots", null);
__decorate([
    (0, common_1.Get)('sitemap.xml'),
    (0, common_1.Header)('Content-Type', 'application/xml'),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "getSitemap", null);
exports.AppController = AppController = __decorate([
    (0, common_1.Controller)(),
    __param(1, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __metadata("design:paramtypes", [app_service_1.AppService,
        typeorm_2.Repository])
], AppController);
//# sourceMappingURL=app.controller.js.map