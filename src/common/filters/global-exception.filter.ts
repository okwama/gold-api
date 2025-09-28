import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response, Request } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let errorCode = 'INTERNAL_ERROR';

    // Handle HTTP exceptions
    if (exception.status) {
      status = exception.status;
      message = exception.message || 'An error occurred';
      errorCode = exception.code || 'HTTP_ERROR';
    } else if (exception instanceof Error) {
      message = exception.message;
      
      // Handle specific error types
      if (exception.name === 'ValidationError') {
        status = HttpStatus.BAD_REQUEST;
        errorCode = 'VALIDATION_ERROR';
      } else if (exception.name === 'CastError') {
        status = HttpStatus.BAD_REQUEST;
        errorCode = 'INVALID_DATA_TYPE';
      }
    }

    // Log the error
    this.logger.error('Unhandled exception:', {
      url: request.url,
      method: request.method,
      status,
      error: exception.message,
      stack: exception.stack,
      timestamp: new Date().toISOString(),
    });

    const errorResponse = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      error: {
        code: errorCode,
        message,
        details: process.env.NODE_ENV === 'development' ? exception.stack : undefined,
      },
    };

    response.status(status).json(errorResponse);
  }
}
