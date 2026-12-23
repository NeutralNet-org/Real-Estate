import { Controller, Get, Post, Patch, Param, Body, Query, UseGuards, Req } from '@nestjs/common';
import { FinanceService } from './finance.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { CreateCommissionDto } from './dto/create-commission.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '@hybo/shared';

@Controller('finance')
@UseGuards(JwtAuthGuard)
export class FinanceController {
  constructor(private financeService: FinanceService) {}

  // ==========================================
  // Payments & Receipts
  // ==========================================

  @Post('payments')
  async createPayment(@Req() req: any, @Body() body: CreatePaymentDto) {
    const tenantId = req.tenantId;
    return this.financeService.createPayment(body, tenantId);
  }

  @Get('payments')
  async getPayments(@Req() req: any) {
    const tenantId = req.tenantId;
    return this.financeService.findPayments(tenantId);
  }

  @Get('payments/:id')
  async getPaymentDetails(@Req() req: any, @Param('id') id: string) {
    const tenantId = req.tenantId;
    return this.financeService.findPaymentDetails(id, tenantId);
  }

  // ==========================================
  // Agent Commissions
  // ==========================================

  @Post('commissions')
  @UseGuards(RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN)
  async createCommission(@Req() req: any, @Body() body: CreateCommissionDto) {
    const tenantId = req.tenantId;
    return this.financeService.createCommission(body, tenantId);
  }

  @Get('commissions')
  async getCommissions(@Req() req: any) {
    const tenantId = req.tenantId;
    const user = req.user;

    let agentId = undefined;

    // Filters for agents to only view commissions they earned
    if (user.role === UserRole.AGENT && user.agentProfile) {
      agentId = user.agentProfile.id;
    }

    return this.financeService.findCommissions(tenantId, agentId);
  }

  @Patch('commissions/:id/payout')
  @UseGuards(RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN)
  async payoutCommission(@Req() req: any, @Param('id') id: string) {
    const tenantId = req.tenantId;
    return this.financeService.payoutCommission(id, tenantId);
  }
}
