import { createArrow, toSvgPath } from "@rougher-stuff/perfect-arrows";

const svgNamespace = "http://www.w3.org/2000/svg";
// GEOMETRIA DAS SETAS DE FORMAÇÃO: ajuste as coordenadas para mover a origem
// (from) e a ponta (to) dentro do viewBox declarado no index.html.
// bend define o arqueamento: inverter seu sinal troca o lado da curva.
// O rotate(180deg) do desktop e o rotate(90deg) no mobile ficam em css/index.css.
const configurations = {
  first: { from: { x: 292, y: 52 }, to: { x: 18, y: 40 }, bend: -0.16 },
  second: { from: { x: 308, y: 32 }, to: { x: 18, y: 34 }, bend: 0.12 },
};

document.querySelectorAll("[data-education-arrow]").forEach((svg) => {
  const configuration = configurations[svg.dataset.educationArrow];
  if (!configuration) return;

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
      path.setAttribute("d", toSvgPath(geometry));
      path.classList.add(index === 0 ? "education-arrow__body" : "education-arrow__head");
      svg.append(path);
    });
});
