import { Injectable, CanActivate, ExecutionContext, HttpException, HttpStatus } from '@nestjs/common';

@Injectable()
export class RateLimiterGuard implements CanActivate {
  private readonly ipRequestsMap = new Map<string, number[]>();
  private readonly limit = 100; // Max requests
  private readonly windowMs = 60000; // 1 minute window

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    // Resolve requester IP address
    const ip = request.ip || request.headers['x-forwarded-for'] || 'unknown-client-ip';
    const now = Date.now();

    let timestamps = this.ipRequestsMap.get(ip) || [];
    
    // Evict timestamps outside the active rolling window
    timestamps = timestamps.filter(time => now - time < this.windowMs);

    if (timestamps.length >= this.limit) {
      throw new HttpException(
        'Too Many Requests: API rate limit exceeded.', 
        HttpStatus.TOO_MANY_REQUESTS
      );
    }

    timestamps.push(now);
    this.ipRequestsMap.set(ip, timestamps);

    return true;
  }
}
