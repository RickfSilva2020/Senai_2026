import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { REQUIRED_ROLES_KEY } from './roles.decorator';
import type { AuthenticatedRequest, UserRole } from './auth.types';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(
      REQUIRED_ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    // Rotas sem @Roles permanecem sob a política de autenticação da rota.
    if (!requiredRoles?.length) return true;

    const request = context
      .switchToHttp()
      .getRequest<AuthenticatedRequest>();
    const principal = request.user;

    if (!principal || !principal.userId || !principal.active) {
      throw new UnauthorizedException('Autenticação necessária.');
    }

    const hasRequiredRole = requiredRoles.some((role) =>
      principal.roles.includes(role),
    );

    if (!hasRequiredRole) {
      throw new ForbiddenException('Você não possui permissão para este recurso.');
    }

    return true;
  }
}
