# Plano de execução — primeira frente 3D

## Objetivo
Entregar um recorte realista e navegável das instalações como prova de produção e validação da experiência SENAI Virtual 3D.

## Seleção do recorte
O responsável deverá escolher o ambiente. Priorizar um espaço autorizado, com fotografias de vários ângulos, medidas acessíveis, relevância visual e complexidade controlada. Não presumir qual oficina, corredor ou laboratório será modelado.

## Entregáveis
1. Inventário das referências, com origem e observações.
2. Croqui/planta simplificada com dimensões e fonte de cada medida.
3. Arquivo-fonte Blender organizado.
4. Modelo GLB/glTF exportado.
5. Visualizador web com carregamento, câmera, navegação e reset.
6. Limites/colisões básicos.
7. Relatório de desempenho e compatibilidade.
8. Instruções para reproduzir exportação e execução.

## Etapas
### A — Levantamento
Inventariar fotos sem alterar originais; identificar vistas, referências dimensionais, obstruções e lacunas. Marcar cada medida como verificada, estimada ou desconhecida. Obter validação antes de detalhar.

### B — Blockout
Criar volumes simples de piso, paredes, vãos e elementos estruturais. Definir escala em metros, origem e eixos. Comparar proporções com as referências e solicitar aprovação.

### C — Modelagem
Priorizar arquitetura e equipamentos de maior impacto. Usar materiais PBR com parcimônia, nomes claros e objetos agrupados por função. Evitar microdetalhes invisíveis na distância de navegação.

### D — Otimização/exportação
Reduzir geometria desnecessária, compartilhar materiais, instanciar objetos repetidos e avaliar LOD quando útil. Exportar GLB/glTF e verificar escala, orientação, texturas e materiais. Draco/Meshopt e KTX2 são opções a testar, não obrigações.

### E — Visualizador
Criar estado de carregamento e tratamento de falhas; câmera e controles para mouse/teclado e toque; limites de navegação; botão de retorno à posição inicial; instruções simples.

### F — Validação
Testar em PC, tablet e celular reais. Registrar dispositivo, navegador, tempo de carregamento, FPS observado, tamanho dos ativos e problemas. Corrigir falhas críticas antes de expandir.

## Critérios de aceite
- proporções principais comparadas com medidas/referências confiáveis;
- modelo abre no navegador sem software de autoria;
- navegação e reset funcionam;
- controles são utilizáveis por mouse/teclado e toque;
- sem erros visuais graves ou materiais ausentes;
- relatório de testes e limitações entregue;
- fontes, exportações e instruções organizadas;
- aprovação explícita do responsável.

Não implementar login, CMS, painel, mapa completo, visitas guiadas, backend ou integrações nesta etapa sem autorização específica.