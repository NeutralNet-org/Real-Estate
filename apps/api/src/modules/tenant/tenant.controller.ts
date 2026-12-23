import { Controller, Get, Param } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Controller()
export class TenantController {
  constructor(private prisma: PrismaService) {}

  @Get('health')
  async health() {
    await this.prisma.$queryRaw`SELECT 1`;
    return { status: 'ok', service: 'real-estate-api', timestamp: new Date().toISOString() };
  }

  @Get('public/site/:slug')
  async getPublicSite(@Param('slug') slug: string) {
    const tenant = await this.prisma.tenant.findFirst({
      where: { subdomain: slug },
      select: {
        id: true,
        companyName: true,
        subdomain: true,
        domain: true,
        themeConfig: true,
        status: true,
        branches: { select: { id: true, name: true, address: true, phone: true } },
        properties: {
          include: { media: { orderBy: { sortOrder: 'asc' } }, listings: true },
          orderBy: { createdAt: 'desc' },
        },
        knowledgeBase: {
          select: { id: true, title: true, content: true, category: true },
          orderBy: { createdAt: 'asc' },
        },
      },
    });
    return tenant;
  }
}
