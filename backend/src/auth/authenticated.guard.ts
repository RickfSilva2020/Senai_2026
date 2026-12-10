import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { AuthenticatedRequest } from './auth.types';

/**
 * Exige que uma camada de autenticação anterior tenha validado a sessão
 * e anexado um principal confiável à requisição.
 *
 * Este guard NÃO valida tokens, cookies ou sessões por conta própria.
 */
@Injectable()
export class AuthenticatedGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context
      .switchToHttp()
      .getRequest<AuthenticatedRequest>();

    if (!request.user || !request.user.userId || !request.user.active) {
      throw new UnauthorizedException('Autenticação necessária.');
    }

    return true;
  }
}
