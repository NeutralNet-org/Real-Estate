import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreatePropertyDto } from './dto/create-property.dto';
import { CreateMediaDto } from './dto/create-media.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class PropertyService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreatePropertyDto, tenantId: string) {
    // Validate branch exists and belongs to this tenant
    const branch = await this.prisma.agencyBranch.findFirst({
      where: { id: dto.branchId, tenantId },
    });
    if (!branch) {
      throw new NotFoundException(`Branch with ID "${dto.branchId}" not found for this tenant`);
    }

    return this.prisma.property.create({
      data: {
        tenantId,
        branchId: dto.branchId,
        ownerId: dto.ownerId || null,
        assignedAgentId: dto.assignedAgentId || null,
        title: dto.title,
        description: dto.description || null,
        propertyType: dto.propertyType as any,
        status: dto.status as any || 'AVAILABLE',
        price: new Prisma.Decimal(dto.price),
        bedrooms: dto.bedrooms !== undefined ? dto.bedrooms : null,
        bathrooms: dto.bathrooms !== undefined ? new Prisma.Decimal(dto.bathrooms) : null,
        sizeSqft: dto.sizeSqft !== undefined ? new Prisma.Decimal(dto.sizeSqft) : null,
        address: dto.address,
      },
    });
  }

  async findAll(tenantId: string, filters: {
    type?: string;
    status?: string;
    minPrice?: number;
    maxPrice?: number;
    bedrooms?: number;
    search?: string;
  }) {
    const whereClause: Prisma.PropertyWhereInput = { tenantId };

    if (filters.type && filters.type !== 'ALL') {
      whereClause.propertyType = filters.type as any;
    }
    if (filters.status && filters.status !== 'ALL') {
      whereClause.status = filters.status as any;
    }
    if (filters.bedrooms) {
      whereClause.bedrooms = { gte: filters.bedrooms };
    }
    if (filters.minPrice || filters.maxPrice) {
      whereClause.price = {
        ...(filters.minPrice && { gte: new Prisma.Decimal(filters.minPrice) }),
        ...(filters.maxPrice && { lte: new Prisma.Decimal(filters.maxPrice) }),
      };
    }
    if (filters.search) {
      whereClause.OR = [
        { title: { contains: filters.search, mode: 'insensitive' } },
        { address: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    return this.prisma.property.findMany({
      where: whereClause,
      include: {
        media: true,
        agent: {
          select: {
            id: true,
            user: {
              select: {
                email: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, tenantId: string) {
    const property = await this.prisma.property.findFirst({
      where: { id, tenantId },
      include: {
        media: true,
        branch: true,
        agent: {
          include: {
            user: {
              select: {
                id: true,
                email: true,
              },
            },
          },
        },
        owner: {
          include: {
            user: {
              select: {
                id: true,
                email: true,
              },
            },
          },
        },
      },
    });

    if (!property) {
      throw new NotFoundException(`Property with ID "${id}" not found`);
    }

    return property;
  }

  async update(id: string, dto: any, tenantId: string, agentId?: string, isAgent = false) {
    const property = await this.prisma.property.findFirst({
      where: { id, tenantId },
    });

    if (!property) {
      throw new NotFoundException(`Property with ID "${id}" not found`);
    }

    // Role-based validation boundary: Agent can only update properties assigned to them
    if (isAgent && property.assignedAgentId !== agentId) {
      throw new ForbiddenException('Security Block: You are not authorized to modify this property listing.');
    }

    // Format fields for Prisma
    const dataToUpdate: Prisma.PropertyUpdateInput = {};

    if (dto.title !== undefined) dataToUpdate.title = dto.title;
    if (dto.description !== undefined) dataToUpdate.description = dto.description;
    if (dto.propertyType !== undefined) dataToUpdate.propertyType = dto.propertyType;
    if (dto.status !== undefined) dataToUpdate.status = dto.status;
    if (dto.price !== undefined) dataToUpdate.price = new Prisma.Decimal(dto.price);
    if (dto.bedrooms !== undefined) dataToUpdate.bedrooms = dto.bedrooms;
    if (dto.bathrooms !== undefined) dataToUpdate.bathrooms = new Prisma.Decimal(dto.bathrooms);
    if (dto.sizeSqft !== undefined) dataToUpdate.sizeSqft = new Prisma.Decimal(dto.sizeSqft);
    if (dto.address !== undefined) dataToUpdate.address = dto.address;
    if (dto.assignedAgentId !== undefined) dataToUpdate.agent = dto.assignedAgentId ? { connect: { id: dto.assignedAgentId } } : { disconnect: true };
    if (dto.ownerId !== undefined) dataToUpdate.owner = dto.ownerId ? { connect: { id: dto.ownerId } } : { disconnect: true };

    return this.prisma.property.update({
      where: { id },
      data: dataToUpdate,
    });
  }

  async remove(id: string, tenantId: string) {
    const property = await this.prisma.property.findFirst({
      where: { id, tenantId },
    });

    if (!property) {
      throw new NotFoundException(`Property with ID "${id}" not found`);
    }

    await this.prisma.property.delete({
      where: { id },
    });

    return { message: 'Property deleted successfully' };
  }

  async attachMedia(propertyId: string, dto: CreateMediaDto, tenantId: string) {
    // Verify property exists under this tenant
    const property = await this.prisma.property.findFirst({
      where: { id: propertyId, tenantId },
    });

    if (!property) {
      throw new NotFoundException(`Property with ID "${propertyId}" not found`);
    }

    return this.prisma.propertyMedia.create({
      data: {
        propertyId,
        mediaType: dto.mediaType as any,
        url: dto.url,
        sortOrder: dto.sortOrder || 0,
      },
    });
  }
}
