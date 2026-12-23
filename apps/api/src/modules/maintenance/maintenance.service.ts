import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateContractorDto } from './dto/create-contractor.dto';
import { CreateRequestDto } from './dto/create-request.dto';
import { AssignContractorDto } from './dto/assign-contractor.dto';
import { MaintenanceStatus, MaintenancePriority } from '@hybo/shared';
import { Prisma } from '@prisma/client';

@Injectable()
export class MaintenanceService {
  constructor(private prisma: PrismaService) {}

  // ==========================================
  // Contractors
  // ==========================================

  async createContractor(dto: CreateContractorDto, tenantId: string) {
    return this.prisma.contractorProfile.create({
      data: {
        tenantId,
        name: dto.name,
        specialty: dto.specialty,
        phone: dto.phone,
        email: dto.email,
      },
    });
  }

  async findContractors(tenantId: string) {
    return this.prisma.contractorProfile.findMany({
      where: { tenantId },
      orderBy: { name: 'asc' },
    });
  }

  // ==========================================
  // Maintenance Requests
  // ==========================================

  async createRequest(dto: CreateRequestDto, tenantId: string) {
    // Validate property exists and belongs to this tenant
    const property = await this.prisma.property.findFirst({
      where: { id: dto.propertyId, tenantId },
    });
    if (!property) {
      throw new NotFoundException(`Property with ID "${dto.propertyId}" not found for this tenant`);
    }

    // Validate reporter client profile exists under this tenant
    const reporter = await this.prisma.clientProfile.findFirst({
      where: { id: dto.reporterId, user: { tenantId } },
    });
    if (!reporter) {
      throw new NotFoundException(`Reporter profile with ID "${dto.reporterId}" not found`);
    }

    if (dto.leaseId) {
      const lease = await this.prisma.lease.findFirst({
        where: { id: dto.leaseId, property: { tenantId } },
      });
      if (!lease) {
        throw new NotFoundException(`Lease with ID "${dto.leaseId}" not found`);
      }
    }

    return this.prisma.maintenanceRequest.create({
      data: {
        propertyId: dto.propertyId,
        leaseId: dto.leaseId || null,
        reporterId: dto.reporterId,
        title: dto.title,
        description: dto.description,
        status: 'PENDING',
        priority: dto.priority,
      },
    });
  }

  async findRequests(tenantId: string, query: { reporterId?: string; propertyId?: string }) {
    return this.prisma.maintenanceRequest.findMany({
      where: {
        property: {
          tenantId,
        },
        ...(query.reporterId && { reporterId: query.reporterId }),
        ...(query.propertyId && { propertyId: query.propertyId }),
      },
      include: {
        property: true,
        reporter: {
          include: {
            user: {
              select: {
                email: true,
              },
            },
          },
        },
        contractor: true,
        media: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findRequestDetails(id: string, tenantId: string) {
    const request = await this.prisma.maintenanceRequest.findFirst({
      where: {
        id,
        property: {
          tenantId,
        },
      },
      include: {
        property: true,
        reporter: {
          include: {
            user: {
              select: {
                email: true,
              },
            },
          },
        },
        contractor: true,
        media: true,
        lease: true,
      },
    });

    if (!request) {
      throw new NotFoundException(`Maintenance request with ID "${id}" not found`);
    }

    return request;
  }

  async assignContractor(id: string, dto: AssignContractorDto, tenantId: string) {
    const request = await this.prisma.maintenanceRequest.findFirst({
      where: {
        id,
        property: {
          tenantId,
        },
      },
    });
    if (!request) {
      throw new NotFoundException(`Maintenance request with ID "${id}" not found`);
    }

    // Validate contractor belongs to this tenant
    const contractor = await this.prisma.contractorProfile.findFirst({
      where: { id: dto.contractorId, tenantId },
    });
    if (!contractor) {
      throw new NotFoundException(`Contractor with ID "${dto.contractorId}" not found`);
    }

    return this.prisma.maintenanceRequest.update({
      where: { id },
      data: {
        contractorId: dto.contractorId,
        estimatedCost: new Prisma.Decimal(dto.estimatedCost),
        status: 'IN_PROGRESS',
      },
    });
  }

  async updateStatus(id: string, status: MaintenanceStatus, tenantId: string) {
    const request = await this.prisma.maintenanceRequest.findFirst({
      where: {
        id,
        property: {
          tenantId,
        },
      },
    });
    if (!request) {
      throw new NotFoundException(`Maintenance request with ID "${id}" not found`);
    }

    return this.prisma.maintenanceRequest.update({
      where: { id },
      data: { status },
    });
  }

  async addMedia(id: string, url: string, mediaType: 'BEFORE' | 'AFTER', tenantId: string) {
    const request = await this.prisma.maintenanceRequest.findFirst({
      where: {
        id,
        property: {
          tenantId,
        },
      },
    });
    if (!request) {
      throw new NotFoundException(`Maintenance request with ID "${id}" not found`);
    }

    return this.prisma.maintenanceMedia.create({
      data: {
        requestId: id,
        mediaType,
        url,
      },
    });
  }
}
