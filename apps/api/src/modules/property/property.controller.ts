import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, Req } from '@nestjs/common';
import { PropertyService } from './property.service';
import { CreatePropertyDto } from './dto/create-property.dto';
import { CreateMediaDto } from './dto/create-media.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '@hybo/shared';

@Controller('properties')
export class PropertyController {
  constructor(private propertyService: PropertyService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async create(@Req() req: any, @Body() body: CreatePropertyDto) {
    const tenantId = req.tenantId;
    return this.propertyService.create(body, tenantId);
  }

  @Get()
  async findAll(
    @Req() req: any,
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('minPrice') minPrice?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('bedrooms') bedrooms?: string,
    @Query('search') search?: string,
  ) {
    const tenantId = req.tenantId;
    return this.propertyService.findAll(tenantId, {
      type,
      status,
      minPrice: minPrice ? parseFloat(minPrice) : undefined,
      maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
      bedrooms: bedrooms ? parseInt(bedrooms) : undefined,
      search,
    });
  }

  @Get(':id')
  async findOne(@Req() req: any, @Param('id') id: string) {
    const tenantId = req.tenantId;
    return this.propertyService.findOne(id, tenantId);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async update(@Req() req: any, @Param('id') id: string, @Body() body: any) {
    const tenantId = req.tenantId;
    const user = req.user;

    const isAgent = user.role === UserRole.AGENT;
    let agentId = undefined;

    if (isAgent && user.agentProfile) {
      agentId = user.agentProfile.id;
    }

    return this.propertyService.update(id, body, tenantId, agentId, isAgent);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN)
  async remove(@Req() req: any, @Param('id') id: string) {
    const tenantId = req.tenantId;
    return this.propertyService.remove(id, tenantId);
  }

  @Post(':id/media')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async attachMedia(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: CreateMediaDto,
  ) {
    const tenantId = req.tenantId;
    return this.propertyService.attachMedia(id, body, tenantId);
  }
}
