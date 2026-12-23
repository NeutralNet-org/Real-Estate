import { Injectable, NestMiddleware, BadRequestException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { TenantService } from '../../modules/tenant/tenant.service';

@Injectable()
export class TenantMiddleware implements NestMiddleware {
  constructor(private tenantService: TenantService) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const tenantHeader = req.headers['x-tenant-id'] as string;
    const tenantSlugHeader = req.headers['x-tenant-slug'] as string;

    let tenant = null;

    if (tenantHeader) {
      tenant = await this.tenantService.findById(tenantHeader).catch(() => null);
    } else if (tenantSlugHeader) {
      tenant = await this.tenantService.findBySubdomain(tenantSlugHeader);
    } else {
      const host = req.hostname || req.headers.host || '';
      const cleanHost = host.split(':')[0];
      const baseDomain = process.env.BASE_DOMAIN || 'hybo-realestate.com';

      if (cleanHost.endsWith(baseDomain) && cleanHost !== baseDomain) {
        const subdomain = cleanHost.replace(`.${baseDomain}`, '');
        tenant = await this.tenantService.findBySubdomain(subdomain);
      } else if (
        cleanHost !== baseDomain &&
        cleanHost !== 'localhost' &&
        cleanHost !== '127.0.0.1' &&
        !cleanHost.endsWith('.onrender.com')
      ) {
        tenant = await this.tenantService.findByDomain(cleanHost);
      }
    }

    // Fallback to the primary demo tenant on shared hosting / localhost when no tenant matched
    if (!tenant) {
      tenant = await this.tenantService.findBySubdomain('demo');
    }

    if (!tenant) {
      throw new BadRequestException(
        'Invalid or missing tenant context. Provide a valid subdomain, domain, X-Tenant-Slug, or X-Tenant-ID header.',
      );
    }

    (req as any).tenant = tenant;
    (req as any).tenantId = tenant.id;

    next();
  }
}
