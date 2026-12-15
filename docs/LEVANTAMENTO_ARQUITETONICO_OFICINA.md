# Levantamento arquitetônico — Oficina

**Status:** referência inicial fornecida pelo responsável pelo projeto.  
**Uso:** base para o blockout 3D e para orientar o levantamento complementar.  
**Regra:** medidas e características abaixo foram transcritas do desenho fornecido; pontos não especificados permanecem pendentes de medição.

## 1. Geometria geral

| Elemento | Dimensão indicada | Área |
|---|---:|---:|
| Galpão/oficina | 11 m × 55 m | 605 m² |
| Corredor lateral coberto | 2 m × 55 m | 110 m² |
| Conjunto, se contíguo | 13 m × 55 m | 715 m² |

Pé-direito indicado no desenho: **6 m**. Confirmar em campo se a cota corresponde ao piso até a parte inferior da estrutura/forro ou a outro referencial.

## 2. Características arquitetônicas indicadas

- Cobertura de duas águas, com telhas coloniais, cobrindo o galpão e o corredor.
- Fachada curta representada no desenho: fechada, sem portão frontal.
- Paredes rebocadas e lisas, sem marcação aparente de pilares.
- Janelas basculantes indicadas com **2,5 m de altura × 1,3 m de largura**. A quantidade, cotas de peitoril, espaçamentos e posição exata devem ser levantados.
- Portão de correr lateral indicado com **5 m × 4 m**, em telhas galvanizadas, descrito como centralizado na lateral direita. Confirmar o referencial de “direita” em visita ou por planta.
- Pilares indicados com seção de **0,30 m × 0,30 m**; base revestida em tijolo aparente até **1,6 m** e restante rebocado.

## 3. Orientação para o primeiro blockout

Modelar inicialmente apenas:
1. piso e perímetro do galpão;
2. corredor lateral de 2 m, contíguo e coberto;
3. paredes e fachada fechada;
4. cobertura de duas águas em volume simples;
5. pilares do corredor com seção indicada;
6. vãos aproximados de janelas e portão, identificados como provisórios até o levantamento de suas posições.

Não detalhar telhas, esquadrias, tijolos, instalações ou mobiliário nesta primeira passagem. O objetivo do blockout é validar escala, proporção, implantação e circulação.

## 4. Pendências de levantamento

- Confirmar qual lado é o corredor usando um referencial inequívoco (por exemplo: olhando da fachada curta fechada em direção ao comprimento).
- Altura total da cumeeira e inclinação das águas.
- Beirais e balanços da cobertura; estrutura aparente e espaçamento entre tesouras/caibros.
- Quantidade e posição de pilares, incluindo distâncias entre eixos.
- Quantidade, posição, altura de peitoril e espaçamento das janelas.
- Posição exata e sentido de abertura do portão de correr.
- Espessura das paredes, nível do piso, calçadas e desníveis.
- Portas, passagens e demais aberturas não representadas.
- Confirmar em campo todas as medidas críticas antes da modelagem final.

## 5. Critérios de aceite do blockout

- Dimensões gerais configuradas em metros e escala 1:1.
- Galpão com 11 × 55 m e corredor com 2 × 55 m.
- Cobertura representada cobrindo ambos os volumes.
- Pé-direito de 6 m registrado como cota provisória até confirmação do referencial.
- Elementos não medidos claramente marcados como provisórios na cena e na documentação.
- Arquivo-fonte editável no Blender e exportação de teste GLB, após validação visual.
- Revisão humana antes de iniciar detalhamento ou assumir dimensões ainda não confirmadas.

## 6. Implantação e orientação no terreno

A imagem aérea reconstruída e fornecida pelo responsável em 15/12/2026 passa a ser a **referência visual principal da implantação geral da escola**. Ela representa a configuração espacial considerada mais próxima da realidade pelo responsável. Deve orientar a leitura da posição relativa dos blocos, do galpão, do pátio interno e da rua.

A imagem é uma reconstrução visual baseada em vista de satélite, não um levantamento topográfico ou arquitetônico. Portanto:
- Usar a imagem para compreender implantação, orientação e relações visuais entre os volumes.
- Não extrair dimensões exatas, alturas, inclinações ou distâncias métricas apenas da perspectiva.
- Preservar como medidas dimensionais as cotas informadas diretamente pelo responsável e confirmar em campo as que ainda forem provisórias.

### Orientação confirmada do galpão

