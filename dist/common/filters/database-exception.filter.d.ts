import { ExceptionFilter, ArgumentsHost } from '@nestjs/common';
import { QueryFailedError } from 'typeorm';
export declare class DatabaseExceptionFilter implements ExceptionFilter {
    private readonly logger;
    catch(exception: QueryFailedError, host: ArgumentsHost): void;
}
