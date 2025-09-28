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
var CloudinaryService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CloudinaryService = void 0;
const common_1 = require("@nestjs/common");
const cloudinary_1 = require("cloudinary");
const config_1 = require("@nestjs/config");
let CloudinaryService = CloudinaryService_1 = class CloudinaryService {
    configService;
    logger = new common_1.Logger(CloudinaryService_1.name);
    constructor(configService) {
        this.configService = configService;
        cloudinary_1.v2.config({
            cloud_name: this.configService.get('CLOUDINARY_CLOUD_NAME'),
            api_key: this.configService.get('CLOUDINARY_API_KEY'),
            api_secret: this.configService.get('CLOUDINARY_API_SECRET'),
        });
        this.logger.log('Cloudinary configured successfully');
    }
    async uploadImage(file, options = {}) {
        try {
            const uploadOptions = {
                folder: options.folder || 'gold-standard-cars',
                resource_type: 'image',
                quality: 'auto:good',
                fetch_format: 'auto',
                flags: 'progressive',
                tags: options.tags || ['car', 'vehicle'],
                transformation: options.transformation || [
                    { width: 1200, height: 800, crop: 'limit', quality: 'auto:good' },
                    { format: 'auto' }
                ],
                ...options
            };
            this.logger.log(`📤 Uploading image to Cloudinary: ${file.originalname}`);
            this.logger.log(`📁 Folder: ${uploadOptions.folder}`);
            this.logger.log(`🏷️ Tags: ${JSON.stringify(uploadOptions.tags)}`);
            this.logger.log(`🆔 Public ID: ${uploadOptions.public_id}`);
            const result = await new Promise((resolve, reject) => {
                const uploadStream = cloudinary_1.v2.uploader.upload_stream(uploadOptions, (error, result) => {
                    if (error) {
                        this.logger.error('❌ Cloudinary upload error:', error);
                        reject(error);
                    }
                    else if (result) {
                        this.logger.log(`✅ Cloudinary upload success: ${result.secure_url}`);
                        resolve(result);
                    }
                    else {
                        this.logger.error('❌ Cloudinary upload failed: No result returned');
                        reject(new Error('No result returned from Cloudinary'));
                    }
                });
                uploadStream.end(file.buffer);
            });
            this.logger.log(`🎉 Image uploaded successfully: ${result.secure_url}`);
            return {
                url: result.url,
                secure_url: result.secure_url,
                public_id: result.public_id,
                width: result.width,
                height: result.height,
                format: result.format,
                bytes: result.bytes,
            };
        }
        catch (error) {
            this.logger.error('❌ Error uploading image to Cloudinary:', error);
            this.logger.error('❌ Error details:', error.message);
            throw new Error(`Failed to upload image: ${error.message}`);
        }
    }
    async uploadCarImages(files, carId, imageTypes) {
        try {
            this.logger.log(`🚀 Starting upload of ${files.length} images for car ${carId}`);
            this.logger.log(`📝 Image types: ${JSON.stringify(imageTypes)}`);
            const uploadPromises = files.map(async (file, index) => {
                const imageType = imageTypes[index] || 'other';
                this.logger.log(`📤 Uploading file ${index + 1}/${files.length}: ${file.originalname} as ${imageType}`);
                const uploadResult = await this.uploadImage(file, {
                    folder: `gold-standard-cars/car-${carId}`,
                    tags: ['car', 'vehicle', imageType, `car-${carId}`],
                    public_id: `car-${carId}-${imageType}-${index + 1}`,
                    transformation: this.getTransformationByType(imageType)
                });
                this.logger.log(`✅ Uploaded file ${index + 1}: ${uploadResult.secure_url}`);
                return {
                    ...uploadResult,
                    type: imageType,
                    order: index + 1,
                };
            });
            const results = await Promise.all(uploadPromises);
            this.logger.log(`🎉 Successfully uploaded ${results.length} images for car ${carId}`);
            return results;
        }
        catch (error) {
            this.logger.error('❌ Error uploading car images:', error);
            this.logger.error('❌ Error stack:', error.stack);
            throw error;
        }
    }
    getTransformationByType(imageType) {
        const transformations = {
            exterior: [
                { width: 1200, height: 800, crop: 'fill', gravity: 'center', quality: 'auto:good' },
                { format: 'auto' }
            ],
            interior: [
                { width: 1000, height: 750, crop: 'fill', gravity: 'center', quality: 'auto:good' },
                { format: 'auto' }
            ],
            '360_exterior': [
                { width: 800, height: 600, crop: 'fill', gravity: 'center', quality: 'auto:best' },
                { format: 'auto' }
            ],
            '360_interior': [
                { width: 800, height: 600, crop: 'fill', gravity: 'center', quality: 'auto:best' },
                { format: 'auto' }
            ],
            engine: [
                { width: 800, height: 600, crop: 'limit', quality: 'auto:good' },
                { format: 'auto' }
            ],
            dashboard: [
                { width: 1000, height: 600, crop: 'fill', gravity: 'center', quality: 'auto:good' },
                { format: 'auto' }
            ],
            default: [
                { width: 1000, height: 750, crop: 'limit', quality: 'auto:good' },
                { format: 'auto' }
            ]
        };
        return transformations[imageType] || transformations.default;
    }
    async deleteImage(publicId) {
        try {
            const result = await cloudinary_1.v2.uploader.destroy(publicId);
            this.logger.log(`Deleted image from Cloudinary: ${publicId}`);
            return result;
        }
        catch (error) {
            this.logger.error('Error deleting image from Cloudinary:', error);
            throw error;
        }
    }
    generateThumbnailUrl(publicId, width = 300, height = 200) {
        return cloudinary_1.v2.url(publicId, {
            width,
            height,
            crop: 'fill',
            gravity: 'center',
            quality: 'auto:good',
            format: 'auto'
        });
    }
    generateOptimizedUrl(publicId, width, height) {
        return cloudinary_1.v2.url(publicId, {
            width,
            height,
            crop: 'limit',
            quality: 'auto:good',
            format: 'auto',
            flags: 'progressive'
        });
    }
};
exports.CloudinaryService = CloudinaryService;
exports.CloudinaryService = CloudinaryService = CloudinaryService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], CloudinaryService);
//# sourceMappingURL=cloudinary.service.js.map