# Plano de documentação interna do código

Registrado em 11 de dezembro de 2026. Este é o plano de execução da etapa “Código como case para quem o inspeciona” de `docs/portfolio-next-steps-plan.md`. Ainda não aplica comentários aos arquivos de produção.

## Resultado esperado

Quem abrir o código deve conseguir responder rapidamente: onde começa cada página, qual arquivo controla cada comportamento, como as partes se relacionam, por que uma exceção existe e onde ajustar um valor sem afetar outras páginas. A leitura deve funcionar para pessoas e agentes de IA, sem exigir comentários em cada linha.

O trabalho é documental. Preservar HTML renderizado, CSS computado, ordem da cascata, ordem de carregamento dos scripts, JavaScript executável, interações, motion, acessibilidade, textos do site e conteúdo dos assets. Correções ou refatorações descobertas durante a revisão devem ser registradas como tarefas separadas.

## Inventário inicial observado

| Área | Arquivos mantidos | Situação que orienta o plano |
| --- | --- | --- |
| HTML | `index.html`, `en/index.html`, quatro cases em `projetos/` e seus pares em `en/projects/` | As seções e classes já identificam boa parte do conteúdo; os blocos de scripts no final têm ordem relevante e não devem ser reorganizados. |
| CSS compartilhado | `css/tokens.css`, `base.css`, `layout.css`, `components.css` | A API compartilhada e a ordem de importação estão descritas no README e em `docs/implementation-standards.md`; há poucos comentários nos arquivos globais. |
| CSS local | `css/index.css` e quatro `css/project-*.css` | Há comentários úteis, mas com formatos e níveis de detalhe diferentes; regras responsivas e exceções aparecem próximas dos blocos a que pertencem. |
| JS de interface | Arquivos em `js/`, incluindo `main.js`, texturas, setas, carrossel, vídeos e indicador dos cases | Alguns arquivos explicam quase cada variável; outros têm apenas comentários pontuais. Dependências entre HTML, CSS e scripts precisam de descrição curta e precisa. |
| JS de movimento | Arquivos em `js/motion/` | Há ordem de inicialização, gatilhos, SplitText e tratamentos de movimento reduzido documentados parcialmente. A ordem de `motion-design-system.js` antes dos reveals compartilhados é uma dependência já registrada. |
| Scripts de manutenção | `scripts/` e scripts mantidos em `docs/audits/` | Aplicar a mesma convenção após o site principal, onde comentários de uso e limites ajudam mais que descrições de cada comando. |

Arquivos em `vendor/`, bibliotecas geradas, assets e especificações Figma ficam fora da edição. O README e `docs/implementation-standards.md` recebem apenas a convenção final e o mapa de responsabilidades que se confirmarem durante o trabalho. Este plano não substitui as decisões técnicas já documentadas ali.

## Convenção proposta para o piloto

Escrever comentários de manutenção em português, inclusive no HTML em inglês, para que o código compartilhado tenha uma voz única. Comentários sobre texto editorial localizado podem usar o idioma da página quando isso evitar ambiguidade. Usar nomes reais de arquivos, classes, atributos e eventos; evitar rótulos genéricos como “lógica principal”.

| Tipo | Quando usar | Forma proposta |
| --- | --- | --- |
| Cabeçalho de arquivo | Em CSS e JS quando a responsabilidade não for óbvia pelo nome; curto, sem repetir o README inteiro | `/* Responsabilidade: ...; usado em: ... */` |
| Divisão de bloco | Antes de uma área extensa ou de uma responsabilidade nova no mesmo arquivo | CSS `/* --- Nome da área --- */`; JS `// --- Nome da responsabilidade ---` |
| Decisão ou exceção | Perto da regra, função ou gatilho afetado | Uma ou duas frases explicando **por que** existe, qual dependência preserva e onde o ajuste repercute. |
| Ponto de ajuste | Para parâmetros que um mantenedor provavelmente mudará | Nomear o parâmetro, unidade ou domínio e consequência da mudança, sem repetir a linha de código. |
| HTML | Somente em fronteiras não evidentes, por exemplo uma dependência de ordem entre scripts ou um bloco cujo papel não se entende pela semântica | `<!-- ... -->`, curto e próximo do trecho relevante. |

Não numerar seções de código: números envelhecem quando entram novos blocos. Não criar molduras extensas de caracteres, comentários em toda propriedade CSS ou toda variável JS, comentários de código morto, lembretes vagos ou afirmações não verificadas. Preferir explicar invariantes e relações entre arquivos a narrar o que uma instrução já diz.

### Exemplo de intenção, sujeito à revisão no piloto

