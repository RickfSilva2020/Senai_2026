export const USER_ROLES = [
  'VISITOR',
  'STUDENT',
  'INSTRUCTOR',
  'ADMIN',
] as const;

export type UserRole = (typeof USER_ROLES)[number];

/**
 * Identidade local já autenticada por uma camada confiável.
 * Não preencher este objeto diretamente com dados enviados pelo navegador.
 */
export interface AuthenticatedPrincipal {
  /** Identificador interno e estável do usuário no SENAI Virtual. */
  userId: string;
  /** Identificador do sujeito no provedor OIDC (issuer + subject). */
  subject: string;
  roles: UserRole[];
  active: boolean;
}

export interface AuthenticatedRequest {
  user?: AuthenticatedPrincipal;
}
