import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './database/prisma.module';
import { TenantModule } from './modules/tenant/tenant.module';
import { AuthModule } from './modules/auth/auth.module';
import { PropertyModule } from './modules/property/property.module';
import { ListingModule } from './modules/listing/listing.module';
import { CrmModule } from './modules/crm/crm.module';
import { ViewingModule } from './modules/viewing/viewing.module';
import { RentalModule } from './modules/rental/rental.module';
import { MaintenanceModule } from './modules/maintenance/maintenance.module';
import { FinanceModule } from './modules/finance/finance.module';
import { AiModule } from './modules/ai/ai.module';
import { KbModule } from './modules/kb/kb.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { SecurityModule } from './modules/security/security.module';
import { RateLimiterGuard } from './modules/security/guards/rate-limiter.guard';
import { TenantMiddleware } from './common/middleware/tenant.middleware';
import { APP_GUARD } from '@nestjs/core';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    TenantModule,
    AuthModule,
    PropertyModule,
    ListingModule,
    CrmModule,
    ViewingModule,
    RentalModule,
    MaintenanceModule,
    FinanceModule,
    AiModule,
    KbModule,
    AnalyticsModule,
    SecurityModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: RateLimiterGuard,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(TenantMiddleware)
      .forRoutes('*');
  }
}
