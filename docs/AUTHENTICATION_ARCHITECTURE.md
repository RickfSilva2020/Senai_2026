# Arquitetura de autenticação e autorização

**Projeto:** SENAI Virtual 3D  
**Status:** proposta técnica inicial / fundação de autorização  
**Versão:** 0.1

> Importante: este documento descreve a arquitetura aprovada como direção técnica. No estado atual do repositório, não há provedor OIDC configurado, endpoints de login, sessões ou emissão/validação de tokens. O código em `backend/src/auth` é uma fundação de autorização, não um sistema de autenticação pronto para produção.

## 1. Objetivos

- Permitir navegação pública e acesso restrito a recursos educacionais.
- Delegar autenticação a um provedor de identidade compatível com OpenID Connect.
- Aplicar autorização no backend, nunca confiar apenas na interface.
- Minimizar dados pessoais e manter trilha de auditoria de eventos relevantes.
- Evitar exposição de tokens e segredos ao JavaScript do navegador.

## 2. Componentes

| Componente | Responsabilidade |
|---|---|
| Provedor de identidade (IdP) | Login, MFA quando disponível, recuperação de conta e credenciais |
| OIDC Client / Auth Module | Redirecionamento, callback, troca de código e validação OIDC |
| Session Store | Sessões do servidor, expiração e revogação |
| Cookie de sessão | Identificador opaco enviado ao navegador com atributos seguros |
| Users Module | Associação do identificador do IdP ao usuário local e status da conta |
| Roles / Permissions | Papéis e permissões locais (RBAC) |
| Authenticated guard | Exigir identidade autenticada |
| Roles guard | Aplicar papéis exigidos pela rota |
| Audit Module | Registrar login, logout, falhas e alterações administrativas sem registrar segredos |

## 3. Fluxo de autenticação previsto

1. O navegador solicita `GET /auth/login`.
2. O backend cria `state`, `nonce` e parâmetros PKCE (`code_verifier` e `code_challenge`) e os associa a uma transação temporária.
3. O navegador é redirecionado ao IdP usando OIDC Authorization Code Flow.
4. O usuário autentica-se diretamente no IdP. A senha não passa pelo SENAI Virtual 3D.
5. O IdP redireciona para `GET /auth/callback` com um código de autorização.
6. O backend valida `state`, troca o código por tokens no canal servidor-servidor e valida assinatura, emissor, audiência, nonce e validade do ID Token.
7. O backend localiza ou provisiona a conta local, carrega papéis e status.
8. O backend cria uma sessão opaca no armazenamento servidor e envia apenas o cookie de sessão ao navegador.
9. Em chamadas subsequentes, o navegador envia o cookie automaticamente; o backend valida a sessão e executa as guards de autenticação e autorização.
10. No logout, a sessão local é invalidada e, conforme a política do IdP, a sessão no provedor também é encerrada.

## 4. Diagrama de sequência

```mermaid
sequenceDiagram
    participant B as Navegador
    participant A as Backend / Auth
    participant I as Provedor OIDC
    participant S as Session Store
    participant U as Users / RBAC

    B->>A: GET /auth/login
    A->>A: state + nonce + PKCE
    A-->>B: Redirect para IdP
    B->>I: Autenticação
    I-->>B: Redirect /auth/callback?code&state
    B->>A: Callback
    A->>A: Validar state e trocar code
    A->>I: Token endpoint (servidor-servidor)
    I-->>A: ID Token + Access Token
    A->>A: Validar tokens OIDC
    A->>U: Resolver usuário e papéis
    U-->>A: Usuário ativo + roles
    A->>S: Criar sessão
    S-->>A: ID de sessão opaco
    A-->>B: Set-Cookie HttpOnly
    B->>A: API + cookie
    A->>S: Validar sessão
    S-->>A: Principal autenticado
    A->>U: Verificar permissão da rota
    A-->>B: Resposta autorizada / 403
```

## 5. Credenciais, códigos, tokens e sessão

