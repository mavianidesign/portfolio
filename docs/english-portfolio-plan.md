# Portfólio em inglês — implementação e acompanhamento

Atualizado em 7 de dezembro de 2026. A versão em português continua na rota original; a versão em inglês usa HTML estático em `/en/`, inglês dos EUA e os mesmos CSS, JavaScript e assets. Não houve nó Figma para esta adaptação, portanto nenhuma spec Figma foi criada.

## Linha de base

Antes desta implementação, o repositório já tinha alterações locais em `css/index.css`, `docs/figma-specs/home-initial-sections-3942-881.md`, `docs/implementation-standards.md` e `js/motion/home-loader.js`. Elas foram preservadas. Os documentos antigos em `docs/audits/` foram tratados como histórico; a conferência usou o HTML, CSS e JavaScript atuais.

As cinco páginas em português tinham home, quatro cases, links para projetos e currículo, navegação por âncoras, indicador de seções dos cases, menu mobile, restauração do card ao voltar, vídeos, prévias roláveis e animações com GSAP/SplitText. Cada par abaixo conserva IDs de seção e atributos `data-motion`, `data-motion-group` e `data-motion-section` na mesma ordem.

## Matriz de páginas

| Português | English | Conteúdo e validação local |
| --- | --- | --- |
| `/index.html` | `/en/index.html` | Home, quatro cards, experiência, formação, sobre, contato e currículo: conferidos |
| `/projetos/jornadas-guiadas.html` | `/en/projects/guided-journeys.html` | Case, aviso de confidencialidade e indicador: conferidos |
| `/projetos/design-system.html` | `/en/projects/design-system.html` | Case, documentação e prévias: conferidos |
| `/projetos/web-design.html` | `/en/projects/web-design.html` | Case, imagens responsivas e prévias roláveis: conferidos |
| `/projetos/inovacoes-disruptivas.html` | `/en/projects/disruptive-innovations.html` | Case, jogos, vídeos e indicador: conferidos |

## Decisões editoriais e de interface

- Tradução em inglês dos EUA para texto editorial, navegação, datas, metadados, `alt`, ARIA e rótulos produzidos por JavaScript. Nomes de produtos, empresas e projetos permanecem como nomes próprios.
- Capturas de telas dos produtos permanecem originais. Um aviso em inglês em cada case explica que a interface mostrada nas imagens está em português.
- Um seletor fixo com bandeira circular aparece nas dez páginas. Fechado, mostra apenas o ícone do idioma ativo. Ao abrir, o próprio controle cresce primeiro em largura e revela o nome do idioma atual; depois cresce em altura e mostra a bandeira e o nome do outro idioma. A borda usa o token de destaque e não há sombra; a cor de fundo de hover aparece somente na opção de troca. O controle abre ao passar o mouse em dispositivos com hover e continua operável por clique, teclado ou toque com `<details>`. A opção ativa mantém `aria-current` no HTML; os links apontam para a página equivalente e o JavaScript conserva o fragmento da URL quando a seção existe em ambos os idiomas.
- O PDF inglês é um arquivo próprio, `assets/doc/Mateus_Aviani_Product_Designer_EN.pdf`, produzido a partir de um HTML editável no mesmo diretório. Foi revisado como uma página A4. Usa anos nas experiências cujos meses variam entre o currículo original e a home e evita identificar uma agência tratada de forma genérica no site. Antes de publicação, o titular deve confirmar dados, cargos e competências do currículo.
- Não foram adicionados framework nem dependências. Ajustes de composição específicos do inglês ficaram nos estilos da home e do case Inovações Disruptivas; o seletor e a nota sobre capturas usam o CSS compartilhado.

## Paridade de comportamento

| Recurso | Critério | Resultado local |
| --- | --- | --- |
| Navegação e links | Mesmos destinos internos e IDs em cada par; caminhos de CSS, JS, imagens, PDF e `srcset` existentes | Aprovado na verificação estática |
| Troca de idioma | Página equivalente, idioma atual anunciado, Escape fecha o controle, âncora preservada | Aprovado no navegador em 390 px nas cinco páginas inglesas |
| Menu mobile | Abre e fecha por clique e Escape, com ARIA localizado | Aprovado no navegador em 390 px |
| Retorno do case | Card e posição da home usam o mesmo estado de sessão por rota | Lógica compartilhada preservada; percurso manual completo ainda recomendado após publicação |
| Indicador de seções | Mesmos IDs e destinos por case | Aprovado na verificação estática |
| Vídeos | Reprodução e pausa mantidas; rótulos em inglês | Rótulos e ausência de erro de execução aprovados no navegador |
| Motion e SplitText | Mesmos alvos e ordem; divisão de texto marcada explicitamente, sem depender do tamanho da tradução | Aprovado na comparação de atributos; checagem visual local com movimento reduzido |
| Metadados | `lang`, canonical próprio, `hreflang` recíproco, título, descrição e Open Graph localizados | Aprovado na verificação estática |

## Validação executada

- `node docs/audits/english-portfolio-check.mjs`: cinco pares aprovados; verificou IDs, hooks de motion, links e assets locais, canonical, `hreflang`, locale Open Graph e PDF inglês de uma página.
- `node docs/audits/english-browser-check.mjs`: dez páginas em 1366, 1024, 900, 768, 640, 390 e 320 px, com `prefers-reduced-motion: reduce`; sem imagens quebradas, erros de execução ou overflow horizontal maior que 1 px. A verificação de fluxo em 390 px aprovou o seletor, a âncora, o menu e os rótulos de vídeo das cinco páginas inglesas.
- Revisão visual de capturas da home e de Inovações Disruptivas em 1366, 390 e 320 px; ajustes locais feitos para títulos longos. PDF inglês inspecionado visualmente em A4.
- A home e o case Inovações Disruptivas em inglês foram conferidos em 390 px com JavaScript desativado: o conteúdo permanece visível, o seletor nativo funciona e a home mostra links de navegação no lugar do menu dependente de script.
- A home e Jornadas Guiadas foram reabertos em português e inglês em 390 px com movimento normal: hero visível após a entrada, imagens íntegras e nenhum erro de execução. A comparação completa de cada sequência durante o scroll permanece na revisão manual após publicação.
- O seletor de idioma foi conferido aberto em PT e EN. Em 390 px com movimento normal, a medição mostrou largura em expansão enquanto a altura permanecia em 40 px; depois a altura cresceu até 84 px, com largura estabilizada em 168 px. Em movimento reduzido, o estado final aparece sem transição.
- Busca de resíduos em português: restam apenas nomes próprios, endereços, IDs de âncoras e a opção “Português” do seletor. Busca de imports CSS não encontrou stylesheet de uma página importado por outra.

## Pendências de entrega

- Confirmar com o titular o conteúdo factual do currículo inglês, especialmente cargos, períodos e proficiência em idiomas.
- Depois da publicação, percorrer as dez URLs públicas e testar manualmente troca de idioma, retorno pelo histórico, teclado, vídeos, prévias roláveis, movimento normal e ausência de JavaScript. A validação pública não pode ser registrada como concluída antes da publicação.
