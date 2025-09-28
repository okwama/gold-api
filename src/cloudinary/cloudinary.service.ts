import { Injectable, Logger } from '@nestjs/common';
import { v2 as cloudinary } from 'cloudinary';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class CloudinaryService {
  private readonly logger = new Logger(CloudinaryService.name);

  constructor(private configService: ConfigService) {
    // Configure Cloudinary
    cloudinary.config({
      cloud_name: this.configService.get<string>('CLOUDINARY_CLOUD_NAME'),
      api_key: this.configService.get<string>('CLOUDINARY_API_KEY'),
      api_secret: this.configService.get<string>('CLOUDINARY_API_SECRET'),
    });

    this.logger.log('Cloudinary configured successfully');
  }

  async uploadImage(
    file: Express.Multer.File,
    options: {
      folder?: string;
      transformation?: any;
      tags?: string[];
      public_id?: string;
    } = {}
  ): Promise<{
    url: string;
    secure_url: string;
    public_id: string;
    width: number;
    height: number;
    format: string;
    bytes: number;
  }> {
    try {
      const uploadOptions = {
        folder: options.folder || 'gold-standard-cars',
        resource_type: 'image' as const,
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
        const uploadStream = cloudinary.uploader.upload_stream(
          uploadOptions,
          (error, result) => {
            if (error) {
              this.logger.error('❌ Cloudinary upload error:', error);
              reject(error);
            } else if (result) {
              this.logger.log(`✅ Cloudinary upload success: ${result.secure_url}`);
              resolve(result);
            } else {
              this.logger.error('❌ Cloudinary upload failed: No result returned');
              reject(new Error('No result returned from Cloudinary'));
            }
          }
        );
        
        uploadStream.end(file.buffer);
      });

      this.logger.log(`🎉 Image uploaded successfully: ${(result as any).secure_url}`);
      
      return {
        url: (result as any).url,
        secure_url: (result as any).secure_url,
        public_id: (result as any).public_id,
        width: (result as any).width,
        height: (result as any).height,
        format: (result as any).format,
        bytes: (result as any).bytes,
      };

    } catch (error) {
      this.logger.error('❌ Error uploading image to Cloudinary:', error);
      this.logger.error('❌ Error details:', error.message);
      throw new Error(`Failed to upload image: ${error.message}`);
    }
  }

  async uploadCarImages(
    files: Express.Multer.File[],
    carId: number,
    imageTypes: string[]
  ): Promise<Array<{
    url: string;
    secure_url: string;
    public_id: string;
    width: number;
    height: number;
    format: string;
    bytes: number;
    type: string;
    order: number;
  }>> {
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

    } catch (error) {
      this.logger.error('❌ Error uploading car images:', error);
      this.logger.error('❌ Error stack:', error.stack);
      throw error;
    }
  }

  private getTransformationByType(imageType: string) {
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

  async deleteImage(publicId: string): Promise<void> {
    try {
      const result = await cloudinary.uploader.destroy(publicId);
      this.logger.log(`Deleted image from Cloudinary: ${publicId}`);
      return result;
    } catch (error) {
      this.logger.error('Error deleting image from Cloudinary:', error);
      throw error;
    }
  }

  generateThumbnailUrl(publicId: string, width: number = 300, height: number = 200): string {
    return cloudinary.url(publicId, {
      width,
      height,
      crop: 'fill',
      gravity: 'center',
      quality: 'auto:good',
      format: 'auto'
    });
  }

  generateOptimizedUrl(publicId: string, width?: number, height?: number): string {
    return cloudinary.url(publicId, {
      width,
      height,
      crop: 'limit',
      quality: 'auto:good',
      format: 'auto',
      flags: 'progressive'
    });
  }
}
