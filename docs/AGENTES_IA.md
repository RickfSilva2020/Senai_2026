# Diretrizes para agentes de IA

## Princípio
O responsável coordena manualmente. Agentes atuam como especialistas sob demanda, com escopo delimitado, entregáveis verificáveis e revisão humana.

## Papéis sugeridos
- **Arquiteto/tech lead:** avaliar stack, módulos, contratos e riscos.
- **Especialista 3D/Blender:** analisar referências, lacunas, escala, modelagem e exportação.
- **Desenvolvedor 3D/web:** implementar carregamento, câmera, controles, colisões e tratamento de erros.
- **QA/desempenho:** criar testes, medir carregamento/FPS/memória e registrar falhas.
- **Revisor de segurança:** verificar dependências, exposição de dados, permissões e segredos.

## Formato obrigatório de tarefa
1. Objetivo.
2. Contexto e arquivos permitidos.
3. Escopo incluído.
4. Fora de escopo.
5. Entregáveis.
6. Critérios de aceite.
7. Testes exigidos.
8. Riscos e dúvidas para decisão humana.

## Regras
- Preferir branches e pull requests.
- Não alterar arquitetura sem aprovação.
- Não sobrescrever fontes originais.
- Não contratar serviços, gerar custos ou publicar sem aprovação.
- Não adicionar dependências sem justificar benefício e manutenção.
- Não inventar medidas.
- Não inserir credenciais ou dados pessoais.
- Não alterar arquivos fora do escopo.
- Informar limitações e testes não executados.

## Revisão humana obrigatória
Stack/arquitetura, autenticação/permissões, custos, publicação, remoção de ativos, ampliação de escopo e integrações institucionais.

## Relatório de conclusão
Informar tarefa/branch, arquivos alterados, decisões, testes e resultados, limitações, riscos, pendências e evidências.