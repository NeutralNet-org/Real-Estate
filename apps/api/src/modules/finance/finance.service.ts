import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { CreateCommissionDto } from './dto/create-commission.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class FinanceService {
  constructor(private prisma: PrismaService) {}

  // ==========================================
  // Payments & Invoices Ledgers
  // ==========================================

  async createPayment(dto: CreatePaymentDto, tenantId: string) {
    if (dto.leaseId) {
      const lease = await this.prisma.lease.findFirst({
        where: { id: dto.leaseId, property: { tenantId } },
      });
      if (!lease) {
        throw new NotFoundException(`Lease with ID "${dto.leaseId}" not found`);
      }
    }

    if (dto.rentScheduleId) {
      const schedule = await this.prisma.rentSchedule.findFirst({
        where: { id: dto.rentScheduleId, lease: { property: { tenantId } } },
      });
      if (!schedule) {
        throw new NotFoundException(`Rent schedule invoice with ID "${dto.rentScheduleId}" not found`);
      }
    }

    return this.prisma.$transaction(async (tx) => {
      // Create the payment log
      const payment = await tx.payment.create({
        data: {
          tenantId,
          leaseId: dto.leaseId || null,
          amount: new Prisma.Decimal(dto.amount),
          currency: dto.currency || 'USD',
          paymentMethod: dto.paymentMethod,
          status: (dto.status || 'PENDING') as any,
          transactionRef: dto.transactionRef || null,
        },
      });

      // If resolving a specific invoice and the payment succeeded
      if (dto.rentScheduleId && dto.status === 'COMPLETED') {
        await tx.rentSchedule.update({
          where: { id: dto.rentScheduleId },
          data: {
            status: 'PAID',
            paymentId: payment.id,
          },
        });
      }

      return payment;
    });
  }

  async findPayments(tenantId: string) {
    return this.prisma.payment.findMany({
      where: { tenantId },
      include: {
        lease: {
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
          },
        },
      },
      orderBy: { paymentDate: 'desc' },
    });
  }

  async findPaymentDetails(id: string, tenantId: string) {
    const payment = await this.prisma.payment.findFirst({
      where: { id, tenantId },
      include: {
        lease: {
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
          },
        },
        rentSchedules: true,
      },
    });

    if (!payment) {
      throw new NotFoundException(`Payment with ID "${id}" not found`);
    }

    return payment;
  }

  // ==========================================
  // Commissions
  // ==========================================

  async createCommission(dto: CreateCommissionDto, tenantId: string) {
    // Validate agent exists
    const agent = await this.prisma.agentProfile.findFirst({
      where: { id: dto.agentId, user: { tenantId } },
    });
    if (!agent) {
      throw new NotFoundException(`Agent profile with ID "${dto.agentId}" not found`);
    }

    if (dto.dealId) {
      const deal = await this.prisma.deal.findFirst({
        where: { id: dto.dealId, tenantId },
      });
      if (!deal) {
        throw new NotFoundException(`Deal with ID "${dto.dealId}" not found`);
      }
    }

    if (dto.leaseId) {
      const lease = await this.prisma.lease.findFirst({
        where: { id: dto.leaseId, property: { tenantId } },
      });
      if (!lease) {
        throw new NotFoundException(`Lease with ID "${dto.leaseId}" not found`);
      }
    }

    return this.prisma.commission.create({
      data: {
        tenantId,
        agentId: dto.agentId,
        dealId: dto.dealId || null,
        leaseId: dto.leaseId || null,
        amount: new Prisma.Decimal(dto.amount),
        status: 'PENDING',
      },
    });
  }

  async findCommissions(tenantId: string, agentId?: string) {
    return this.prisma.commission.findMany({
      where: {
        tenantId,
        ...(agentId && { agentId }),
      },
      include: {
        agent: {
          include: {
            user: {
              select: {
                email: true,
              },
            },
          },
        },
        deal: {
          include: {
            offer: {
              include: {
                listing: {
                  include: {
                    property: true,
                  },
                },
              },
            },
          },
        },
        lease: {
          include: {
            property: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async payoutCommission(id: string, tenantId: string) {
    const commission = await this.prisma.commission.findFirst({
      where: { id, tenantId },
    });
    if (!commission) {
      throw new NotFoundException(`Commission statement with ID "${id}" not found`);
    }

    return this.prisma.commission.update({
      where: { id },
      data: { status: 'PAID' },
    });
  }
}