```css
/* --- Navegação dos cases --- */
/* Mantém o indicador acima do conteúdo sem capturar interação fora dos links. */
```

```js
// --- Inicialização do movimento ---
// Aguarda a restauração do scroll antes de medir os gatilhos da home.
```

Os exemplos mostram formato e nível de explicação; só entram no código se corresponderem ao comportamento real do trecho escolhido.

## Sequência de implementação futura

### 1. Fixar a linha de base

- Registrar `git status` e separar alterações preexistentes, sobretudo em arquivos que outra pessoa possa estar editando. Não sobrescrever essas alterações.
- Conferir README, `AGENTS.md` e `docs/implementation-standards.md`; montar um mapa simples de páginas → CSS local → scripts carregados, distinguindo compartilhado e específico.
- Anotar as dependências de ordem comprovadas, hooks `data-motion`, classes de estado e pontos em que comentários antigos estejam obsoletos ou contradigam o código.
- Guardar os resultados atuais das verificações existentes para comparar após cada lote, sem criar uma suíte que apenas repita a implementação.

### 2. Fazer um piloto pequeno

- Aplicar a convenção em um CSS global, um CSS de página, um JS de interface, um JS de movimento e um par HTML PT/EN.
- Revisar se o índice visual dos blocos ajuda a localizar código, se os comentários explicam decisões reais e se a quantidade de texto não atrapalha a leitura.
- Fixar a convenção final em `docs/implementation-standards.md` e acrescentar ao README um mapa curto de arquivos e um link para a convenção. Ajustar este plano se o piloto revelar uma estrutura melhor.

### 3. Percorrer o código por responsabilidade

1. CSS compartilhado: tokens, base, layout e componentes. Explicar limites entre camadas e exceções relevantes sem mover seletores ou `@media`.
2. Home: `css/index.css`, `js/main.js`, módulos de giz, setas, highlights e `js/motion/` usados pela home; depois `index.html` e `en/index.html`.
3. Cases: em cada par PT/EN, revisar CSS local, JS específico e módulos de movimento relacionados. Tratar Design System e Inovações Disruptivas com atenção especial à ordem de scripts e aos gatilhos de scroll.
4. Scripts de manutenção: comentar entrada, uso, efeitos e limites de `scripts/` e `docs/audits/` quando os arquivos forem mantidos ativamente.

Em cada lote, adicionar cabeçalhos e divisões apenas onde houver mudança de responsabilidade; revisar comentários antigos, removendo duplicação ou texto desatualizado. Manter código, seletores, declarações, atributos, estrutura do DOM e ordem dos blocos onde estão. Não aproveitar o lote para renomear, formatar em massa, extrair funções ou alterar arquitetura.

### 4. Revisar o conjunto

- Verificar se comentários e README descrevem o estado real, se a terminologia é consistente e se cada arquivo tem uma responsabilidade encontrável.
- Conferir links e referências cruzadas entre arquivos; evitar caminhos, números de linha e medidas que envelhecem sem necessidade.
- Manter um registro breve do que foi documentado e das dúvidas técnicas encontradas, sem apresentar essas dúvidas como comportamento confirmado.

## Verificação por lote

- Revisar o diff linha a linha. Aceitar apenas comentários e, quando necessário, espaços que não mudem significado. Em CSS, não mover regras nem alterar declarações; em JS, não mover instruções; em HTML, não mudar nós, atributos ou textos exibidos.
- Rodar `git diff --check` e `node --check` nos JS editados. Rodar `node scripts/check-seo.mjs` se algum HTML for tocado; usar as verificações PT/EN existentes quando o par de páginas for editado.
- Comparar as páginas afetadas antes e depois em desktop e mobile, com movimento normal e reduzido, quando o lote tocar HTML ou comentários em áreas sensíveis de CSS/JS. A expectativa é igualdade visual e funcional.
- Fazer busca final por comentários obsoletos, menções a arquivos inexistentes, imports CSS entre páginas e alterações fora do escopo. Encerrar o lote somente com os resultados registrados.

## Definição de pronto

- O README aponta para a convenção e oferece um mapa correto das responsabilidades; `docs/implementation-standards.md` registra o padrão de comentários sem repetir todo o README.
- CSS e JS mantidos têm separações consistentes nos blocos complexos e comentários que explicam decisões, dependências e ajustes relevantes. HTML permanece conciso.
- Não há comentários contraditórios, código morto comentado ou descrições especulativas.
- Os diffs e verificações mostram que o trabalho foi documental e que as páginas PT/EN continuam equivalentes em estrutura e comportamento.
