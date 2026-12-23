import { Module, Global } from '@nestjs/common';
import { EncryptionService } from './encryption.service';
import { RateLimiterGuard } from './guards/rate-limiter.guard';

@Global()
@Module({
  providers: [EncryptionService, RateLimiterGuard],
  exports: [EncryptionService, RateLimiterGuard],
})
export class SecurityModule {}
