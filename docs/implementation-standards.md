# Padrão de implementação

## Comentários de manutenção

Escreva comentários de código em português, inclusive nos pares HTML em inglês. Use nomes reais de arquivos, classes, atributos e eventos. Um cabeçalho curto pode indicar a responsabilidade de um CSS ou JS; divisões `/* --- Área --- */` em CSS e `// --- Responsabilidade ---` em JS ajudam a localizar blocos extensos. No HTML, comente apenas fronteiras não evidentes, como a dependência de ordem dos scripts.

Explique perto do trecho a razão de uma exceção, a relação com outro arquivo e o efeito de ajustar um parâmetro. Evite narrar propriedades, variáveis e instruções óbvias. Não numere blocos, mantenha código morto comentado nem registre comportamento sem confirmar no código. Comentários novos não devem alterar a ordem de seletores, declarações, scripts ou nós HTML. O mapa de páginas e responsabilidades fica no [README](../README.md#mapa-do-código).

## Fundo global

`css/base.css` aplica a textura repetida `assets/images/lousa-textura-seamless.webp` ao elemento `html`, exibida em 80 × 80 px, com `--color-background` como fallback sólido (#1d272b). O `body` permanece transparente para que a textura continue sem reiniciar entre páginas curtas, conteúdo e a área de rolagem. Fundos próprios de capas, cards e outros componentes continuam em suas regras específicas.

As texturas de giz são compartilhadas por todas as páginas. `js/chalk-textures.js` acrescenta ao `body` uma única camada decorativa `.chalk-page__texture`, definida em `css/components.css`, independente das seções. As imagens `001.png` e `002.png` alternam em faixas com a largura da página e a proporção original das imagens. As faixas se sobrepõem em 20% da largura para suavizar as transições. As marcas `019.png`, `033.png`, `034.png`, `038.png` e `040.png` entram em sequência cíclica, sobrepondo as transições entre faixas; a sequência recomeça quando as opções se esgotam. O script acompanha a altura e a largura da página para preencher também conteúdo que muda após o carregamento. Cada imagem recebe uma máscara de alfa vertical: transparente nas extremidades, opaca entre 26,44% e 83,65%, sem adicionar cor. As marcas adicionais têm opacidade de 0,4 no desktop e 0,3 no mobile. A camada não captura eventos e é recortada apenas no limite da página para impedir rolagem horizontal. As imagens ficam em `assets/images/textures/`, com prefixos `chalk-` e `scratch-` para distinguir arquivos de mesmo nome; a textura fina de lousa no elemento `html` continua como fundo de base.

## Composição inicial da home

A home em português e inglês mostra os três rascunhos ao lado do texto da primeira seção. As imagens Project Image 2 e 3 ficam empilhadas na coluna visual da seção Designólogo. A geometria fica em `css/index.css`, sem token ou componente global novo. `js/motion/motion-home.js` revela os rascunhos com a abertura da home e as duas imagens com a entrada da definição de Designólogo. Os logos inferiores mantêm os gatilhos individuais de rolagem.

Este documento traduz as diretrizes do repositório em decisões práticas para páginas e seções novas. Ele complementa, mas não substitui, `agents.md`; quando houver um nó Figma, a especificação desse nó continua sendo a fonte de verdade visual.

## Personalidade e arquétipo em Web Design

Na primeira seção de arquétipo (`data-project="spaces-title"`), telas de até 640 px mostram somente a carta central, de costas antes da revelação e de frente depois. `js/web-design-personality.js` usa `deviceorientation` sem solicitar permissão e aplica a inclinação, brilho e paralaxe à mesma carta nas duas faces. A orientação inicial calibra o centro; o movimento fica limitado e só é processado com a seção visível. Navegadores que exigem permissão não recebem dados sem autorização: o arraste do dedo oferece a interação alternativa. Movimento reduzido desativa a reação. As demais seções e o leque no desktop mantêm seu comportamento.

Cada bloco `.web-design-project__meta` inicia uma timeline em `motion-intros.js` quando seu topo alcança 80% da janela. Seus itens entram em sequência sem novos gatilhos de scroll: cada borda se desenha, seguida pelo rótulo e conteúdo; depois entram o subtítulo da paleta, as amostras e o subtítulo da personalidade. O radar espera tanto o fim dessa sequência quanto seu topo alcançar 65% da janela. Em `web-design-personality.js`, o leque espera o topo do palco chegar a 55% da janela. Cada carta começa abaixo da janela no seu próprio turno e sobe ao leque, sem alteração de opacidade. As entradas começam a cada 0,17 s, duram 0,36 s e terminam com um retorno discreto; a flutuação de cada carta começa assim que ela pousa. As alturas finais variam pouco para manter a composição orgânica. Somente a área visual de cada carta recebe cliques do ponteiro; o controle do leque continua acessível pelo teclado. Em movimento reduzido, os elementos ficam visíveis sem essa sequência. As páginas PT/EN de Web Design não carregam `smooth-scroll.js`, deixando a roda do mouse com rolagem nativa; a prévia do site mantém sua rolagem própria.

Em cada projeto, os subtítulos da paleta e do radar repetem a tipografia dos rótulos de metadados. As amostras da paleta têm largura máxima de 104 px por coluna e bloco de cor de 42 px. A prévia rolável acompanha a altura total dos detalhes até o fim do radar no desktop; em uma coluna, mantém altura própria. `motion-intros.js` revela cada amostra em sequência após a entrada da paleta. `web-design-personality.js` interpola os vértices dos cinco hexágonos, um por nível da escala de 0 a 5, a partir do centro do SVG junto com os eixos; depois desloca os seis pontos do centro às notas, desenha o contorno da área e revela o preenchimento em fade-in. Os pontos aumentam discretamente no hover. Movimento reduzido apresenta tudo imediatamente e sem transição no hover.

O sexto eixo usa “Descontraído” em português e “Relaxed” em inglês; a explicação da tooltip permanece a mesma. A tooltip mostra o nome do aspecto em maiúsculas e cor secundária, a descrição e a nota no formato `valor/5` num círculo sobreposto à direita. As notas de 0 a 5 ficam em `data-score` nos seis itens de `.web-design-personality__data` de cada projeto, nas páginas PT e EN; o texto de cada item deve repetir a mesma nota para o fallback sem JavaScript. Marcadores com a mesma posição, sobretudo os de nota zero no centro, listam todos os aspectos coincidentes em linhas empilhadas. O título “Arquétipo” fica centralizado e em maiúsculas pela regra local do case.

As versões PT e EN de `web-design.html` guardam as seis notas na lista HTML do radar e o nome e a justificativa do arquétipo no painel de resultado de cada projeto. Essa é a fonte editorial de cada instância e também o fallback quando JavaScript está indisponível. O radar ocupa a área antes usada pelo mockup, dentro de `.web-design-project__details`; a subseção `.web-design-personality` vem após o corpo do case e contém o leque. `js/web-design-personality.js` lê os dados do mesmo artigo, desenha o SVG do radar e adiciona os controles e as cartas. As sete imagens JPG em `assets/images/web-design/arquetipos/` medem 1024 × 2000 px e já incluem moldura e texto: `costas.jpg` é o verso comum e cada instância prepara somente a própria frente quando se aproxima do viewport.

`css/project-web-design.css` contém a geometria do radar e do leque, as faces 3D e os ajustes responsivos exclusivos desta página. A superfície da tooltip foi compartilhada com `.case-pin-indicator a span` em `css/components.css`; os links e a lógica do indicador não foram alterados. O componente reutiliza `window.portfolioMotion` para entrada e sequência de revelação, com fallback de `IntersectionObserver` e revelação imediata quando GSAP não estiver disponível ou houver preferência por movimento reduzido. Nenhum token global novo foi necessário.

As seis paletas de Web Design seguem a composição visual das amostras do case Design System: número, código hexadecimal e bloco de cor com marcador. Cada projeto mantém as três cores apresentadas anteriormente e acrescenta três neutros ou variações editoriais; esses acréscimos não representam tokens oficiais das marcas. A flutuação das cartas é contínua enquanto o leque está visível e cessa na escolha. Na revelação, a carta ocupa a coluna esquerda em sua largura real, evitando a ampliação final por `scale`; a justificativa ocupa a direita. A face frontal sai da rotação 3D depois da virada, preservando a nitidez do JPG. Depois da revelação, a camada de reflexo acompanha o ponteiro sem trocar de animação no hover; a inclinação afeta a moldura inteira e uma camada separada de sombra se desloca em sentido oposto. As coordenadas usam o destino fixo da carta para evitar realimentação entre inclinação e posição do ponteiro. O efeito usa CSS e GSAP já presente na página; um shader WebGL acrescentaria um contexto gráfico e manutenção sem necessidade para estas imagens estáticas. Movimento reduzido desativa flutuação, reflexo animado e reação ao ponteiro. As tooltips dos eixos explicam o significado de cada aspecto; as notas permanecem no HTML e nos nomes acessíveis dos controles.

O resultado editorial do arquétipo usa quatro blocos semânticos em cada idioma: definição geral, aspectos personológicos, contexto do projeto e aspectos do radar no projeto. A classe local `.web-design-personality__copy-block` formata subtítulos e parágrafos sem criar componente global. O botão que contém o leque tem altura limitada à área visual da carta em cada breakpoint; assim, o aumento do texto não desloca as cartas iniciais para baixo. O destino da carta permanece alinhado a essa área, enquanto o painel de texto cresce na altura necessária.

As seis cartas de arquétipo usam ilustrações `*-sem-borda.jpg` e a moldura transparente compartilhada `bordas-arabesco.png`. Número romano e título de cada carta são texto sobre a moldura, definidos na seção correspondente em português e inglês; os JPGs originais com borda permanecem como referência visual. `.web-design-personality__artwork` contém um reflexo suave, limitado à imagem; `.web-design-personality__ornament-shine` repete o PNG transparente da moldura com um reflexo branco mais forte e um gradiente de máscara móvel. Com movimento reduzido, as luzes permanecem estáticas. Após a virada, a moldura fica 24 px à frente da arte e acompanha o ponteiro com deslocamento proporcional à largura da carta. A sombra da moldura usa uma cópia transparente do PNG, 10 px à frente da arte; `drop-shadow` espalha a sombra além das linhas e `mix-blend-mode: multiply` a escurece sobre a ilustração. Luz e sombra suaves no PNG simulam o bezel. A estrutura de camadas e o movimento são compartilhados pelas seis seções, sem criar tokens nem componentes globais.

Nas seis cartas, os atributos `data-stained-glass` e `data-character` selecionam os PNGs do vitral e da figura, adicionados somente quando a carta é revelada. Os arquivos dessas camadas usam nomes `vitral-<arquetipo>.png` e `personagem-<arquetipo>.png`, inclusive em português e inglês. `compositionDimensions` em `web-design-personality.js` registra as dimensões intrínsecas de cada par. A composição fica dentro de `.web-design-personality__artwork`: o JPG original permanece como textura discreta, os vitrais ocupam 75,6% da largura e mantêm seu centro na posição anterior por meio de `--glass-center-y`, ajustado à proporção de cada PNG. Os personagens começam a 25% da altura da carta. Pessoa comum e Cuidador usam uma largura local de `calc(76% - 48px)`, centralizada, e deslocamento horizontal reduzido para preservar o respiro entre a figura e os arabescos durante a paralaxe. Cada imagem tem uma cópia escurecida para sombra; figura e sombra compartilham um degradê inferior ajustado à proporção de cada PNG. Seus deslocamentos seguem a inclinação já controlada por `web-design-personality.js`. Todas as medidas e regras pertencem ao CSS local de Web Design, sem novos tokens ou componentes globais. A finalização da revelação define a visibilidade da carta selecionada, e o estado `.is-revealed` remove os demais versos da pintura para impedir que cubram o texto.

Cada carta ganha uma face traseira e quatro faces laterais em `css/project-web-design.css`, formando um prisma fino em CSS. Essas faces são irmãs da frente dentro de `.web-design-personality__flip`; o recorte da imagem permanece na frente para não achatar o volume. A profundidade das seis cartas em camadas é de 4 px em todos os dispositivos. A frente, a face traseira e a arte compartilham raio de 6 px; as faces laterais têm as extremidades arredondadas e usam tons escuros próximos dos tokens de superfície e borda do tema. Elas aparecem desde o início da virada da carta selecionada e continuam visíveis após a revelação. Durante o giro, a perspectiva local de 700 px e uma inclinação de até 5° no eixo X, com pequeno deslocamento em X e Z, dão assimetria temporária à carta; todas essas transformações retornam a zero ao final. O movimento do ponteiro inclina o conjunto até 18° no eixo X e 22° no eixo Y; quando o ponteiro sai, a carta retorna à orientação frontal. A carta não mantém `will-change: transform` permanentemente, permitindo que o Chrome redesenhe a imagem quando sua escala muda e reduzindo a chance de serrilhado nessa ampliação. A espessura não usa sombras sólidas deslocadas nem dependência adicional. Com `prefers-reduced-motion`, a carta não reage ao ponteiro.

## Camadas de CSS

Carregue os estilos na ordem abaixo. Cada camada tem uma responsabilidade para que uma página não dependa acidentalmente de outra.

1. `css/tokens.css`: valores semânticos compartilhados.
2. `css/base.css`: reset, tipografia-base e fundamentos do documento.
3. `css/layout.css`: primitivas de largura e espaçamento estrutural.
4. `css/components.css`: componentes visuais recorrentes.
5. `css/project-*.css`: composição exclusiva de cada case ou página.

Uma página não importa o CSS de outra. O CSS local não redefine a API global: ele a compõe e acrescenta somente as regras que pertencem àquela página.

A home carrega `css/index.css` depois de `css/components.css`. As imagens e overlays de hover dos cards de projeto pertencem a esse stylesheet local, pois reproduzem as composições visuais de cada case. Cada card usa uma textura de arranhado diferente em `::after`, com opacidade de 33%, acima da imagem de fundo em `::before` e abaixo do conteúdo. A cor base dos cards é `--color-surface`.

O teste de abertura da home fica isolado em `js/motion/home-loader.js` e nas regras `home-loader-*` de `css/index.css`. A constante `ENABLE_HOME_LOADER` liga ou desliga o efeito. O hero usa `assets/images/index/home-hero-logo-static.png` como imagem permanente; quando o teste está ativo, `assets/images/index/loader_noloop.gif` aparece sobre a página, executa um ciclo de 2,92 s e permanece no último quadro enquanto se desloca até a posição do PNG. O PNG já está carregado antes da troca visual, sem iniciar outro GIF. Como `<img>` não emite evento de fim de animação, a passagem ao último quadro usa a duração registrada no arquivo. O script também espera as fontes e a preparação do layout; um limite de 8 s libera a página em caso de falha. A abertura é ignorada em movimento reduzido, links com âncora e retorno de projeto ou pelo histórico. Nenhum token ou componente global foi criado para essa composição exclusiva da home.

Na home, a borda dos cards permanece estática pela regra compartilhada de `.project-card`; `js/motion/motion-home.js` anima a entrada de cada card e seu conteúdo ao rolar. A área do botão ocupa uma linha própria no flex do card, mantendo a ação abaixo do conteúdo e alinhada à esquerda mesmo quando a descrição muda de comprimento entre idiomas. O mesmo módulo controla separadamente a entrada dos rascunhos de Designólogo, das imagens inferiores e das linhas entre os nós da experiência.

Na abertura da home, os títulos aparecem primeiro. A primeira tentativa de rolar para baixo inicia os riscos, mantém a página parada durante a animação e libera a rolagem quando eles terminam. A seta do hero tem um gatilho próprio após 64 px de rolagem; a entrada do título Designólogo aguarda a seta terminar mesmo quando seu gatilho de viewport ocorre antes. A formação usa setas decorativas posicionadas no CSS da home e reveladas rapidamente pela mesma timeline de seus conteúdos. Em Sobre mim, um único gatilho no título inicia a entrada sequencial do título, da imagem e do texto com fade in e deslocamento.

Na home, SplitText `3.13.0` divide por linha os textos da definição de Designólogo, as descrições dos cards de projeto, as descrições da experiência e os dois parágrafos de Sobre mim. `js/motion/motion-home.js` cria uma animação por texto e a inicia na timeline da respectiva seção, sem aplicar movimento ao elemento pai ao mesmo tempo. `autoSplit` recompõe as linhas quando fonte ou largura mudam; `onSplit` recria a animação. Os parâmetros compartilhados ficam no helper `createTextReveal`. Com movimento reduzido, o texto permanece intacto e visível.

Os títulos `h2` da home mantêm suas animações de entrada originais em `motion-home.js` ou `motion-reveals.js`. O `h1` e os textos da hero preservam a abertura própria. Os títulos `h3`, datas e tags permanecem nas timelines de seus componentes. O plugin é carregado na home e nos quatro cases, antes de `motion-core.js`.

Nas listas de tags dos projetos e da experiência, cada `.tag` revela sua opacidade e se desloca levemente de baixo para cima após a anterior do mesmo grupo. O intervalo `tagOpacityStagger` e a distância `tagEnterY` ficam em `js/motion/motion-home.js`; a primeira tag começa junto da entrada da lista e uma lista com uma única tag não recebe atraso. O elemento pai não se desloca, para que o movimento individual não seja duplicado. Com movimento reduzido, opacidade e transformação são removidas.

Nos quatro cases, `js/motion/motion-case-text.js` aplica o SplitText por linha aos parágrafos de leitura, inclusive na capa. Rótulos, números, amostras tipográficas, avisos e textos curtos de métricas ficam fora do seletor. Itens de lista não recebem SplitText individual e seguem a animação do grupo. Textos dentro de cards permanecem estáticos em relação ao card e aparecem com a animação do bloco. Os quatro grupos de Insights-chave de Jornadas Guiadas ficam fora do SplitText: cada linha e o conteúdo do mesmo item seguem a única timeline `line-reveal`, acionada uma vez pela lista, sem gatilhos de scroll adicionais. O texto do primeiro item começa assim que sua linha termina; os demais seguem no intervalo configurado em `data-motion-line-stagger`. Os gatilhos dos textos de abertura de Inovações seguem os títulos de cada projeto; os demais textos usam o gatilho compartilhado. As três listas de tags de Inovações revelam cada tag com fade, deslocamento vertical curto e intervalo de 0,09 s na timeline da respectiva abertura. O modo de movimento reduzido não divide nem anima os textos.

Os paragrafos da capa iniciam o SplitText por tempo junto da sequencia de entrada da capa, sem ScrollTrigger proprio: a capa ja pode estar acima do ponto de disparo quando o modulo de texto inicializa. Se `autoSplit` recriar as linhas depois do carregamento da fonte, o modulo preserva o pedido de entrada e reproduz a animacao nas novas linhas. Isso evita que elas fiquem ocultas enquanto o bloco de texto ja esta visivel.

## API compartilhada atual

### Navegação mobile da home

O cabeçalho compartilhado mantém os links da home em `.site-nav`. Até 640 px, `.menu-toggle` mostra o ícone hamburger e controla um painel lateral que entra pela direita; `.menu-backdrop` escurece a faixa descoberta à esquerda. `js/main.js` sincroniza o estado visual com `aria-expanded`, fecha por botão, fundo ou Escape e, ao selecionar uma âncora, aguarda os 180 ms do fechamento antes de navegar. Com movimento reduzido, a navegação ocorre sem espera. O painel fica em `css/components.css` por pertencer ao componente de navegação, sem novos tokens.

### Indicador lateral dos cases

O componente `.case-pin-indicator` fica em `css/components.css` e é usado nos quatro cases. Cada página declara links para os títulos que devem aparecer no indicador; `js/case-pin-indicator.js` ativa o título que passou por 25% da altura da janela e oculta a navegação após o conteúdo principal. Em Inovações Disruptivas, os destinos são a introdução, a seção Sobre que apresenta a equipe e os títulos dos três projetos. O deslocamento das âncoras de `h2` é de 32 px. O indicador não aparece em larguras de até 900 px ou em janelas com altura de até 480 px e respeita movimento reduzido. A aparência foi movida do CSS de Jornadas Guiadas sem criar tokens novos.

### Marca texto da home

O subtítulo da hero em português e inglês marca B2B, Design System, SaaS e o tempo de experiência com o mesmo traço de `@rougher-stuff/rough-notation`. Os parâmetros compartilhados do traço ficam em `js/designologist-highlight.js`, carregado antes de `js/hero-highlight.js`; alterar esse primeiro arquivo e recarregar a página atualiza os dois marca textos. `js/hero-highlight.js` espera `portfolio:home-revealed`, emitido ao final da abertura em `js/motion/home-loader.js`; quando o loader não roda, aguarda fontes e a primeira pintura. O tom compartilhado está em `--color-highlight-mark`. Com movimento reduzido, as faixas aparecem sem animação.

O primeiro item da definição de Designólogo destaca “psicologia e design” com `@rougher-stuff/rough-notation`. O HTML carrega a biblioteca local antes dos dois scripts de marca texto e de `motion-home.js`, permitindo editar o efeito sem recompilar. O alvo fica no HTML como texto normal; o script cria a anotação somente quando a timeline da seção a revela. O SVG usa uma camada atrás do texto no item da lista, fora da máscara `overflow: clip` criada pelo SplitText. Uma linha grossa e centralizada permite ajustar a altura da faixa, já que o tipo `highlight` da biblioteca fixa a espessura em 95% da altura do texto. Com movimento reduzido, o destaque aparece sem animação. A configuração é exclusiva da home e não cria componente ou token global.

### Círculos da atuação no Design System

`js/design-system-acting-circles.js` mapeia as três áreas azuis com foto dentro de `assets/images/design-system/main-image.png` em coordenadas da imagem original (2735 × 2432). O HTML carrega a biblioteca Rough Notation local e o script do case diretamente, sem build por edição. Os alvos virtuais convertem os retângulos para a escala exibida da imagem; a camada SVG fica na figura da seção “Minha atuação” e acompanha mudanças de largura. O CSS local apenas posiciona a figura e limita a imagem à largura disponível. `motion-reveals.js` emite `portfolio:media-revealed` na figura ao concluir a entrada de `data-motion="media"`; os círculos aguardam esse evento, a imagem carregada e a figura na viewport. Com movimento reduzido, o evento ocorre assim que o estado visível é aplicado e os círculos aparecem sem animação.

### Setas da Formação acadêmica

As duas setas decorativas da home são SVGs gerados por `@rougher-stuff/perfect-arrows` em `js/education-arrows.js`, com a geometria carregada da cópia local em `vendor/rougher-stuff/perfect-arrows.js`. Cada configuração da seção Formação define `roughness` e `seed`: `0` preserva a geometria lisa; valores positivos passam corpo e ponta pelo gerador local de `@rougher-stuff/roughjs`, com uma única passada e desenho estável. `js/chalk-arrow-filter.js` aplica uma granulação SVG leve sobre os traços, independentemente de `roughness`, e é compartilhado com as setas de Minhas Finanças XR. O filtro e o script das setas são carregados como scripts comuns antes de `js/motion/motion-home.js`, inclusive quando o HTML é aberto diretamente. A timeline existente anima o traçado dos caminhos; com movimento reduzido, os caminhos ficam completos. A posição, o tamanho e a cor ficam em `css/index.css`, sem criar componente ou token global.

Para ajustar as setas: `from` e `to` em `js/education-arrows.js` movem a origem e a ponta; o sinal de `bend` inverte o arqueamento e seu valor absoluto altera a intensidade; `end.size` muda a ponta. `css/index.css` controla posição, escala, rotação e espessura no desktop e no mobile. `js/motion/motion-home.js` controla o gatilho e o ritmo do desenho. Depois de mudar a geometria ou `roughness`, recarregue a página.

O `.project-button` usa o SVG decorativo inline `.project-button__icon`, com `currentColor`, permitindo que sua cor acompanhe tokens. No hover e no foco visível, o botão recebe um glow leve derivado de `--color-accent`; as transições são desativadas em movimento reduzido.

Os links de `.site-nav` usam `--color-text-soft` no hover e quando recebem `aria-current="page"`. Na home, `js/main.js` atualiza esse atributo conforme a se��ǜo cruza o cabe��alho fixo.

O footer `.contact` mantém o e-mail em uma única linha com escala relativa à largura disponível. Os links de `.contact-links` recebem fundo claro e glow da cor de sua borda no hover e no foco visível; seus ícones escurecem para manter o contraste. Em telas de até 640 px, `.time-info` vem antes do copyright e o copyright fica centralizado.

| Necessidade | API preferencial |
| --- | --- |
| Largura e ritmo vertical | `.container`, `.section`, `.case-study` |
| Capa de case | `.case-cover` e seus elementos `__layout`, `__intro`, `__context`, `__copy`, `__meta` |
| Hierarquia de case | `.case-title` e modificadores, `.eyebrow` |
| Aviso confidencial | `.notice.notice--nda` e seus elementos `__header`, `__icon`, `__title`, `__copy` |
| Retorno de navegação | `.back-link` |
| Superfícies e cards | `.surface-card`, `.surface-card--lg` |
| Ícone em suporte visual | `.icon-badge` e variantes de tamanho |
| Moldura de mídia | `.media-frame` |
| Elementos já consolidados | `.tag`, `.project-button`, header e footer |

Os modificadores definem variações previsíveis; o conteúdo e a geometria de uma seção continuam responsabilidade do seletor local.

### Geometria das capas de case

`.case-cover` usa altura mínima de `95vh` em todas as larguras. O conteúdo em fluxo normal pode aumentar a capa quando precisar de mais espaço. `.case-cover__layout` mantém duas colunas no desktop e uma coluna até 1024 px; até 900 px, o padding superior de 72 px evita que o título encoste no botão fixo de retorno. Imagens, recortes e overlays continuam nos estilos locais de cada case.

## Decisão: global ou local

Crie ou estenda um componente global somente se houver uma semântica estável e reutilização real ou claramente prevista em dois ou mais contextos. Crie um token apenas se o valor representar uma decisão visual repetida, como uma cor de superfície ou um raio de card.

Ao remover uma regra ou token sem consumidor, confirme a ausência de referências em HTML, CSS e JavaScript e valide os viewports suportados antes de excluir os assets associados. Não preserve tokens globais sem uso para um futuro hipotético.

Mantenha no CSS da página: crops e `object-position`, proporções excepcionais, imagens e ilustrações, gradientes e overlays editoriais, posições decorativas, altura de uma composição e correções de breakpoint exclusivas. Esses valores descrevem o case, não uma biblioteca.

Evite classes utilitárias vagas, seletores globais que afetem todos os elementos de uma tag e aliases para APIs removidas. Ao migrar uma classe, atualize HTML e CSS no mesmo trabalho e remova a versão legada.

### Home: seções iniciais

A composição do destaque profissional e da seção `Designólogo` pertence a
`css/index.css`: medidas, rotações, recortes e o posicionamento da seta e dos
rascunhos são exclusivos da home. A implementação reutiliza `.container` e
`.section`, além dos tokens existentes de cor, tipografia, espaçamento e
sombra. Nenhum token ou componente global foi criado, pois essa geometria não
tem uso estável em um segundo contexto.

## Fluxo para uma nova página ou seção

1. Inspecione o HTML alvo, os estilos carregados e a API compartilhada antes de criar classes.
2. Se houver nó Figma, execute o fluxo obrigatório de `agents.md`: contexto do design, spec em `docs/figma-specs/` e captura de referência antes de codificar. Sem nó Figma, não atribua medidas inferidas ao Figma.
3. Estruture o HTML com semântica e componha `.container`, `.section` e os componentes existentes quando fizer sentido.
4. Decida explicitamente se uma nova regra é global ou local usando o critério acima. Documente alterações de API ou tokens neste arquivo.
5. Mantenha assets, recortes e composição artística no CSS da página; não crie dependência entre stylesheets de cases.
6. Faça a validação responsiva e estática antes de concluir.

## Responsividade, acessibilidade e desempenho

### Movimento e GSAP

O projeto usa GSAP `3.13.0` localmente, com GSAP Core e ScrollTrigger carregados antes de `js/motion/motion-core.js`. Comportamentos funcionais permanecem em `main.js` ou no script da página; timelines e efeitos ficam em `js/motion/`.

O scroll suave dos links de âncora fica em `css/base.css`. `js/smooth-scroll.js` suaviza a roda do mouse nas páginas estáticas que o carregam; Web Design usa a roda nativa. Touch, touchpad, áreas com rolagem própria e `prefers-reduced-motion` mantêm a rolagem nativa.

Use atributos `data-motion` e `data-motion-section` como seletores de intenção, mantendo classes responsáveis por aparência e geometria. Todo módulo de movimento deve usar as condições compartilhadas de `window.portfolioMotion`, fornecer estado estático completo para `prefers-reduced-motion` e preservar o conteúdo quando JavaScript falhar. Novos plugins dependem de necessidade comprovada e devem usar a mesma versão do Core.

Reveals recorrentes usam `js/motion/motion-reveals.js`: `data-motion="section-title"` e `data-motion="media"` para entradas individuais; `data-motion-group` com descendentes `data-motion-item` para cards, métricas e listas coordenadas. Não criar uma variação local desse mesmo padrão sem uma diferença de intenção comprovada.

Em `data-motion-group="image-grid"`, cada `<figure>` pode estar dentro de linhas ou colunas intermediárias. O reveal compartilhado usa o próprio `<figure>` como gatilho, mantendo a entrada relativa à posição de cada imagem no scroll.

Capas de case usam `js/motion/motion-intros.js`. A capa declara `data-motion-section="case-intro"` e os papéis `intro-title`, `intro-eyebrow`, `intro-copy` e `intro-meta`. Rodapés são estáticos em todas as páginas. Leads e introduções fora dessas timelines usam `data-motion="section-copy"` no sistema compartilhado de reveals.

Na página Design System, `motion-design-system.js` deve carregar antes de `motion-intros.js` e `motion-reveals.js`: o pin das imagens de documentação precisa ser criado e medido antes dos gatilhos compartilhados do footer, dos cards e dos títulos que vêm depois dele.

Consulte `docs/motion-guidelines.md` para arquitetura, vocabulário de prompts, critérios de escolha, desempenho e checklist de validação.

O elemento `.case-study` não aplica contenção horizontal ao documento. Componentes compartilhados da capa permitem encolhimento com `min-width: 0`; composições que extrapolam seus limites devem usar contenção no componente ou na seção local responsável. Paletas, carrosséis e previews mantêm a rolagem no próprio componente.

- Preserve o desktop aprovado. Empilhe ou reorganize quando o conteúdo exigir; não introduza alterações estéticas gratuitas em telas menores.
- Use `minmax(0, 1fr)` em grids flexíveis e `min-width: 0` em filhos que podem encolher para evitar estouro por texto ou mídia.
- Confinar uma decoração extrapolada ao seu frame é preferível a esconder overflow do documento inteiro. Scroll horizontal é excepcional e deve ser intencional, acessível e local.
- Dimensione títulos longos com uma escala fluida (`clamp()`) ou uma redução local no breakpoint em que a maior palavra deixa de caber. Valide o menor viewport suportado e permita quebra de linha segura quando o conteúdo exigir.
- Em layouts empilhados, remova dimensões e deslocamentos absolutos que não se adaptem à largura disponível; para imagens de conteúdo, prefira `width: 100%`, `max-width: 100%` e `height: auto` dentro de uma moldura de largura limitada.
- Para faixas horizontais arrastáveis, mantenha o scroll no próprio componente (`overflow-x: auto`), preserve o contêiner externo dentro da viewport e use `overscroll-behavior-inline: contain` e `touch-action: pan-x`. Nunca esconda esse conteúdo em um ancestral.
- Imagens de conteúdo têm `alt` adequado, `width` e `height` conhecidos e `loading="lazy"` fora do hero. Preserve `prefers-reduced-motion`.
- Não incluir dependências, JavaScript, assets ou animações sem necessidade comprovada.

## Unidades CSS

### Fundo e metadados das capas

O fundo das capas usa o elemento decorativo compartilhado `.case-cover__background`, identificado por `data-motion="intro-background"`. O componente define apenas a camada, a cobertura e o espaco de seguranca do parallax; cada stylesheet de case fornece sua imagem e eventuais ajustes de recorte pelas propriedades locais `--case-cover-background-image`, `--case-cover-background-position` e `--case-cover-background-size`.

As linhas de `.case-cover__meta` sao pseudo-elementos controlados por `--motion-line-scale`. Assim, a sequencia GSAP nao adiciona marcacao decorativa ao `<dl>` e o estado final permanece visivel sem JavaScript.

Os metadados dos projetos de Web Design reutilizam a mesma coreografia por meio de `data-motion-group="project-meta"`: cada linha aparece antes de seu texto. Uma única timeline inicia quando o grupo alcança 80% da janela e revela os itens, a paleta, as amostras, o mockup e o título do radar em sequência. As durações e os intervalos são curtos para que as informações apareçam rapidamente. O CSS visual permanece local em `project-web-design.css`, enquanto a timeline fica em `motion-intros.js`.

Grades de logotipos podem declarar `data-motion-group="logo-grid"`. Nesse grupo, `motion-reveals.js` trata os elementos `<li>` diretamente como itens do stagger, preservando a lista sem atributos redundantes em cada logotipo. A sequencia acompanha o scroll entre `top 65%` e `bottom 35%`, com `scrub: 0.8`.

Reveals direcionais de assets completos usam `data-motion="mask-reveal"` com `data-motion-direction="left-to-right|right-to-left|top-to-bottom|bottom-to-top"`. O padrao anima `clip-path`, executa uma vez ao cruzar o gatilho compartilhado e nao desenha caminhos SVG. Quando uma composicao exigir um ponto diferente, `data-motion-start` pode sobrescrever somente o `start` do ScrollTrigger sem duplicar o comportamento. Sequencias exclusivas, como a coreografia combinada da home, podem permanecer em modulo proprio.

Grids de imagens usam `data-motion-group="image-grid"`; cada `<figure>` ou `<img>` diretamente descendente recebe seu proprio ScrollTrigger com `once: true` e `toggleActions: "play none none none"`, conservando permanentemente o estado final. Duplas editoriais usam `data-motion-group="opposite-columns"` com itens `data-motion-item`, entrando horizontalmente por lados alternados sem `scrub`. Todas as paginas com motion carregam `motion-preload.js` no `<head>` e `motion-ready.js` depois do ultimo modulo de animacao. Enquanto os modulos inicializam, `components.css` impede a primeira pintura dos alvos por meio de `filter: opacity(0)`, sem alterar as propriedades que o GSAP precisa ler. O evento `load` funciona como fallback caso a finalizacao dedicada nao execute. Cada reveal deve aplicar seu estado inicial sincronicamente com `gsap.set()` antes de criar o tween ou ScrollTrigger e animar o estado final com `to()`, evitando depender do primeiro render de `from()`. Listas ordenadas de informacoes com linhas progressivas usam `data-motion-group="line-reveal"`: o modulo adiciona `is-motion-line-ready` somente depois de preparar o grupo e libera cada pseudo-linha com `is-motion-line-revealed`, garantindo estado estatico visivel se o JavaScript falhar. Quando a cadencia precisar variar, `data-motion-line-stagger` define o intervalo entre linhas em segundos sem duplicar a timeline.

A pagina Design System usa `motion-design-system.js` somente para composicoes que nao pertencem ao repertorio global: entradas direcionais de desafios e solucoes, paletas, amostras tipograficas, parallax da documentacao e montagem da biblioteca Figma. Os alvos recebem o estado inicial antes de seus ScrollTriggers, executam uma unica vez e limpam propriedades de entrada ao concluir. Na documentacao, GSAP fixa temporariamente a composicao do notebook e da seta enquanto a imagem longa percorre a diferenca real entre as alturas das duas camadas. O `pin` e liberado quando seus limites inferiores se alinham; a partir desse ponto, as camadas deixam a secao juntas e o scroll da pagina continua. Esse comportamento existe apenas no desktop e fica estatico em movimento reduzido ou layout compacto.

A pagina Inovacoes Disruptivas concentra suas composicoes exclusivas em `motion-inovacoes-disruptivas.js`. Fotos que entram das bordas usam somente transformacao horizontal e permanecem contidas pela secao responsavel, sem alterar o overflow do documento. O calculo da posicao externa desconta o `x` atual do GSAP para permanecer estavel durante `ScrollTrigger.refresh()`. Quando varios logos pertencem a um unico asset, recortes sobrepostos do mesmo arquivo permitem stagger individual sem duplicar conteudo acessivel. Entradas editoriais usam o ScrollTrigger apenas para iniciar timelines temporizadas com `once: true`; `scrub` fica reservado a movimentos cuja posicao precisa representar continuamente o progresso da pagina, como o deslocamento do produto final. A montagem de Versao Aprovada forma uma coluna organica com imagens de aproximadamente 60% da viewport e sobreposicao vertical proxima de 40%; ao cruzar o gatilho da viewport, a sequencia inteira e executada por tempo proprio, sem pin ou `scrub`. Aberturas de projetos usam o proprio titulo como gatilho e offsets curtos na mesma timeline para texto de apoio, tags e midia; reconhecimentos entram depois da capa. Demanda/Solucao coordena titulos, cards e imagens por offsets relativos aos titulos; Minha Atuacao usa gatilhos por experiencia para impedir que midias fora da viewport sejam antecipadas. Em composicoes com margens negativas ou elementos sobrepostos, o gatilho deve ser ancorado no alvo visual real. Quando cards e midia precisam compartilhar o mesmo momento de entrada, ambos pertencem a uma unica timeline com staggers internos independentes. Mascaramentos de seta e divisor continuam na API compartilhada `mask-reveal`.

As secoes de conteudo de Dungeons & Data usam o primeiro titulo de cada contexto como unico gatilho. Copias, titulos secundarios, cards, listas, colunas e midias sao encadeados por offsets temporais locais e concluem sem `scrub`; a abertura segue o mesmo principio com um gatilho antecipado.

Os videos de Produto Final em Inovacoes Disruptivas preservam a moldura `media-frame` e as imagens anteriores como poster. A entrada do titulo e do primeiro video usa um unico gatilho na secao; o segundo video entra quando sua moldura alcanca a viewport. No desktop, essa verificacao acompanha a posicao visual real do track durante o scroll; em telas compactas, cada moldura usa seu proprio gatilho. `financas-final-product-videos.js` inicia somente o video cuja moldura cruza o centro vertical da viewport, pausa o outro e mantem ambos sem som. O controle local permite reproduzir ou pausar; em `prefers-reduced-motion: reduce`, a reproducao depende de acionamento manual. Os controles nativos permanecem disponiveis como fallback se o JavaScript da pagina nao executar.

Em Minhas Financas XR, `js/financas-acting-arrows.js` desenha duas setas decorativas com a copia local de `@rougher-stuff/perfect-arrows` em `vendor/rougher-stuff/perfect-arrows.js`. A primeira liga o segundo card a div lateral das imagens, sem acompanhar a entrada dos seus elementos internos; a segunda liga o terceiro card a div do carrossel, sem acompanhar o deslocamento dos slides. A posicao de origem dos cards desconta o movimento temporario de entrada do GSAP. A primeira seta inicia assim que a animacao do segundo card termina, sinalizada por `financas-second-card-revealed` em `motion-inovacoes-disruptivas.js`; a segunda inicia em `top 72%`, pouco antes do gatilho `top 65%` do carrossel. Depois de iniciados, os caminhos permanecem fixos durante a rolagem e so recalculam quando o layout muda, sem reiniciar a animacao. Em movimento reduzido, os caminhos aparecem completos. A geometria, o arqueamento e o ritmo podem ser editados diretamente no arquivo JS sem executar npm; cor e espessura ficam em `css/project-inovacoes-disruptivas.css`. As setas aparecem somente no layout em colunas, pois no layout empilhado cruzariam os cards seguintes.

- Use `rem` para `font-size` e tokens de tamanho tipografico.
- Use `line-height` sem unidade quando a entrelinha for proporcional e `em` para `letter-spacing`.
- Use `px` para espacamentos, dimensoes, bordas, raios, sombras, offsets, icones e decoracao.
- Preserve unidades semanticas existentes, como `%`, `vw`, `vh`, `fr`, `deg`, `s` e `ms`; breakpoints nao fazem parte desta convencao.

## Checklist de entrega

Na home, `portfolioMotion.whenReady()` inicializa as sequencias somente depois de `pageshow`, das fontes e de dois frames de restauracao do scroll. Antes de criar os gatilhos, atualiza as medidas do ScrollTrigger para evitar entradas antecipadas ao voltar de um projeto. `motion-home.js`, `motion-intros.js`, `motion-reveals.js` e a liberacao do preload compartilham essa espera; nos cases, a inicializacao continua imediata. O retorno pelo cache de navegacao preserva os gatilhos existentes, sem recriar as sequencias.

A navegacao do card Jornadas Guiadas usa o link normal para o case. A capa do card usa o mesmo hover e parallax dos demais projetos; a capa do case usa o componente compartilhado e seu parallax de entrada. A transicao de imagem expandida foi removida.

- [ ] CSS carregado na ordem canônica e sem import de stylesheet de outra página.
- [ ] Componentes existentes reutilizados antes de criar classes novas.
- [ ] Tokens novos são semânticos e reutilizáveis; valores exclusivos ficaram locais.
- [ ] Sem classes legadas, regras comentadas obsoletas ou dependências não usadas.
- [ ] Conferência no viewport de referência e em 1366, 1024, 900, 768, 640, 390 e 320 px quando aplicável.
- [ ] Sem overflow horizontal visível fora de regiões cuja rolagem é intencional.
- [ ] Títulos, metadados, grids, mídia, navegação, `alt`, ARIA e movimento reduzido preservados ou melhorados sem regressão.

O componente compartilhado `.back-link` aparece como circulo de 52 x 52 px. No hover ou foco visivel, expande para 152 x 52 px, assume cantos arredondados e revela o texto `RETORNAR`. O nome acessivel permanece no `aria-label` e a transicao respeita `prefers-reduced-motion`.

Ao abrir um projeto pela home, `js/main.js` guarda na `sessionStorage` o card selecionado, sua posicao na viewport e o scroll da aba. O link `.back-link` usa o historico quando o projeto veio da home; se a home precisar carregar novamente, retorna sem o hash `#projetos`. Na volta, a home restaura a posicao apos fontes e layout estarem prontos. `motion-home.js` deixa visiveis os cards ja percorridos antes de configurar os reveals restantes; em retorno pelo cache de navegacao, os gatilhos sao atualizados depois da restauracao. Sem um estado salvo, o link mantem seu destino padrao em `#projetos`.

Nas capas com aviso de confidencialidade, o `aside.notice--nda` declara `data-motion="intro-notice"` e participa da mesma timeline de `motion-intros.js` que titulo, contexto e metadados. O aviso entra de baixo para cima logo apos o inicio da capa, sem gatilho de scroll proprio; em movimento reduzido permanece visivel sem animacao.

## Versão em inglês

Na definição de Designólogo da home, os números são elementos explícitos dentro dos `<li>` e entram na mesma timeline dos textos quebrados pelo SplitText. As anotações do Rough Notation destacam uma expressão em cada ponto e um bracket à esquerda engloba os três itens; as expressões correspondentes e a estrutura da lista também estão na home em inglês. Essa composição e seus ajustes de alinhamento ficam no CSS local da home.

As cinco páginas em `/en/` correspondem às cinco páginas em português. Elas compartilham os CSS, módulos JavaScript e assets existentes, preservando os IDs de seção e os atributos de motion. O plano, a matriz de rotas e os resultados de validação ficam em `docs/english-portfolio-plan.md`.

O seletor `.language-switcher` pertence a `components.css` e usa `<details>` com links para as páginas equivalentes. Fechado, mostra apenas a bandeira ativa, recortada em círculo e sem sombra. Aberto, o contêiner cresce primeiro em largura para revelar o nome do idioma atual; depois cresce em altura para mostrar a outra bandeira e seu nome. A opção atual permanece no HTML com `aria-current`, mas não se repete visualmente no painel. O fundo muda apenas na opção de troca em hover ou foco; `prefers-reduced-motion` remove as transições. O hover abre o controle em dispositivos com ponteiro fino, enquanto clique, teclado e toque preservam o controle nativo. Os SVGs usados pelo componente ficam em `assets/icons/`. `main.js` conserva o fragmento da URL na troca de idioma quando a âncora existe no par. Textos gerados pelo JavaScript e formato de hora seguem o `lang` do documento. O PDF do currículo inglês é separado do currículo português.

`motion-preload.js` adiciona `.js-enabled` ao documento. Sem JavaScript, o CSS da home mostra os links de navegação diretamente em telas compactas e esconde o botão do menu, que não teria ação. O seletor de idioma continua nativo e o conteúdo de motion permanece visível.

Parágrafos que usam SplitText declaram `data-motion-split` em ambos os idiomas. Os módulos `motion-case-text.js` e `motion-reveals.js` usam esse atributo em vez do comprimento do texto, de modo que a tradução não mude a seleção dos alvos animados. Medidas necessárias apenas para títulos ingleses permanecem no CSS da página, sem novos tokens globais.
A irregularidade das setas de Minhas Financas XR e controlada por `arrowStyles` em `js/financas-acting-arrows.js`: cada objeto define `roughness` e `seed` para uma seta. `roughness: 0` preserva a geometria lisa de `perfect-arrows`; valores positivos passam o caminho para o gerador de `@rougher-stuff/roughjs`, com uma unica passada para manter a animacao existente. O gerador fica no script comum `vendor/rougher-stuff/rough-arrow-renderer.js`; caso nao carregue, a seta usa o caminho liso. `js/chalk-arrow-filter.js` aplica a mesma granulação SVG usada na home, sem alterar a geometria ou o desenho progressivo. O evento e o estado da entrada do segundo card cobrem tambem o caso em que a timeline termina antes do carregamento do script das setas.

As leituras de heurísticas usam `.designology-note` com `.surface-card`; a grade responsiva `.designology-notes`, a tipografia reduzida e o cabeçalho com `.icon-badge` ficam em `css/components.css`. O ícone compartilhado `assets/icons/light-bulb.svg` usa a cor de destaque `#A99985` sobre o círculo claro; sua proporção é preservada pelo CSS do componente. Cada card usa o overline "HEURÍSTICA ANALISADA" ("HEURISTIC ANALYZED" em inglês), o nome de uma heurística de Nielsen como título e uma explicação breve vinculada ao case. Jornadas Guiadas apresenta um card após os insights de cada um dos quatro grupos da descoberta, com dois cards no grupo de jornadas de usuário; o parágrafo de Gestalt após soluções propostas foi removido. Dungeons & Data apresenta duas leituras após a síntese das entrevistas; Design System apresenta uma após o conteúdo dos fundamentos visuais. Os espaçamentos e limites de largura exclusivos desses cases ficam nos respectivos stylesheets. As versões em português e inglês compartilham a mesma estrutura.

Os títulos das heurísticas usam as traduções em português nos cases em português e os nomes originais da Nielsen Norman Group nos cases em inglês. A redação portuguesa segue as traduções do material da NN/g reproduzidas no Anexo C da dissertação da UnB (`https://repositorio.unb.br/bitstream/10482/49018/1/2023_EduardoGarciaArantes_DISSERT.pdf`). Cada card usa `data-motion="heuristic-card"` com `data-motion-start="top 82%"`. `motion-reveals.js` anima o card como um bloco quando sua borda superior alcança esse ponto da viewport, uma única vez. O texto interno permanece fora do SplitText, e o caminho de movimento reduzido mostra os cards sem animação.

Na seção de personalidade de Web Design, criatividade mede a originalidade da ideia, linguagem ou execução; ousadia mede quanto a proposta, o posicionamento, o tom ou a experiência desafiam expectativas do contexto. `web-design-personality.js` usa as descrições do radar também nos termos de “Aspectos do projeto”, vinculando cada ocorrência à nota do projeto. Os termos recebem cor secundária, sublinhado e cursor de ajuda no CSS local; o tooltip funciona por ponteiro, foco e toque.
