import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '@hybo/shared';
import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    const request = context.switchToHttp().getRequest();
    const user = request.user;
    const tenantId = request.tenantId;

    if (!user) {
      return false;
    }

    // Multi-tenant check: Block cross-tenant access.
    // SUPER_ADMIN role can cross-manage tenants (e.g. system management).
    if (user.role !== UserRole.SUPER_ADMIN && user.tenantId !== tenantId) {
      throw new ForbiddenException('Access Denied: User tenant context mismatch.');
    }

    if (!requiredRoles) {
      return true;
    }

    return requiredRoles.includes(user.role);
  }
}
