import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateLeaseDto } from './dto/create-lease.dto';
import { CreateInspectionDto } from './dto/create-inspection.dto';
import { CompleteInspectionDto } from './dto/complete-inspection.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class RentalService {
  constructor(private prisma: PrismaService) {}

  // ==========================================
  // Lease & Ledger Operations
  // ==========================================

  async createLease(dto: CreateLeaseDto, tenantId: string) {
    // Validate property exists and belongs to this tenant
    const property = await this.prisma.property.findFirst({
      where: { id: dto.propertyId, tenantId },
    });
    if (!property) {
      throw new NotFoundException(`Property with ID "${dto.propertyId}" not found for this tenant`);
    }

    // Validate tenant profile exists
    const tenantProfile = await this.prisma.clientProfile.findFirst({
      where: { id: dto.tenantProfileId, user: { tenantId } },
    });
    if (!tenantProfile) {
      throw new NotFoundException(`Tenant client profile with ID "${dto.tenantProfileId}" not found`);
    }

    // Validate landlord profile exists
    const landlordProfile = await this.prisma.clientProfile.findFirst({
      where: { id: dto.landlordProfileId, user: { tenantId } },
    });
    if (!landlordProfile) {
      throw new NotFoundException(`Landlord client profile with ID "${dto.landlordProfileId}" not found`);
    }

    return this.prisma.$transaction(async (tx) => {
      // Create the lease contract
      const lease = await tx.lease.create({
        data: {
          propertyId: dto.propertyId,
          tenantId: dto.tenantProfileId,
          landlordId: dto.landlordProfileId,
          startDate: new Date(dto.startDate),
          endDate: new Date(dto.endDate),
          rentAmount: new Prisma.Decimal(dto.rentAmount),
          depositAmount: new Prisma.Decimal(dto.depositAmount),
          rentDueDay: dto.rentDueDay,
          status: 'ACTIVE',
        },
      });

      // Auto-generate Rent Schedules
      const start = new Date(dto.startDate);
      const end = new Date(dto.endDate);
      
      const totalMonths = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()) + 1;
      
      const schedulesData = [];
      for (let i = 0; i < totalMonths; i++) {
        // Calculate due date for each month
        const dueDate = new Date(start.getFullYear(), start.getMonth() + i, dto.rentDueDay);
        // Do not generate if due date exceeds lease terms
        if (dueDate > end && i > 0) break;

        schedulesData.push({
          leaseId: lease.id,
          tenantId: dto.tenantProfileId,
          dueDate,
          amount: new Prisma.Decimal(dto.rentAmount),
          status: 'UNPAID',
        });
      }

      await tx.rentSchedule.createMany({
        data: schedulesData,
      });

      // Update property status to RENTED
      await tx.property.update({
        where: { id: dto.propertyId },
        data: { status: 'RENTED' },
      });

      return lease;
    });
  }

  async findLeases(tenantId: string) {
    return this.prisma.lease.findMany({
      where: {
        property: {
          tenantId,
        },
      },
      include: {
        property: true,
        tenant: {
          include: {
            user: {
              select: {
                email: true,
              },
            },
          },
        },
        landlord: {
          include: {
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

  async findLeaseDetails(id: string, tenantId: string) {
    const lease = await this.prisma.lease.findFirst({
      where: {
        id,
        property: {
          tenantId,
        },
      },
      include: {
        property: true,
        tenant: {
          include: {
            user: {
              select: {
                email: true,
              },
            },
          },
        },
        landlord: {
          include: {
            user: {
              select: {
                email: true,
              },
            },
          },
        },
        rentSchedules: {
          orderBy: { dueDate: 'asc' },
        },
      },
    });

    if (!lease) {
      throw new NotFoundException(`Lease with ID "${id}" not found`);
    }

    return lease;
  }

  async terminateLease(id: string, tenantId: string) {
    const lease = await this.prisma.lease.findFirst({
      where: {
        id,
        property: {
          tenantId,
        },
      },
    });

    if (!lease) {
      throw new NotFoundException(`Lease with ID "${id}" not found`);
    }

    return this.prisma.$transaction(async (tx) => {
      const updatedLease = await tx.lease.update({
        where: { id },
        data: { status: 'TERMINATED' },
      });

      // Reset property status to AVAILABLE
      await tx.property.update({
        where: { id: lease.propertyId },
        data: { status: 'AVAILABLE' },
      });

      return updatedLease;
    });
  }

  // ==========================================
  // Property Inspections Operations
  // ==========================================

  async createInspection(dto: CreateInspectionDto, tenantId: string) {
    // Validate property belongs to tenant
    const property = await this.prisma.property.findFirst({
      where: { id: dto.propertyId, tenantId },
    });
    if (!property) {
      throw new NotFoundException(`Property with ID "${dto.propertyId}" not found for this tenant`);
    }

    // Validate inspector exists under this tenant
    const inspector = await this.prisma.agentProfile.findFirst({
      where: { id: dto.inspectorId, user: { tenantId } },
    });
    if (!inspector) {
      throw new NotFoundException(`Agent profile with ID "${dto.inspectorId}" not found`);
    }

    return this.prisma.inspection.create({
      data: {
        tenantId,
        propertyId: dto.propertyId,
        leaseId: dto.leaseId || null,
        inspectorId: dto.inspectorId,
        inspectionType: dto.inspectionType,
        inspectionDate: new Date(dto.inspectionDate),
        status: 'SCHEDULED',
      },
    });
  }

  async completeInspection(id: string, dto: CompleteInspectionDto, tenantId: string) {
    const inspection = await this.prisma.inspection.findFirst({
      where: { id, tenantId },
    });

    if (!inspection) {
      throw new NotFoundException(`Inspection with ID "${id}" not found`);
    }

    return this.prisma.inspection.update({
      where: { id },
      data: {
        status: 'COMPLETED',
        notes: dto.notes,
        findings: dto.findings,
      },
    });
  }

  async findInspections(tenantId: string, query: { inspectorId?: string; propertyId?: string }) {
    return this.prisma.inspection.findMany({
      where: {
        tenantId,
        ...(query.inspectorId && { inspectorId: query.inspectorId }),
        ...(query.propertyId && { propertyId: query.propertyId }),
      },
      include: {
        property: true,
        inspector: {
          include: {
            user: {
              select: {
                email: true,
              },
            },
          },
        },
        lease: true,
      },
      orderBy: { inspectionDate: 'asc' },
    });
  }
}
