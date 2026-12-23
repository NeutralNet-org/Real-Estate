import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, Req } from '@nestjs/common';
import { ListingService } from './listing.service';
import { CreateListingDto } from './dto/create-listing.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '@hybo/shared';

@Controller('listings')
export class ListingController {
  constructor(private listingService: ListingService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async create(@Req() req: any, @Body() body: CreateListingDto) {
    const tenantId = req.tenantId;
    return this.listingService.create(body, tenantId);
  }

  @Get()
  async findAll(
    @Req() req: any,
    @Query('type') type?: string,
    @Query('minPrice') minPrice?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('bedrooms') bedrooms?: string,
    @Query('bathrooms') bathrooms?: string,
    @Query('propertyType') propertyType?: string,
    @Query('search') search?: string,
  ) {
    const tenantId = req.tenantId;
    return this.listingService.findAll(tenantId, {
      type,
      minPrice: minPrice ? parseFloat(minPrice) : undefined,
      maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
      bedrooms: bedrooms ? parseInt(bedrooms) : undefined,
      bathrooms: bathrooms ? parseFloat(bathrooms) : undefined,
      propertyType,
      search,
    });
  }

  @Get('featured')
  async findFeatured(@Req() req: any) {
    const tenantId = req.tenantId;
    return this.listingService.findAll(tenantId, { isFeatured: true });
  }

  @Get(':id')
  async findOne(@Req() req: any, @Param('id') id: string) {
    const tenantId = req.tenantId;
    return this.listingService.findOne(id, tenantId);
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

    return this.listingService.update(id, body, tenantId, agentId, isAgent);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN)
  async remove(@Req() req: any, @Param('id') id: string) {
    const tenantId = req.tenantId;
    return this.listingService.remove(id, tenantId);
  }

  // ==========================================
  // User Personalization (Favorites & Saved Searches)
  // ==========================================

  @Post(':id/favorite')
  @UseGuards(JwtAuthGuard)
  async toggleFavorite(@Req() req: any, @Param('id') id: string) {
    const tenantId = req.tenantId;
    const userId = req.user.id;
    return this.listingService.toggleFavorite(id, userId, tenantId);
  }

  @Get('user/favorites')
  @UseGuards(JwtAuthGuard)
  async getFavorites(@Req() req: any) {
    const tenantId = req.tenantId;
    const userId = req.user.id;
    return this.listingService.getFavorites(userId, tenantId);
  }

  @Post('user/saved-searches')
  @UseGuards(JwtAuthGuard)
  async saveSearch(@Req() req: any, @Body() body: { name: string; filters: any }) {
    const tenantId = req.tenantId;
    const userId = req.user.id;
    return this.listingService.saveSearch(userId, tenantId, body.name, body.filters);
  }

  @Get('user/saved-searches')
  @UseGuards(JwtAuthGuard)
  async getSavedSearches(@Req() req: any) {
    const tenantId = req.tenantId;
    const userId = req.user.id;
    return this.listingService.getSavedSearches(userId, tenantId);
  }
}
