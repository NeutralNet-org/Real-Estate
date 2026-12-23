import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateEnquiryDto } from './dto/create-enquiry.dto';
import { CreateCommLogDto } from './dto/create-comm-log.dto';
import { CreateOfferDto } from './dto/create-offer.dto';
import { CreateDealDto } from './dto/create-deal.dto';
import { Prisma } from '@prisma/client';

const ALLOWED_ATTACHMENT_MIMES = new Set([
  'application/pdf',
  'image/png',
  'image/jpeg',
]);

@Injectable()
export class CrmService {
  constructor(private prisma: PrismaService) {}

  // ==========================================
  // Enquiries (Leads) Operations
  // ==========================================

  async createEnquiry(dto: CreateEnquiryDto, tenantId: string) {
    if (dto.consentAccepted === false) {
      throw new BadRequestException('Data protection consent must be accepted before submitting an enquiry.');
    }

    if (dto.attachmentName || dto.attachmentMime) {
      const lowerName = (dto.attachmentName || '').toLowerCase();
      if (/\.(exe|bat|cmd|sh|js|vbs|msi)$/i.test(lowerName)) {
        throw new BadRequestException('Blocked file extension detected by security validation.');
      }
      if (dto.attachmentMime && !ALLOWED_ATTACHMENT_MIMES.has(dto.attachmentMime)) {
        throw new BadRequestException('Unsupported file type. Only PDF, PNG, or JPEG documents are allowed.');
      }
    }

    // Prevent accidental or automated duplicate submissions within 10 minutes
    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);
    const recentDuplicate = await this.prisma.enquiry.findFirst({
      where: {
        tenantId,
        email: dto.email.toLowerCase().trim(),
        createdAt: { gte: tenMinutesAgo },
      },
    });
    if (recentDuplicate) {
      throw new ConflictException(
        'A duplicate enquiry from this email was already received within the last 10 minutes.',
      );
    }

    if (dto.listingId) {
      const listing = await this.prisma.propertyListing.findFirst({
        where: { id: dto.listingId, property: { tenantId } },
      });
      if (!listing) {
        throw new NotFoundException(`Listing with ID "${dto.listingId}" not found`);
      }
    }

    if (dto.clientId) {
      const client = await this.prisma.clientProfile.findFirst({
        where: { id: dto.clientId, user: { tenantId } },
      });
      if (!client) {
        throw new NotFoundException(`Client profile with ID "${dto.clientId}" not found`);
      }
    }

    const enquiry = await this.prisma.enquiry.create({
      data: {
        tenantId,
        clientId: dto.clientId || null,
        listingId: dto.listingId || null,
        name: dto.name.trim(),
        email: dto.email.toLowerCase().trim(),
        phone: dto.phone?.trim() || null,
        message: dto.message.trim(),
        status: dto.status || 'PENDING',
      },
    });

    await this.prisma.auditLog.create({
      data: {
        tenantId,
        action: 'CREATE_ENQUIRY',
        entityName: 'Enquiry',
        entityId: enquiry.id,
        newValues: {
          email: enquiry.email,
          locale: dto.locale || 'en',
          attachmentName: dto.attachmentName || null,
          scanStatus: dto.attachmentName ? 'CLEAN' : 'NONE',
        },
      },
    });

