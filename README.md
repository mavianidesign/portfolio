# Portfólio Mateus Aviani

Base do portfólio em HTML5, CSS3 e JavaScript puro.

## Organização

- `index.html`: documento HTML-base.
- `css/tokens.css`: variáveis de design e tokens compartilhados.
- `css/base.css`: reset mínimo, tipografia e regras globais.
- `css/components.css`: componentes recorrentes.
- `js/main.js`: ponto de entrada do JavaScript.
- `assets/`: imagens, ícones e fontes locais.
- `docs/`: documentação do projeto.

## Dependências externas

As setas da seção Formação acadêmica usam `@rougher-stuff/perfect-arrows` `0.0.1`. Após `npm install`, execute `npm run build:education-arrows` para atualizar o bundle local em `vendor/rougher-stuff/education-arrows.js`. O site publicado continua estático; `node_modules/` não é publicado.

O marca texto de “psicologia e design” usa `@rougher-stuff/rough-notation` e `@rougher-stuff/roughjs`. O HTML carrega a biblioteca local em `vendor/rougher-stuff/rough-notation.js` e, em seguida, `js/designologist-highlight.js` diretamente. Edite o arquivo em `js/` e recarregue a página; não é necessário rodar npm para ajustar cor, espessura, posição ou animação. Se o navegador mantiver o arquivo antigo em cache, force a atualização com `Ctrl+Shift+R`. Apenas ao atualizar a versão da biblioteca, gere novamente o arquivo local com `npm.cmd run build:rough-notation`.

O projeto usa GSAP `3.13.0` e o plugin ScrollTrigger, armazenados localmente em `vendor/gsap/`. A fundação compartilhada de movimento fica em `js/motion/motion-core.js`. As fontes tipográficas são carregadas do Google Fonts.

A home carrega o plugin SplitText `3.13.0` para animar por linha os textos de Designólogo, dos projetos, da experiência e de Sobre mim. Os títulos mantêm suas animações originais; a hero não usa SplitText.
Os quatro cases carregam o mesmo plugin para revelar por linha os parágrafos de conteúdo. Os itens de lista preservam a animação do grupo. Em Inovações Disruptivas, as três listas de tags entram com fade e deslocamento de baixo para cima, tag por tag.

## Padrões de implementação

As páginas usam a sequência `tokens.css` → `base.css` → `layout.css` → `components.css` → CSS específico do case. A camada específica não deve ser importada por outra página.

Consulte [docs/implementation-standards.md](docs/implementation-standards.md) para os critérios de reutilização, arquitetura e validação. Para solicitar uma nova página ou seção mantendo esse padrão, copie [docs/new-page-section-prompt.md](docs/new-page-section-prompt.md).
