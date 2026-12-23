import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateListingDto } from './dto/create-listing.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class ListingService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateListingDto, tenantId: string) {
    // Validate property exists and belongs to this tenant
    const property = await this.prisma.property.findFirst({
      where: { id: dto.propertyId, tenantId },
    });
    if (!property) {
      throw new NotFoundException(`Property with ID "${dto.propertyId}" not found for this tenant`);
    }

    return this.prisma.propertyListing.create({
      data: {
        propertyId: dto.propertyId,
        listingType: dto.listingType,
        price: new Prisma.Decimal(dto.price),
        deposit: dto.deposit !== undefined ? new Prisma.Decimal(dto.deposit) : null,
        rentPeriod: dto.rentPeriod || null,
        status: dto.status as any || 'DRAFT',
        isFeatured: dto.isFeatured || false,
      },
    });
  }

  async findAll(tenantId: string, filters: {
    type?: string;
    minPrice?: number;
    maxPrice?: number;
    bedrooms?: number;
    bathrooms?: number;
    propertyType?: string;
    isFeatured?: boolean;
    search?: string;
  }) {
    const whereClause: Prisma.PropertyListingWhereInput = {
      property: {
        tenantId,
      },
      status: 'ACTIVE',
    };

    if (filters.type) {
      whereClause.listingType = filters.type;
    }
    if (filters.isFeatured !== undefined) {
      whereClause.isFeatured = filters.isFeatured;
    }
    if (filters.minPrice || filters.maxPrice) {
      whereClause.price = {
        ...(filters.minPrice && { gte: new Prisma.Decimal(filters.minPrice) }),
        ...(filters.maxPrice && { lte: new Prisma.Decimal(filters.maxPrice) }),
      };
    }

    // Property filters
    const propertyFilters: Prisma.PropertyWhereInput = {};
    let hasPropertyFilters = false;

    if (filters.bedrooms) {
      propertyFilters.bedrooms = { gte: filters.bedrooms };
      hasPropertyFilters = true;
    }
    if (filters.bathrooms) {
      propertyFilters.bathrooms = { gte: new Prisma.Decimal(filters.bathrooms) };
      hasPropertyFilters = true;
    }
    if (filters.propertyType && filters.propertyType !== 'ALL') {
      propertyFilters.propertyType = filters.propertyType as any;
      hasPropertyFilters = true;
    }
    if (filters.search) {
      propertyFilters.OR = [
        { title: { contains: filters.search, mode: 'insensitive' } },
        { address: { contains: filters.search, mode: 'insensitive' } },
      ];
      hasPropertyFilters = true;
    }

    if (hasPropertyFilters) {
      whereClause.property = {
        tenantId,
        ...propertyFilters,
      };
    }

    return this.prisma.propertyListing.findMany({
      where: whereClause,
      include: {
        property: {
          include: {
            media: true,
            agent: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, tenantId: string) {
    const listing = await this.prisma.propertyListing.findFirst({
      where: {
        id,
        property: {
          tenantId,
        },
      },
      include: {
        property: {
          include: {
            media: true,
            branch: true,
            agent: true,
          },
        },
      },
    });

    if (!listing) {
      throw new NotFoundException(`Listing with ID "${id}" not found`);
    }

    return listing;
  }

  async update(id: string, dto: any, tenantId: string, agentId?: string, isAgent = false) {
    const listing = await this.prisma.propertyListing.findFirst({
      where: {
        id,
        property: {
          tenantId,
        },
      },
      include: {
        property: true,
      },
    });

    if (!listing) {
      throw new NotFoundException(`Listing with ID "${id}" not found`);
    }

    if (isAgent && listing.property.assignedAgentId !== agentId) {
      throw new ForbiddenException('You are not authorized to update this listing');
    }

    const dataToUpdate: Prisma.PropertyListingUpdateInput = {};

    if (dto.listingType !== undefined) dataToUpdate.listingType = dto.listingType;
    if (dto.price !== undefined) dataToUpdate.price = new Prisma.Decimal(dto.price);
    if (dto.deposit !== undefined) dataToUpdate.deposit = dto.deposit ? new Prisma.Decimal(dto.deposit) : null;
    if (dto.rentPeriod !== undefined) dataToUpdate.rentPeriod = dto.rentPeriod;
    if (dto.status !== undefined) dataToUpdate.status = dto.status;
    if (dto.isFeatured !== undefined) dataToUpdate.isFeatured = dto.isFeatured;

    return this.prisma.propertyListing.update({
      where: { id },
      data: dataToUpdate,
    });
  }

  async remove(id: string, tenantId: string) {
    const listing = await this.prisma.propertyListing.findFirst({
      where: {
        id,
        property: {
          tenantId,
        },
      },
    });

    if (!listing) {
      throw new NotFoundException(`Listing with ID "${id}" not found`);
    }

    await this.prisma.propertyListing.delete({
      where: { id },
    });

    return { message: 'Listing deleted successfully' };
  }

  async toggleFavorite(listingId: string, userId: string, tenantId: string) {
    const listing = await this.prisma.propertyListing.findFirst({
      where: {
        id: listingId,
        property: {
          tenantId,
        },
      },
    });

    if (!listing) {
      throw new NotFoundException(`Listing with ID "${listingId}" not found`);
    }

    const existing = await this.prisma.favoriteListing.findFirst({
      where: { listingId, userId, tenantId },
    });

    if (existing) {
      await this.prisma.favoriteListing.delete({
        where: { id: existing.id },
      });
      return { favorited: false };
    } else {
      await this.prisma.favoriteListing.create({
        data: {
          tenantId,
          userId,
          listingId,
        },
      });
      return { favorited: true };
    }
  }

  async getFavorites(userId: string, tenantId: string) {
    return this.prisma.favoriteListing.findMany({
      where: { userId, tenantId },
      include: {
        listing: {
          include: {
            property: {
              include: {
                media: true,
              },
            },
          },
        },
      },
    });
  }

  async saveSearch(userId: string, tenantId: string, name: string, filters: any) {
    return this.prisma.savedSearch.create({
      data: {
        tenantId,
        userId,
        name,
        filters: filters || {},
      },
    });
  }

  async getSavedSearches(userId: string, tenantId: string) {
    return this.prisma.savedSearch.findMany({
      where: { userId, tenantId },
      orderBy: { createdAt: 'desc' },
    });
  }
}
