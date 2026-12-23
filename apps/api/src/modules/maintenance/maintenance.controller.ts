import { Controller, Get, Post, Patch, Param, Body, Query, UseGuards, Req } from '@nestjs/common';
import { MaintenanceService } from './maintenance.service';
import { CreateContractorDto } from './dto/create-contractor.dto';
import { CreateRequestDto } from './dto/create-request.dto';
import { AssignContractorDto } from './dto/assign-contractor.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole, MaintenanceStatus } from '@hybo/shared';

@Controller('maintenance')
@UseGuards(JwtAuthGuard)
export class MaintenanceController {
  constructor(private maintenanceService: MaintenanceService) {}

  // ==========================================
  // Contractors
  // ==========================================

  @Post('contractors')
  @UseGuards(RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN)
  async createContractor(@Req() req: any, @Body() body: CreateContractorDto) {
    const tenantId = req.tenantId;
    return this.maintenanceService.createContractor(body, tenantId);
  }

  @Get('contractors')
  async getContractors(@Req() req: any) {
    const tenantId = req.tenantId;
    return this.maintenanceService.findContractors(tenantId);
  }

  // ==========================================
  // Maintenance Requests
  // ==========================================

  @Post('requests')
  async createRequest(@Req() req: any, @Body() body: CreateRequestDto) {
    const tenantId = req.tenantId;
    return this.maintenanceService.createRequest(body, tenantId);
  }

  @Get('requests')
  async getRequests(
    @Req() req: any,
    @Query('propertyId') propertyId?: string,
  ) {
    const tenantId = req.tenantId;
    const user = req.user;

    let reporterId = undefined;

    // Filter to only let tenants view maintenance tickets they reported themselves
    if (user.role === UserRole.CLIENT && user.clientProfile) {
      reporterId = user.clientProfile.id;
    }

    return this.maintenanceService.findRequests(tenantId, { reporterId, propertyId });
  }

  @Get('requests/:id')
  async getRequestDetails(@Req() req: any, @Param('id') id: string) {
    const tenantId = req.tenantId;
    return this.maintenanceService.findRequestDetails(id, tenantId);
  }

  @Patch('requests/:id/assign')
  @UseGuards(RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async assignContractor(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: AssignContractorDto,
  ) {
    const tenantId = req.tenantId;
    return this.maintenanceService.assignContractor(id, body, tenantId);
  }

  @Patch('requests/:id/status')
  @UseGuards(RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async updateStatus(
    @Req() req: any,
    @Param('id') id: string,
    @Body('status') status: MaintenanceStatus,
  ) {
    const tenantId = req.tenantId;
    return this.maintenanceService.updateStatus(id, status, tenantId);
  }

  @Post('requests/:id/media')
  async addMedia(
    @Req() req: any,
    @Param('id') id: string,
    @Body('url') url: string,
    @Body('mediaType') mediaType: 'BEFORE' | 'AFTER',
  ) {
    const tenantId = req.tenantId;
    return this.maintenanceService.addMedia(id, url, mediaType, tenantId);
  }
}
