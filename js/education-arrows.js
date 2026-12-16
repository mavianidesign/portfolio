// Desenha as setas da Formação; posições de exibição ficam em css/index.css.
const svgNamespace = "http://www.w3.org/2000/svg";
const RoughGenerator = window.RoughArrowRenderer?.RoughGenerator;
const roughGenerator = RoughGenerator ? new RoughGenerator() : null;
const { createArrow, toSvgPath } = window.PerfectArrows ?? {};
// GEOMETRIA DAS SETAS DE FORMAÇÃO: ajuste as coordenadas para mover a origem
// (from) e a ponta (to) dentro do viewBox declarado no index.html.
// bend define o arqueamento: inverter seu sinal troca o lado da curva.
// O rotate(180deg) do desktop e o rotate(90deg) no mobile ficam em css/index.css.
const configurations = {
  // ROUGHNESS: 0 mantém o traço atual; aumente para dar irregularidade a cada seta.
  // A seed fixa mantém o desenho estável em cada carregamento.
  first: { from: { x: 292, y: 52 }, to: { x: 18, y: 40 }, bend: -0.16, roughness: 0, seed: 43 },
  second: { from: { x: 308, y: 32 }, to: { x: 18, y: 34 }, bend: 0.12, roughness: 0, seed: 44 },
};

if (createArrow && toSvgPath) document.querySelectorAll("[data-education-arrow]").forEach((svg) => {
  const configuration = configurations[svg.dataset.educationArrow];
  if (!configuration) return;
  const chalkFilter = window.ChalkArrowFilter?.apply(svg);

  const arrow = createArrow({
    from: configuration.from,
    to: configuration.to,
    route: { type: "swoop", bend: configuration.bend },
    // PONTA: altere size para aumentar ou diminuir a cabeça das duas setas.
    end: { type: "open-arrow", size: 26 },
  });

  [arrow.body, ...arrow.endDecorations.map((decoration) => decoration.path)]
    .forEach((geometry, index) => {
      const path = document.createElementNS(svgNamespace, "path");
      const nominalPath = toSvgPath(geometry);
      const pathData = configuration.roughness === 0 || !roughGenerator
        ? nominalPath
        : roughGenerator.toPaths(roughGenerator.path(nominalPath, {
          roughness: configuration.roughness,
          seed: configuration.seed + index,
          disableMultiStroke: true,
        }))[0].d;
      path.setAttribute("d", pathData);
      if (chalkFilter) path.setAttribute("filter", chalkFilter);
      path.classList.add(index === 0 ? "education-arrow__body" : "education-arrow__head");
      svg.append(path);
    });
});
