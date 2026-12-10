# Backend — fundação de autenticação

A arquitetura planejada utiliza NestJS e OpenID Connect. Este diretório ainda não é uma aplicação NestJS executável: o repositório não possuía estrutura ou dependências de backend quando esta fundação foi adicionada.

## Conteúdo disponível

- `src/auth/auth.types.ts`: tipos de identidade e papéis locais.
- `src/auth/roles.decorator.ts`: decorator para declarar papéis exigidos.
- `src/auth/authenticated.guard.ts`: bloqueia requisições sem principal autenticado.
- `src/auth/roles.guard.ts`: aplica RBAC sobre principal autenticado.

As guards pressupõem que um middleware/guard de autenticação confiável, a ser integrado com OIDC, já tenha validado a sessão e anexado `request.user`. Elas não decodificam nem validam JWT e não devem ser tratadas como mecanismo de login.

## Integração futura

1. Criar aplicação NestJS e definir versões/dependências.
2. Selecionar o IdP institucional (por exemplo, Microsoft Entra ID ou outro OIDC homologado).
3. Implementar Authorization Code Flow com PKCE usando biblioteca OIDC mantida.
4. Armazenar transações e sessões no servidor (Redis ou armazenamento equivalente).
5. Registrar guards no módulo e aplicar em controllers.
6. Criar testes unitários e e2e para os cenários da documentação.

## Configuração

Copie `.env.example` para o ambiente local somente quando a aplicação OIDC for implementada. Não coloque segredos reais no repositório.
