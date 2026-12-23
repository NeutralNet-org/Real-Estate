import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception instanceof HttpException
        ? exception.getResponse()
        : 'Internal Server Error';

    const responsePayload = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      tenantId: request.headers['x-tenant-id'] || null,
      message: typeof message === 'object' && message !== null ? (message as any).message || message : message,
    };

    // Console logging for backend visibility
    console.error(`[Error] ${request.method} ${request.url} - Status: ${status} - Tenant: ${responsePayload.tenantId}`, exception);

    response.status(status).json(responsePayload);
  }
}
