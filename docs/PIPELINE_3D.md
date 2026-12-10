# Pipeline de produção 3D

## 1. Referências e levantamento
Fotografias são referências visuais, não substitutos automáticos de levantamento dimensional. Para cada imagem registrar arquivo, origem/data se conhecida, ambiente, direção aproximada, elementos identificáveis, áreas ocultas e restrições de uso. Para cada medida registrar valor, unidade, método, fonte e confiança:
- **Verificada:** planta confiável ou levantamento físico.
- **Estimada:** inferida a partir de referência dimensional conhecida.
- **Desconhecida:** evidência insuficiente.

Nunca apresentar estimativa como medida confirmada. Preservar os originais.

## 2. Preparação no Blender
Proposta: unidades métricas, escala em metros, origem e orientação documentadas, coleções separadas por arquitetura, mobiliário, equipamentos, iluminação e colisores. Usar nomes estáveis e legíveis. Manter fontes em `assets-3d/source-blender`.

## 3. Modelagem
Ordem: piso/limites; paredes, pilares, teto e aberturas; portas/janelas; equipamentos e mobiliário principais; sinalização; detalhes secundários. Priorizar proporção, silhueta e leitura espacial. Modularizar elementos repetidos e evitar detalhes sem impacto perceptível.

## 4. Materiais e iluminação
Preferir PBR compatível com glTF. Dimensionar texturas conforme proximidade e importância. Compartilhar materiais quando possível. Evitar transparências e shaders caros sem necessidade. Validar aparência no navegador, não apenas no Blender. Usar imagens e marcas somente com autorização.

## 5. Otimização
Avaliar triângulos, draw calls, resolução e quantidade de texturas, materiais duplicados, geometria oculta, objetos repetidos, LOD, tamanho final, tempo de carregamento e memória. Testar Draco/Meshopt e KTX2 apenas quando a cadeia de ferramentas e navegadores demonstrar compatibilidade e ganho.

## 6. Exportação
Formato preferencial: GLB/glTF. Conferir escala, orientação, transformações, nomes, materiais, texturas e ausência de dependências locais quebradas. Abrir em ferramenta independente e no navegador. Guardar em `assets-3d/exports-glb`, separado das fontes.

## 7. Integração web
O carregador deve exibir progresso, capturar erros, liberar recursos ao desmontar a cena, evitar carregamentos duplicados e permitir posicionamento/configuração sem editar a fonte. Considerar carregamento progressivo quando fizer sentido.

## 8. Versionamento
Avaliar Git LFS antes de adotar, considerando tamanho dos arquivos, frequência de alteração e limites do plano. Não versionar caches, renders temporários, backups automáticos ou exportações descartáveis.

## Estrutura
```
assets-3d/
  source-blender/
  exports-glb/
  textures/
  references/
  documentation/
```
Não enviar material sensível ou não autorizado a repositório público.