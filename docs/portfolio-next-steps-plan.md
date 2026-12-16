# Próximas etapas do portfólio

Registrado em 11 de dezembro de 2026. Este documento guarda intenções para trabalhos futuros; nenhum item abaixo está implementado por este plano.

## Contexto e limites

- O portfólio tem páginas equivalentes em português e inglês. Toda alteração de conteúdo ou interface deve considerar os dois idiomas.
- A base visual já usa textura de lousa e marcas de giz, documentadas em `docs/implementation-standards.md` e implementadas em `css/base.css`, `css/components.css` e `js/chalk-textures.js`. Os novos elementos devem compor essa base.
- O case Web Design já tem amostras de cor locais em `css/project-web-design.css`; o Design System tem `.ds-swatch` em `css/project-design-system.css`. A aproximação visual deve partir da comparação entre esses dois padrões.
- Seguir `README.md`, `AGENTS.md` e `docs/implementation-standards.md`. Não adicionar framework, Tailwind ou dependências novas sem aprovação.
- Se uma etapa futura usar um nó Figma, cumprir a especificação, extração de assets e comparação exigidas em `AGENTS.md`. Este plano não atribui medidas ou conteúdos ao Figma.

## 1. Geometria e escritos de giz

**Objetivo:** acrescentar elementos geométricos com textura de giz ao fundo e pequenos easter eggs escritos como giz.

- Mapear em quais páginas e regiões os elementos ajudam a composição, preservando a leitura e os visuais já existentes.
- Definir os desenhos, frases, idioma e posicionamento antes da implementação. Os textos dos easter eggs ainda não foram fornecidos.
- Tratar desenhos puramente decorativos como decoração; textos legíveis devem continuar em HTML, sem informação essencial embutida em imagem.
- Respeitar `prefers-reduced-motion`, contraste, responsividade e a ausência de rolagem horizontal causada por decoração.

**Critério de conclusão:** geometria e escritos coerentes com o tema editorial, sem encobrir conteúdo ou controles, em desktop e mobile.

## 2. Análise visual nos projetos de Web Design

**Objetivo:** apresentar perfil e arquétipo de cada projeto de website por características, com gráfico interativo e uma carta de tarô como síntese visual do tipo de projeto. Atualizar as amostras de cor para a linguagem visual do case Design System.

- Levantar para cada projeto as características, seus valores ou categorias, a justificativa da leitura e o arquétipo correspondente. Não inventar classificações ou métricas.
- Definir a leitura do gráfico, as interações úteis e uma alternativa textual equivalente para teclado, toque, leitor de tela e ausência de JavaScript.
- Definir o conteúdo e a arte da carta de tarô como metáfora visual do projeto, evitando apresentá-la como dado factual ou avaliação objetiva.
- Comparar os estilos atuais de `.web-design-project__swatch` e `.ds-swatch`; aplicar uma solução coerente com a arquitetura CSS existente, sem fazer uma página importar o CSS da outra.
- Manter os pares `projetos/web-design.html` e `en/projects/web-design.html` alinhados. Se houver repetição de dados entre projetos, usar estrutura de dados adequada, preservando HTML semântico e carregamento progressivo.

**Critério de conclusão:** cada projeto tem uma análise compreensível, gráfico operável e acessível, síntese em carta e paleta com aparência consistente com o Design System, inclusive em telas estreitas.

## 3. Seção Sobre mim

**Objetivo:** adicionar mais fotografias pessoais e números de clientes e outros resultados quantitativos à seção Sobre mim da home.

- Selecionar fotografias autorizadas para publicação, com recortes, dimensões e textos alternativos adequados.
- Confirmar cada número, período de referência, definição e fonte antes de publicar. Distinguir clientes, projetos e outros indicadores para não misturar contagens.
- Definir quais números são públicos, especialmente quando houver contratos ou clientes sujeitos a confidencialidade.
- Integrar fotos e indicadores em `index.html` e `en/index.html`, preservando a estrutura e a animação existentes quando possível.

**Critério de conclusão:** conteúdo verificável, leitura clara nos dois idiomas, imagens otimizadas e layout responsivo sem perda da composição desktop.

## 4. Código como case para quem o inspeciona

O plano de execução detalhado desta etapa está em `docs/code-commentation-plan.md`.

**Objetivo:** tornar HTML, CSS e JavaScript fáceis de percorrer e entender por pessoas e agentes de IA, com sequência e comentários consistentes. Esta etapa é editorial: não deve mudar comportamento, aparência, API pública nem fazer refatoração funcional. O resultado fica no código e na documentação, sem virar uma seção visual do portfólio.

- Inventariar a organização atual dos arquivos e alinhar as explicações com `README.md` e `docs/implementation-standards.md` antes de editar comentários.
- Definir uma convenção única para cabeçalhos de arquivo, divisões de seção, comentários de intenção, dependências e pontos de ajuste. Registrar a convenção no README ou na documentação de implementação.
- Em HTML, comentar apenas limites ou relações que a semântica e os nomes das classes não expliquem sozinhos.
- Em CSS, usar divisões e comentários para tornar visível a responsabilidade e o fluxo dos blocos existentes, sem mover regras nem alterar a cascata. Documentar composição, exceções e valores cujo motivo não esteja evidente; evitar comentários que apenas repitam o seletor.
- Em JavaScript, explicar inicialização, dados, eventos, dependências entre scripts, estados, falhas e movimento reduzido onde isso ajudar a manutenção.
- Aplicar a convenção gradualmente, em pares de páginas PT/EN e arquivos relacionados. Revisar diffs para confirmar que as mudanças foram apenas comentários e formatação sem efeito na cascata ou na execução.

**Critério de conclusão:** um leitor consegue localizar o ponto de entrada, a responsabilidade de cada arquivo e os ajustes principais pelo README e pelos comentários; o site mantém o mesmo resultado visual e funcional.

## Ordem sugerida e insumos

1. Reunir frases dos easter eggs, características e arquétipos dos projetos, arte ou direção das cartas, fotografias e indicadores comprovados.
2. Detalhar e implementar os elementos de giz e o case Web Design, validando cada etapa separadamente.
3. Atualizar Sobre mim com os insumos aprovados para publicação.
4. Documentar a convenção e aplicá-la ao código existente, sem misturar esta etapa editorial com mudanças de interface.

Para cada implementação futura, validar as larguras de 1366, 1024, 900, 768, 640, 390 e 320 px quando aplicável; conferir acessibilidade, movimento reduzido, paridade de idiomas, ausência de overflow horizontal e os critérios de `AGENTS.md`.