- O corredor do galpão fica voltado **para dentro do terreno da escola**.
- A fachada lateral externa do galpão fica voltada para a rua. Nela aparecem as janelas basculantes; não há entrada nem muro nesse lado, apenas calçada e rua.
- O pátio e os demais blocos aparecem atrás do conjunto na imagem e ajudam a orientar a implantação geral.
- A outra estrutura com telhado colonial também possui corredor voltado para dentro do terreno. Ela serve apenas como contexto e não faz parte do escopo atual.

### Escopo atual do modelo

Modelar somente o galpão/oficina e seu corredor lateral. Manter a orientação correta em relação à escola: corredor para o interior do terreno e fachada lateral com janelas voltada para a rua.

Não modelar nesta etapa a outra estrutura, pátio, rua, calçadas, muros, escadas ou demais edifícios. Esses elementos poderão ser considerados futuramente se forem necessários para contextualização e após novas referências.

## 7. Referências da fachada lateral voltada para a rua

O responsável forneceu duas capturas do Google Street View, com data exibida de **julho de 2024**, para documentar a fachada externa.

### Observações visuais que podem orientar a modelagem

- A fachada é uma parede lateral longa, clara, rebocada e sem acesso/portão visível nas imagens.
- Há uma sequência de janelas/aberturas retangulares repetidas ao longo da parede.
- As janelas possuem conjuntos de lâminas/painéis horizontais, compatíveis visualmente com as basculantes descritas no levantamento.
- As aberturas aparecem emolduradas por contornos/requadros salientes em tom cinza.
- A parede apresenta uma faixa inferior junto ao passeio, com acabamento e tonalidade diferentes do plano principal.
- A imagem mais aberta mostra a relação da fachada com a rua, o passeio e a esquina/trecho de acesso. A imagem aproximada é a principal referência para estudar o desenho das janelas e seus requadros.

### Limites da interpretação

As capturas são perspectivas do Street View e não permitem obter com precisão:
- quantidade total e espaçamento exato das janelas ao longo dos 55 m;
- dimensões reais dos requadros, espessuras, peitoris e alturas de instalação;
- quantidade exata de lâminas e mecanismo de abertura;
- dimensões e posição de pilares/elementos estruturais atrás ou entre os vãos.

Não deduzir essas medidas por proporção da captura. Para o blockout, os vãos podem ser representados provisoriamente; o detalhamento deve aguardar medição ou novas fotos frontais.

## 8. Referências fotográficas do corredor interno

O responsável forneceu duas fotografias reais do corredor, em 15/12/2026. Elas passam a ser referências visuais diretas para o corredor. As fotografias mostram:

- Corredor longitudinal coberto, com circulação livre no centro.
- Parede do lado interno, junto à oficina, com janelas e pelo menos um vão de porta/portão.
- Lado oposto aberto, protegido por guarda-corpo metálico escuro contínuo.
- Guarda-corpo com montantes e travessas horizontais; há também fechamento em tela/grade em trechos inferiores.
- Pilares repetidos ao longo da borda externa do corredor, com acabamento/revestimento mais escuro na parte inferior e acabamento claro acima.
- Piso revestido com placas quadradas, visivelmente diferente de um piso industrial bruto.
- Face inferior da cobertura com painéis metálicos e estrutura de sustentação aparente.
- Instalações aparentes sob a cobertura, incluindo luminárias e bandejas/eletrocalhas.

### Limites e cuidados

As fotos são perspectivas e não fornecem cotas confiáveis para altura dos pilares, distância entre eixos, altura do guarda-corpo, dimensões das placas, espessuras ou posição exata dos vãos. Não estimar essas medidas como definitivas.

A descrição anterior de telhado colonial cobrindo o galpão e o corredor permanece como informação do desenho geral, mas as fotos do corredor mostram uma face inferior com painéis metálicos. A composição exata da cobertura e a relação entre o telhado principal e essa cobertura do corredor precisam ser confirmadas antes de detalhar o modelo.

### Diretriz de modelagem incremental

Para a próxima versão do blockout, manter galpão e corredor como volumes simples. Em seguida, acrescentar no corredor, em etapa própria e após validação:
1. parede interna com vãos;
2. pilares repetidos;
3. guarda-corpo no lado aberto;
4. piso revestido;
5. cobertura e estrutura aparente;
6. iluminação e instalações aparentes.

Não incluir bancadas, equipamentos, mobiliário ou escada nesta etapa, salvo orientação posterior do responsável.
