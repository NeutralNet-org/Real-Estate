import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  Query,
  UseGuards,
  Req,
  Res,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import type { Response } from 'express';
import { CrmService } from './crm.service';
import { CreateEnquiryDto } from './dto/create-enquiry.dto';
import { CreateCommLogDto } from './dto/create-comm-log.dto';
import { CreateOfferDto } from './dto/create-offer.dto';
import { CreateDealDto } from './dto/create-deal.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '@hybo/shared';

@Controller('crm')
export class CrmController {
  constructor(private crmService: CrmService) {}

  // ==========================================
  // Enquiries (Leads)
  // ==========================================

  @Post('enquiries')
  @HttpCode(HttpStatus.CREATED)
  async createEnquiry(@Req() req: any, @Body() body: CreateEnquiryDto) {
    const tenantId = req.tenantId;
    return this.crmService.createEnquiry(body, tenantId);
  }

  @Get('enquiries')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async getEnquiries(@Req() req: any, @Query('status') status?: string) {
    const tenantId = req.tenantId;
    return this.crmService.findEnquiries(tenantId, status);
  }

  @Get('enquiries/export')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async exportEnquiries(@Req() req: any, @Res() res: Response) {
    const tenantId = req.tenantId;
    const csv = await this.crmService.exportEnquiriesCsv(tenantId, req.user?.id);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="enquiries-register.csv"');
    return res.send(csv);
  }

  @Get('audit-logs')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async getAuditLogs(@Req() req: any) {
    return this.crmService.getAuditLogs(req.tenantId);
  }

  @Patch('enquiries/:id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async updateEnquiryStatus(
    @Req() req: any,
    @Param('id') id: string,
    @Body('status') status: string,
  ) {
    const tenantId = req.tenantId;
    return this.crmService.updateEnquiryStatus(id, status, tenantId, req.user?.id);
  }

  // ==========================================
  // Communication Logs
  // ==========================================

  @Post('communications')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async createCommLog(@Req() req: any, @Body() body: CreateCommLogDto) {
    const tenantId = req.tenantId;
    return this.crmService.createCommLog(body, tenantId);
  }

  @Get('communications')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async getCommLogs(@Req() req: any, @Query('clientId') clientId: string) {
    const tenantId = req.tenantId;
    return this.crmService.findCommLogs(clientId, tenantId);
  }

  // ==========================================
  // Offers
  // ==========================================

  @Post('offers')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async createOffer(@Req() req: any, @Body() body: CreateOfferDto) {
    const tenantId = req.tenantId;
    return this.crmService.createOffer(body, tenantId);
  }

  @Get('offers')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async getOffers(@Req() req: any, @Query('listingId') listingId?: string) {
    const tenantId = req.tenantId;
    return this.crmService.findOffers(tenantId, listingId);
  }

  @Patch('offers/:id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async updateOfferStatus(
    @Req() req: any,
    @Param('id') id: string,
    @Body('status') status: string,
  ) {
    const tenantId = req.tenantId;
    return this.crmService.updateOfferStatus(id, status, tenantId);
  }

  // ==========================================
  // Deals (Sales Pipeline)
  // ==========================================

  @Post('deals')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN)
  async createDeal(@Req() req: any, @Body() body: CreateDealDto) {
    const tenantId = req.tenantId;
    return this.crmService.createDeal(body, tenantId);
  }

  @Get('deals')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async getDeals(@Req() req: any) {
    const tenantId = req.tenantId;
    return this.crmService.findDeals(tenantId);
  }

  @Patch('deals/:id/stage')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async updateDealStage(
    @Req() req: any,
    @Param('id') id: string,
    @Body('stage') stage: string,
  ) {
    const tenantId = req.tenantId;
    return this.crmService.updateDealStage(id, stage, tenantId);
  }
}
