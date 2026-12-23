import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '@hybo/shared';

@Controller('analytics')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN)
export class AnalyticsController {
  constructor(private analyticsService: AnalyticsService) {}

  @Get('dashboard')
  async getDashboard(@Req() req: any) {
    const tenantId = req.tenantId;
    return this.analyticsService.getDashboardSummary(tenantId);
  }

  @Get('agents')
  async getAgents(@Req() req: any) {
    const tenantId = req.tenantId;
    return this.analyticsService.getAgentLeaderboard(tenantId);
  }
}