| Dado | Tratamento obrigatório |
|---|---|
| Senha do usuário | Mantida exclusivamente pelo IdP institucional |
| Client secret | Segredo apenas no backend/secret manager; nunca em frontend ou Git |
| Authorization code | Uso único e curta duração; trocado somente pelo backend |
| Code verifier | Gerado e mantido no backend durante a transação OIDC |
| ID Token | Validar assinatura e claims; usar para estabelecer identidade, não como token genérico de API |
| Access Token | Manter no backend quando necessário para chamar APIs autorizadas |
| Refresh Token | Se emitido, armazenar criptografado no servidor, rotacionar e revogar conforme suporte do IdP |
| Cookie | Identificador opaco; `HttpOnly`, `Secure`, `SameSite=Lax` (ou política mais restritiva compatível) e escopo mínimo |
| Sessão | Expiração absoluta e por inatividade; rotação após login e mudança de privilégio; revogação no logout |

**Não fazer:**
- Não guardar access token, refresh token ou ID token em `localStorage` ou `sessionStorage`.
- Não registrar senhas, códigos, tokens, cookies ou segredos em logs.
- Não confiar em papéis enviados pelo cliente.
- Não aceitar tokens sem validar emissor, audiência, assinatura, expiração e demais claims exigidas pelo OIDC.
- Não usar segredo padrão ou valor de desenvolvimento em produção.

## 6. Autorização inicial (RBAC)

Papéis propostos, sujeitos à validação institucional:

| Papel | Escopo inicial |
|---|---|
| `VISITOR` | Conteúdo explicitamente público |
| `STUDENT` | Conteúdo público e recursos de estudante autenticado |
| `INSTRUCTOR` | Recursos de estudante e ferramentas pedagógicas autorizadas |
| `ADMIN` | Administração de usuários, papéis e configurações |

A atribuição de `ADMIN` deve ser controlada, auditada e nunca inferida de dados livres do perfil. A autorização deve combinar papel, propriedade do recurso e contexto quando necessário.

## 7. Rotas propostas

| Método | Rota | Acesso |
|---|---|---|
| GET | `/auth/login` | Público; inicia OIDC |
| GET | `/auth/callback` | Público, mas protegido por state/nonce/PKCE |
| POST | `/auth/logout` | Sessão autenticada + proteção CSRF |
| GET | `/auth/me` | Sessão autenticada |
| GET | `/environments/public` | Público |
| GET | `/environments/restricted` | STUDENT, INSTRUCTOR ou ADMIN |
| POST | `/admin/users/:id/roles` | ADMIN + auditoria |

As rotas são contratos planejados, não endpoints já implementados.

## 8. Controles adicionais

- HTTPS obrigatório em todos os ambientes não locais.
- Cookies seguros e proteção CSRF em operações mutáveis autenticadas por cookie.
- CORS com allowlist explícita; nunca combinar credenciais com origem curinga.
- Rate limiting para login, callback e operações sensíveis.
- Validação estrita de redirect URI e allowlist de destinos pós-login.
- Proteção contra session fixation: renovar sessão após autenticação e elevação de privilégio.
- Logs de auditoria com identificador interno, horário, evento e resultado; sem tokens ou dados excessivos.
- Segredos via secret manager ou variáveis de ambiente injetadas no deploy.
- Política de retenção e minimização de dados pessoais conforme LGPD.

## 9. Variáveis de ambiente futuras

Consultar `backend/.env.example`. Valores reais não devem ser commitados.

## 10. Critérios de aceite para concluir o login real

- [ ] Provedor OIDC institucional escolhido e homologado.
- [ ] Redirect URI e logout URI registrados no IdP.
- [ ] Authorization Code Flow com PKCE S256 funcionando.
- [ ] Validação de state, nonce, assinatura, issuer, audience e expiração testada.
- [ ] Sessão server-side com cookie seguro, rotação, expiração e revogação.
- [ ] Logout local e logout federado definidos e testados.
- [ ] CSRF, CORS, rate limiting e redirect allowlist testados.
- [ ] RBAC carregado do cadastro local confiável.
- [ ] Testes para usuário anônimo, usuário inativo, papel insuficiente e sessão expirada.
- [ ] Auditoria sem exposição de credenciais ou tokens.
- [ ] Revisão de segurança e aprovação humana antes de produção.

## 11. Referências

- [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html)
- [OAuth 2.0 Security Best Current Practice (RFC 9700)](https://www.rfc-editor.org/rfc/rfc9700)
- [Proof Key for Code Exchange (RFC 7636)](https://www.rfc-editor.org/rfc/rfc7636)
- [NestJS Authentication](https://docs.nestjs.com/security/authentication)
- [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [OWASP CSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)
