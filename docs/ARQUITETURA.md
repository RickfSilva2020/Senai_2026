# Arquitetura técnica — proposta inicial

## Diretriz
Começar com a menor arquitetura capaz de validar o ambiente 3D. Evitar backend, banco de dados e infraestrutura distribuída antes de necessidade comprovada.

## Stack candidata
- TypeScript.
- React + Vite.
- Three.js com React Three Fiber e Drei.
- Blender para modelagem.
- GLB/glTF para entrega de ativos.
- Vitest e Playwright para testes.

A stack não está fechada. Criar prova técnica que valide carregamento GLB, controles touch, colisões, desempenho e manutenção antes de fixar dependências.

## Módulos web sugeridos
- `features/virtual-environment`: experiência principal.
- `engine3d`: cena, câmera, controles, colisões e carregadores.
- `components`: interface reutilizável.
- `services`: carregamento e serviços auxiliares.

Backend e administração ficam postergados. Quando necessários, avaliar monólito modular e API tipada antes de serviços independentes.

## Estrutura sugerida
```
apps/
  web/src/
    app/
    components/
    features/virtual-environment/
    engine3d/{core,cameras,controls,collisions,loaders}/
    services/
  api/                 # futuro
packages/
  shared-types/
  scene-schema/
assets-3d/
  source-blender/
  exports-glb/
  textures/
  references/
docs/
scripts/
```

## Compatibilidade e desempenho
WebGL2 é a base candidata a testar. WebGPU é opcional e não deve ser requisito. Medir carregamento, FPS, memória e tamanho dos ativos em hardware real. Não fixar metas numéricas sem selecionar dispositivos e recorte de referência.

## Segurança e privacidade
Áreas restritas exigirão autorização no servidor e proteção dos próprios ativos e APIs. Ocultar objetos no cliente não é controle de acesso. OIDC, RBAC e auditoria serão avaliados quando a fase de autenticação for planejada. Nunca versionar credenciais.

## Pendências
Recorte físico; modo de navegação; dispositivos mínimos; hospedagem/CDN; momento de backend; política para arquivos grandes/Git LFS. Registrar decisões aprovadas em DECISOES_TECNICAS.md.