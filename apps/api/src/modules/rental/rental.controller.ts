import { Controller, Get, Post, Patch, Param, Body, Query, UseGuards, Req } from '@nestjs/common';
import { RentalService } from './rental.service';
import { CreateLeaseDto } from './dto/create-lease.dto';
import { CreateInspectionDto } from './dto/create-inspection.dto';
import { CompleteInspectionDto } from './dto/complete-inspection.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '@hybo/shared';

@Controller('rentals')
@UseGuards(JwtAuthGuard)
export class RentalController {
  constructor(private rentalService: RentalService) {}

  // ==========================================
  // Leases
  // ==========================================

  @Post('leases')
  @UseGuards(RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async createLease(@Req() req: any, @Body() body: CreateLeaseDto) {
    const tenantId = req.tenantId;
    return this.rentalService.createLease(body, tenantId);
  }

  @Get('leases')
  async getLeases(@Req() req: any) {
    const tenantId = req.tenantId;
    return this.rentalService.findLeases(tenantId);
  }

  @Get('leases/:id')
  async getLeaseDetails(@Req() req: any, @Param('id') id: string) {
    const tenantId = req.tenantId;
    return this.rentalService.findLeaseDetails(id, tenantId);
  }

  @Patch('leases/:id/terminate')
  @UseGuards(RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN)
  async terminateLease(@Req() req: any, @Param('id') id: string) {
    const tenantId = req.tenantId;
    return this.rentalService.terminateLease(id, tenantId);
  }

  // ==========================================
  // Inspections
  // ==========================================

  @Post('inspections')
  @UseGuards(RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async createInspection(@Req() req: any, @Body() body: CreateInspectionDto) {
    const tenantId = req.tenantId;
    return this.rentalService.createInspection(body, tenantId);
  }

  @Patch('inspections/:id/complete')
  @UseGuards(RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async completeInspection(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: CompleteInspectionDto,
  ) {
    const tenantId = req.tenantId;
    return this.rentalService.completeInspection(id, body, tenantId);
  }

  @Get('inspections')
  async getInspections(
    @Req() req: any,
    @Query('propertyId') propertyId?: string,
  ) {
    const tenantId = req.tenantId;
    const user = req.user;

    let inspectorId = undefined;

    // Filters for agents to only view inspections they are scheduled to conduct
    if (user.role === UserRole.AGENT && user.agentProfile) {
      inspectorId = user.agentProfile.id;
    }

    return this.rentalService.findInspections(tenantId, { inspectorId, propertyId });
  }
}
