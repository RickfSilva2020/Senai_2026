# Índice da documentação — SENAI Virtual 3D

Esta documentação organiza a visão, os requisitos e as orientações técnicas iniciais do projeto. Os documentos são propostas de trabalho: decisões de stack, arquitetura, prazos e escopo devem ser validadas pelo responsável antes de orientar implementação irreversível.

## Documentos

| Documento | Finalidade |
|---|---|
| [Plano diretor](PLANO_DIRETOR.md) | Visão, objetivos, escopo do piloto, premissas e governança. |
| [Requisitos](REQUISITOS.md) | Requisitos funcionais, não funcionais e critérios de aceite. |
| [Arquitetura](ARQUITETURA.md) | Arquitetura proposta, módulos, tecnologias candidatas e segurança. |
| [Roadmap](ROADMAP.md) | Etapas, entregas e sequência sugerida de desenvolvimento. |
| [Pipeline 3D](PIPELINE_3D.md) | Levantamento dos espaços, produção no Blender e otimização dos ativos. |
| [Agentes de IA](AGENTES_IA.md) | Papéis, limites, fluxo de trabalho e revisão das contribuições dos agentes. |
| [Decisões técnicas](DECISOES_TECNICAS.md) | Registro de decisões e pontos que ainda precisam de validação. |

## Organização do repositório

- `apps/web`: aplicação web e experiência de navegação 3D.
- `apps/api`: API e serviços de backend, previstos para as etapas em que forem necessários.
- `packages`: tipos, contratos, validações e componentes compartilháveis.
- `assets-3d/source-blender`: arquivos-fonte de modelagem.
- `assets-3d/exports-glb`: modelos exportados para a aplicação.
- `assets-3d/textures`: texturas e recursos visuais.
- `infrastructure`: configurações de infraestrutura e implantação.
- `scripts`: automações de apoio ao desenvolvimento.

## Regras de governança

1. Trabalhar em tarefas pequenas, com escopo e critérios de aceite explícitos.
2. Não sobrescrever arquivos-fonte nem remover ativos sem autorização.
3. Registrar decisões arquiteturais relevantes e suas justificativas.
4. Exigir revisão humana para segurança, autenticação, permissões, custos, publicação e mudanças estruturais.
5. Validar desempenho e usabilidade em PC, tablet, celular e telas touch.
6. Não incluir dados pessoais, imagens ou ambientes restritos sem autorização apropriada.
