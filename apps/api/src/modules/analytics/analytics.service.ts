import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getDashboardSummary(tenantId: string) {
    // 1. Revenue Aggregate Sum (completed payments)
    const paymentsSum = await this.prisma.payment.aggregate({
      where: { tenantId, status: 'COMPLETED' },
      _sum: { amount: true },
    });
    const grossRevenue = paymentsSum._sum.amount ? parseFloat(paymentsSum._sum.amount.toString()) : 0;

    // 2. Occupancy Rate (rented properties / total properties)
    const totalProperties = await this.prisma.property.count({ where: { tenantId } });
    const rentedProperties = await this.prisma.property.count({ where: { tenantId, status: 'RENTED' } });
    const occupancyRate = totalProperties > 0 ? Math.round((rentedProperties / totalProperties) * 100) : 0;

    // 3. Lead Funnel Metrics
    const enquiriesCount = await this.prisma.enquiry.count({ where: { tenantId } });
    const offersCount = await this.prisma.offer.count({ where: { tenantId } });
    const closedDealsCount = await this.prisma.deal.count({ where: { tenantId, stage: 'CLOSED_WON' } });

    const enquiryToOfferRatio = enquiriesCount > 0 ? Math.round((offersCount / enquiriesCount) * 100) : 0;
    const offerToDealRatio = offersCount > 0 ? Math.round((closedDealsCount / offersCount) * 100) : 0;

    // 4. Financial Pipeline value (sum of open deals values)
    const openDealsSum = await this.prisma.deal.aggregate({
      where: { tenantId, stage: { in: ['PIPELINE', 'UNDER_CONTRACT'] } },
      _sum: { value: true },
    });
    const activePipelineValue = openDealsSum._sum.value ? parseFloat(openDealsSum._sum.value.toString()) : 0;

    return {
      grossRevenue,
      occupancy: {
        total: totalProperties,
        rented: rentedProperties,
        rate: occupancyRate,
      },
      funnel: {
        enquiries: enquiriesCount,
        offers: offersCount,
        dealsClosed: closedDealsCount,
        enquiryToOfferRatio,
        offerToDealRatio,
      },
      activePipelineValue,
    };
  }

  async getAgentLeaderboard(tenantId: string) {
    const agents = await this.prisma.agentProfile.findMany({
      where: { user: { tenantId } },
      include: {
        user: {
          select: {
            email: true,
          },
        },
        _count: {
          select: {
            properties: true,
            viewings: true,
          },
        },
        commissions: {
          where: { status: 'PAID' },
          select: {
            amount: true,
          },
        },
      },
    });

    return agents.map(agent => {
      const totalCommissionsEarned = agent.commissions.reduce((sum, c) => sum + parseFloat(c.amount.toString()), 0);
      return {
        id: agent.id,
        email: agent.user.email,
        assignedProperties: agent._count.properties,
        viewingsHosted: agent._count.viewings,
        commissionsEarned: totalCommissionsEarned,
      };
    }).sort((a, b) => b.commissionsEarned - a.commissionsEarned);
  }
}
