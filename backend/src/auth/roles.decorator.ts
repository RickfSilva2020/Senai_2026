import { SetMetadata } from '@nestjs/common';
import type { UserRole } from './auth.types';

export const REQUIRED_ROLES_KEY = 'required_roles';

/**
 * Declara os papéis locais necessários para acessar uma rota.
 * A verificação efetiva é feita por RolesGuard no servidor.
 */
export const Roles = (...roles: UserRole[]) =>
  SetMetadata(REQUIRED_ROLES_KEY, roles);
