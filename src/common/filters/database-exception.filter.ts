import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { QueryFailedError } from 'typeorm';
import { Response } from 'express';

@Catch(QueryFailedError)
export class DatabaseExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(DatabaseExceptionFilter.name);

  catch(exception: QueryFailedError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let errorCode = 'DATABASE_ERROR';

    // Handle specific database connection errors
    if (exception.message.includes('ETIMEDOUT') || exception.message.includes('ENETDOWN')) {
      status = HttpStatus.SERVICE_UNAVAILABLE;
      message = 'Database connection timeout. Please try again later.';
      errorCode = 'DATABASE_TIMEOUT';
      this.logger.error('Database connection timeout:', {
        url: request.url,
        method: request.method,
        error: exception.message,
      });
    } else if (exception.message.includes('ECONNREFUSED')) {
      status = HttpStatus.SERVICE_UNAVAILABLE;
      message = 'Database service is unavailable. Please try again later.';
      errorCode = 'DATABASE_UNAVAILABLE';
      this.logger.error('Database connection refused:', {
        url: request.url,
        method: request.method,
        error: exception.message,
      });
    } else if (exception.message.includes('ER_ACCESS_DENIED_ERROR')) {
      status = HttpStatus.INTERNAL_SERVER_ERROR;
      message = 'Database access denied. Please contact support.';
      errorCode = 'DATABASE_ACCESS_DENIED';
      this.logger.error('Database access denied:', {
        url: request.url,
        method: request.method,
        error: exception.message,
      });
    } else {
      this.logger.error('Database query failed:', {
        url: request.url,
        method: request.method,
        error: exception.message,
        query: exception.query,
        parameters: exception.parameters,
      });
    }

    const errorResponse = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      error: {
        code: errorCode,
        message,
        details: process.env.NODE_ENV === 'development' ? exception.message : undefined,
      },
    };

    response.status(status).json(errorResponse);
  }
}
