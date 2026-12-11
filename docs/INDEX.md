# Índice da documentação — SENAI Virtual 3D

A prioridade de execução é a primeira frente 3D. Os demais módulos só serão detalhados após a validação desse marco.

## Leitura recomendada
1. [Plano diretor](PLANO_DIRETOR.md) — visão, escopo e governança.
2. [Plano da primeira frente 3D](PLANO_FRENTE_3D.md) — entregáveis, etapas e critérios de aceite imediatos.
3. [Levantamento da oficina](LEVANTAMENTO_OFICINA.md) — dimensões iniciais, esquema e dados pendentes.
4. [Pipeline 3D](PIPELINE_3D.md) — levantamento, Blender, materiais, exportação e otimização.
5. [Requisitos](REQUISITOS.md) — requisitos funcionais e não funcionais.
6. [Arquitetura](ARQUITETURA.md) — tecnologias candidatas e limites técnicos.
7. [Roadmap](ROADMAP.md) — marcos e dependências.
8. [Agentes de IA](AGENTES_IA.md) — papéis, delegação e revisão.
9. [Decisões técnicas](DECISOES_TECNICAS.md) — decisões aprovadas e pendências.

## Organização do repositório
- `apps/web`: aplicação web e experiência 3D.
- `apps/api`: backend futuro; não é prioridade do primeiro marco.
- `packages`: contratos, tipos e utilitários compartilháveis.
- `assets-3d/source-blender`: arquivos-fonte de modelagem.
- `assets-3d/exports-glb`: modelos exportados.
- `assets-3d/textures`: texturas.
- `assets-3d/references`: referências visuais autorizadas.
- `assets-3d/documentation`: documentação de ativos.
- `infrastructure`: infraestrutura futura.
- `scripts`: automações de apoio.

## Governança
- Trabalhar em tarefas pequenas e verificáveis.
- Preservar fotografias e arquivos-fonte originais.
- Não inventar medidas; registrar fonte e grau de confiança.
- Não incluir imagens de pessoas, áreas sensíveis ou informações restritas sem autorização.
- Exigir revisão humana para segurança, autenticação, permissões, custos, publicação e mudanças estruturais.
- Não iniciar módulos posteriores antes do aceite da primeira frente 3D.

## Ambiente 3D — Oficina

- [Levantamento arquitetônico da oficina](LEVANTAMENTO_ARQUITETONICO_OFICINA.md): dimensões, características visíveis, diretrizes do blockout e pendências de medição.
