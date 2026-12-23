import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { BookViewingDto } from './dto/book-viewing.dto';
import { ViewingStatus } from '@hybo/shared';

@Injectable()
export class ViewingService {
  constructor(private prisma: PrismaService) {}

  async bookViewing(dto: BookViewingDto, tenantId: string) {
    // Validate listing belongs to tenant
    const listing = await this.prisma.propertyListing.findFirst({
      where: { id: dto.listingId, property: { tenantId } },
    });
    if (!listing) {
      throw new NotFoundException(`Listing with ID "${dto.listingId}" not found`);
    }

    // Validate client profile belongs to tenant
    const client = await this.prisma.clientProfile.findFirst({
      where: { id: dto.clientId, user: { tenantId } },
    });
    if (!client) {
      throw new NotFoundException(`Client profile with ID "${dto.clientId}" not found`);
    }

    // Validate agent profile belongs to tenant
    const agent = await this.prisma.agentProfile.findFirst({
      where: { id: dto.agentId, user: { tenantId } },
    });
    if (!agent) {
      throw new NotFoundException(`Agent profile with ID "${dto.agentId}" not found`);
    }

    return this.prisma.propertyViewing.create({
      data: {
        listingId: dto.listingId,
        clientId: dto.clientId,
        agentId: dto.agentId,
        viewingDate: new Date(dto.viewingDate),
        status: 'SCHEDULED',
      },
    });
  }

  async findViewings(tenantId: string, query: { agentId?: string; clientId?: string }) {
    return this.prisma.propertyViewing.findMany({
      where: {
        listing: {
          property: {
            tenantId,
          },
        },
        ...(query.agentId && { agentId: query.agentId }),
        ...(query.clientId && { clientId: query.clientId }),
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
      orderBy: { viewingDate: 'asc' },
    });
  }

  async findOne(id: string, tenantId: string) {
    const viewing = await this.prisma.propertyViewing.findFirst({
      where: {
        id,
        listing: {
          property: {
            tenantId,
          },
        },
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
    });

    if (!viewing) {
      throw new NotFoundException(`Viewing with ID "${id}" not found`);
    }

    return viewing;
  }

  async checkIn(id: string, tenantId: string) {
    const viewing = await this.prisma.propertyViewing.findFirst({
      where: {
        id,
        listing: {
          property: {
            tenantId,
          },
        },
      },
    });

    if (!viewing) {
      throw new NotFoundException(`Viewing with ID "${id}" not found`);
    }

    return this.prisma.propertyViewing.update({
      where: { id },
      data: {
        checkedInAt: new Date(),
      },
    });
  }

  async checkOut(id: string, notes: string, tenantId: string) {
    const viewing = await this.prisma.propertyViewing.findFirst({
      where: {
        id,
        listing: {
          property: {
            tenantId,
          },
        },
      },
    });

    if (!viewing) {
      throw new NotFoundException(`Viewing with ID "${id}" not found`);
    }

    return this.prisma.propertyViewing.update({
      where: { id },
      data: {
        checkedOutAt: new Date(),
        status: 'COMPLETED',
        notes,
      },
    });
  }

  async submitFeedback(id: string, feedback: string, userId: string, tenantId: string) {
    const viewing = await this.prisma.propertyViewing.findFirst({
      where: {
        id,
        listing: {
          property: {
            tenantId,
          },
        },
      },
      include: {
        client: true,
      },
    });

    if (!viewing) {
      throw new NotFoundException(`Viewing with ID "${id}" not found`);
    }

    // Security Block: Ensure the user submitting feedback is the client assigned to the tour
    if (viewing.client.userId !== userId) {
      throw new ForbiddenException('Security Block: You are not authorized to submit feedback for this appointment.');
    }

    return this.prisma.propertyViewing.update({
      where: { id },
      data: {
        feedback,
      },
    });
  }

  async cancelViewing(id: string, tenantId: string) {
    const viewing = await this.prisma.propertyViewing.findFirst({
      where: {
        id,
        listing: {
          property: {
            tenantId,
          },
        },
      },
    });

    if (!viewing) {
      throw new NotFoundException(`Viewing with ID "${id}" not found`);
    }

    return this.prisma.propertyViewing.update({
      where: { id },
      data: {
        status: 'CANCELLED',
      },
    });
  }
}
