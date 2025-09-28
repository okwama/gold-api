import { ConfigService } from '@nestjs/config';
export declare class CloudinaryService {
    private configService;
    private readonly logger;
    constructor(configService: ConfigService);
    uploadImage(file: Express.Multer.File, options?: {
        folder?: string;
        transformation?: any;
        tags?: string[];
        public_id?: string;
    }): Promise<{
        url: string;
        secure_url: string;
        public_id: string;
        width: number;
        height: number;
        format: string;
        bytes: number;
    }>;
    uploadCarImages(files: Express.Multer.File[], carId: number, imageTypes: string[]): Promise<Array<{
        url: string;
        secure_url: string;
        public_id: string;
        width: number;
        height: number;
        format: string;
        bytes: number;
        type: string;
        order: number;
    }>>;
    private getTransformationByType;
    deleteImage(publicId: string): Promise<void>;
    generateThumbnailUrl(publicId: string, width?: number, height?: number): string;
    generateOptimizedUrl(publicId: string, width?: number, height?: number): string;
}
