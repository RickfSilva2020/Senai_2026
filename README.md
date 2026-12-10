# SENAI Virtual 3D

Projeto de ambiente virtual 3D para apoio à formação profissional do SENAI.

## Estado atual

O repositório está na fase de fundação. A primeira entrega organiza a documentação e estabelece uma base de autorização para o futuro backend. Ainda não existe provedor de identidade conectado nem fluxo de login operacional.

## Documentação

- [Arquitetura de autenticação e autorização](docs/AUTHENTICATION_ARCHITECTURE.md)
- [Fundação do backend](backend/README.md)

## Decisões iniciais

- Acesso misto: áreas públicas e áreas restritas.
- Autenticação planejada com OpenID Connect (OIDC), Authorization Code Flow com PKCE.
- Autorização por papéis (RBAC), sempre validada no servidor.
- Tokens e credenciais não devem ser armazenados no navegador.
- Mudanças de segurança e publicação em produção exigem revisão humana.

## Próximas etapas

1. Definir o provedor de identidade institucional.
2. Criar a aplicação NestJS e instalar dependências aprovadas.
3. Integrar OIDC e sessão segura no servidor (BFF).
4. Persistir usuários, papéis e auditoria.
5. Testar login, logout, expiração, revogação e acesso negado.