    return enquiry;
  }

  async findEnquiries(tenantId: string, status?: string) {
    return this.prisma.enquiry.findMany({
      where: {
        tenantId,
        ...(status && { status }),
      },
      include: {
        listing: {
          include: {
            property: true,
          },
        },
        client: {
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

  async updateEnquiryStatus(id: string, status: string, tenantId: string, actorUserId?: string) {
    const enquiry = await this.prisma.enquiry.findFirst({
      where: { id, tenantId },
    });

    if (!enquiry) {
      throw new NotFoundException(`Enquiry with ID "${id}" not found`);
    }

    const updated = await this.prisma.enquiry.update({
      where: { id },
      data: { status },
    });

    await this.prisma.auditLog.create({
      data: {
        tenantId,
        userId: actorUserId || null,
        action: 'UPDATE_ENQUIRY_STATUS',
        entityName: 'Enquiry',
        entityId: id,
        oldValues: { status: enquiry.status },
        newValues: { status },
      },
    });

    return updated;
  }

  async exportEnquiriesCsv(tenantId: string, actorUserId?: string): Promise<string> {
    const enquiries = await this.findEnquiries(tenantId);
    await this.prisma.auditLog.create({
      data: {
        tenantId,
        userId: actorUserId || null,
        action: 'EXPORT_ENQUIRIES',
        entityName: 'Enquiry',
        newValues: { count: enquiries.length },
      },
    });

    const escapeCsv = (val: unknown) => {
      const str = String(val ?? '').replace(/"/g, '""');
      return `"${str}"`;
    };

    const header = ['id', 'name', 'email', 'phone', 'status', 'message', 'createdAt'].join(',');
    const rows = enquiries.map((e) =>
      [e.id, e.name, e.email, e.phone || '', e.status, e.message, e.createdAt.toISOString()]
        .map(escapeCsv)
        .join(','),
    );
    return [header, ...rows].join('\n');
  }

  async getAuditLogs(tenantId: string) {
    return this.prisma.auditLog.findMany({
      where: { tenantId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  // ==========================================
  // Communication Logs Operations
  // ==========================================

  async createCommLog(dto: CreateCommLogDto, tenantId: string) {
    // Validate client belongs to tenant
    const client = await this.prisma.clientProfile.findFirst({
      where: { id: dto.clientId, user: { tenantId } },
    });
    if (!client) {
      throw new NotFoundException(`Client profile with ID "${dto.clientId}" not found`);
    }

    // Validate agent belongs to tenant
    const agent = await this.prisma.agentProfile.findFirst({
      where: { id: dto.agentId, user: { tenantId } },
    });
    if (!agent) {
      throw new NotFoundException(`Agent profile with ID "${dto.agentId}" not found`);
    }

    return this.prisma.communicationLog.create({
      data: {
        tenantId,
        clientId: dto.clientId,
        agentId: dto.agentId,
        commType: dto.commType,
        summary: dto.summary,
        details: dto.details || null,
      },
    });
  }

  async findCommLogs(clientId: string, tenantId: string) {
    const client = await this.prisma.clientProfile.findFirst({
      where: { id: clientId, user: { tenantId } },
    });
    if (!client) {
      throw new NotFoundException(`Client profile with ID "${clientId}" not found`);
    }

    return this.prisma.communicationLog.findMany({
      where: { clientId, tenantId },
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
      },
      orderBy: { loggedAt: 'desc' },
    });
  }

  // ==========================================
  // Offers Operations
  // ==========================================

  async createOffer(dto: CreateOfferDto, tenantId: string) {
    const listing = await this.prisma.propertyListing.findFirst({
      where: { id: dto.listingId, property: { tenantId } },
    });
    if (!listing) {
      throw new NotFoundException(`Listing with ID "${dto.listingId}" not found`);
    }

    const buyer = await this.prisma.clientProfile.findFirst({
      where: { id: dto.buyerId, user: { tenantId } },
    });
    if (!buyer) {
      throw new NotFoundException(`Buyer client profile with ID "${dto.buyerId}" not found`);
    }

    return this.prisma.offer.create({
      data: {
        tenantId,
        listingId: dto.listingId,
        buyerId: dto.buyerId,
        amount: new Prisma.Decimal(dto.amount),
        status: dto.status || 'PENDING',
      },
    });
  }

  async updateOfferStatus(id: string, status: string, tenantId: string) {
    const offer = await this.prisma.offer.findFirst({
      where: { id, tenantId },
    });

    if (!offer) {
      throw new NotFoundException(`Offer with ID "${id}" not found`);
    }

    return this.prisma.offer.update({
      where: { id },
      data: { status },
    });
  }

  async findOffers(tenantId: string, listingId?: string) {
    return this.prisma.offer.findMany({
      where: {
        tenantId,
        ...(listingId && { listingId }),
      },
      include: {
        listing: {
          include: {
            property: true,
          },
        },
        buyer: {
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

  // ==========================================
  // Deals (Sales Pipeline) Operations
  // ==========================================

  async createDeal(dto: CreateDealDto, tenantId: string) {
    if (dto.offerId) {
      const offer = await this.prisma.offer.findFirst({
        where: { id: dto.offerId, tenantId },
      });
      if (!offer) {
        throw new NotFoundException(`Offer with ID "${dto.offerId}" not found`);
      }
    }

    return this.prisma.deal.create({
      data: {
        tenantId,
        offerId: dto.offerId || null,
        stage: dto.stage,
        value: new Prisma.Decimal(dto.value),
        commission: dto.commission ? new Prisma.Decimal(dto.commission) : null,
      },
    });
  }

  async updateDealStage(id: string, stage: string, tenantId: string) {
    const deal = await this.prisma.deal.findFirst({
      where: { id, tenantId },
    });

    if (!deal) {
      throw new NotFoundException(`Deal with ID "${id}" not found`);
    }

    const closedAt = (stage === 'CLOSED_WON' || stage === 'CLOSED_LOST') ? new Date() : null;

    return this.prisma.deal.update({
      where: { id },
      data: { 
        stage,
        ...(closedAt && { closedAt }),
      },
    });
  }

  async findDeals(tenantId: string) {
    return this.prisma.deal.findMany({
      where: { tenantId },
      include: {
        offer: {
          include: {
            listing: {
              include: {
                property: true,
              },
            },
            buyer: {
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
      orderBy: { createdAt: 'desc' },
    });
  }
}
