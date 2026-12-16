# Portfólio Mateus Aviani

Base do portfólio em HTML5, CSS3 e JavaScript puro.

## Organização

- `index.html` e `en/index.html`: homes em português e inglês; cases em `projetos/` e `en/projects/`.
- `css/tokens.css`: variáveis de design e tokens compartilhados.
- `css/base.css`: reset mínimo, tipografia e regras globais.
- `css/layout.css`: largura e fluxo das seções da home.
- `css/components.css`: componentes recorrentes.
- `js/main.js`: navegação, idioma, horários e retorno entre home e cases.
- `assets/`: imagens, ícones e fontes locais.
- `docs/`: documentação do projeto.

## Dependências externas

As setas da seção Formação acadêmica usam as cópias locais de `@rougher-stuff/perfect-arrows` e `@rougher-stuff/roughjs`. Ajuste `roughness` de cada seta em `js/education-arrows.js`: `0` mantém o traço liso, e valores positivos deixam o desenho mais irregular. Basta recarregar a página; não é necessário gerar um bundle para alterar esse valor. O navegador carrega `vendor/rougher-stuff/rough-arrow-renderer.js` como script comum, inclusive ao abrir o HTML diretamente. Após atualizar a versão de `@rougher-stuff/roughjs`, execute `npm run build:rough-arrow-renderer` para atualizar essa cópia. O site publicado continua estático e não publica `node_modules/`.

O marca texto de “psicologia e design” usa `@rougher-stuff/rough-notation` e `@rougher-stuff/roughjs`. O HTML carrega a biblioteca local em `vendor/rougher-stuff/rough-notation.js` e, em seguida, `js/designologist-highlight.js` diretamente. Edite o arquivo em `js/` e recarregue a página; não é necessário rodar npm para ajustar cor, espessura, posição ou animação. As anotações são desenhadas em sequência: ponto 1, ponto 2, ponto 3 e bracket, cada etapa aguardando o fim da anterior. Para o bracket, ajuste `bracketStrokes`: a biblioteca ignora a opção `iterations` nesse tipo de anotação. `window.portfolioDesignologistHighlight.show()` recria as anotações com as opções atuais quando chamado novamente no console. Se o navegador mantiver o arquivo antigo em cache, force a atualização com `Ctrl+Shift+R`. Apenas ao atualizar a versão da biblioteca, gere novamente o arquivo local com `npm.cmd run build:rough-notation`.

O projeto usa GSAP `3.13.0` e o plugin ScrollTrigger, armazenados localmente em `vendor/gsap/`. A fundação compartilhada de movimento fica em `js/motion/motion-core.js`. As fontes tipográficas são carregadas do Google Fonts.

A home carrega o plugin SplitText `3.13.0` para animar por linha os textos de Designólogo, dos projetos, da experiência e de Sobre mim. Os títulos mantêm suas animações originais; a hero não usa SplitText.
Os quatro cases carregam o mesmo plugin para revelar por linha os parágrafos de conteúdo. Os itens de lista preservam a animação do grupo. Em Inovações Disruptivas, as três listas de tags entram com fade e deslocamento de baixo para cima, tag por tag.

## Padrões de implementação

As páginas usam a sequência `tokens.css` → `base.css` → `layout.css` → `components.css` → CSS específico do case. A camada específica não deve ser importada por outra página.

### Mapa do código

| Página | CSS local | Scripts específicos |
| --- | --- | --- |
| `index.html` e `en/index.html` | `css/index.css` | `js/designologist-highlight.js`, `js/hero-highlight.js`, `js/education-arrows.js`, `js/motion/motion-home.js` e `js/motion/home-loader.js` |
| `projetos/jornadas-guiadas.html` e `en/projects/guided-journeys.html` | `css/project-jornadas.css` | Entradas compartilhadas dos cases em `js/motion/` |
| `projetos/design-system.html` e `en/projects/design-system.html` | `css/project-design-system.css` | `js/design-system-acting-circles.js` e `js/motion/motion-design-system.js` |
| `projetos/web-design.html` e `en/projects/web-design.html` | `css/project-web-design.css` | Entradas compartilhadas dos cases em `js/motion/` |
| `projetos/inovacoes-disruptivas.html` e `en/projects/disruptive-innovations.html` | `css/project-inovacoes-disruptivas.css` | `js/project-inovacoes-disruptivas.js`, módulos `financas-*`, `role-awards-shine.js` e `js/motion/motion-inovacoes-disruptivas.js` |

Todas as páginas usam `css/tokens.css`, `base.css` e `components.css`, além de `js/main.js`, `chalk-textures.js`, `smooth-scroll.js` e dos módulos compartilhados em `js/motion/`. `css/layout.css` fornece as primitivas de fluxo da home. A ordem exata de carregamento de cada página está no respectivo HTML. Os comentários de manutenção seguem a convenção em [docs/implementation-standards.md](docs/implementation-standards.md#comentários-de-manutenção).

Consulte [docs/implementation-standards.md](docs/implementation-standards.md) para os critérios de reutilização, arquitetura e validação. Para solicitar uma nova página ou seção mantendo esse padrão, copie [docs/new-page-section-prompt.md](docs/new-page-section-prompt.md).

As ideias ainda não implementadas para elementos de giz, análise dos websites, seção Sobre mim e organização editorial do código estão em [docs/portfolio-next-steps-plan.md](docs/portfolio-next-steps-plan.md).
O planejamento específico para comentários e organização documental do código está em [docs/code-commentation-plan.md](docs/code-commentation-plan.md).
O [registro da revisão](docs/code-commentation-review.md) resume o escopo e as verificações desta etapa.

## SEO e publicação

O projeto é servido da raiz do repositório sob `/portfolio/`. A home em português usa `/portfolio/` como URL canônica; a home em inglês mantém `/portfolio/en/index.html`. As demais páginas usam os arquivos HTML em `projetos/` e `en/projects/`. `sitemap.xml` na raiz será servido em `/portfolio/sitemap.xml`. Rode `node scripts/check-seo.mjs` para verificar as URLs, os metadados e os links de idioma sob esse prefixo.

As imagens Open Graph atuais existem e mantêm as prévias funcionais. Ainda falta selecionar e aprovar capas horizontais para compartilhamento, idealmente em 1200 × 627 px, antes de substituir `og:image` e `twitter:image`. O `robots.txt` aplicável ao GitHub Pages fica na raiz do host, fora deste repositório de projeto; envie o sitemap diretamente na propriedade de prefixo `/portfolio/` do Search Console.
