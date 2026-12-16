// Filtro SVG de giz compartilhado pelas setas da home e de Minhas Finanças XR.
(function initializeChalkArrowFilter() {
  const namespace = "http://www.w3.org/2000/svg";
  let nextId = 0;

  function element(name, attributes = {}) {
    const node = document.createElementNS(namespace, name);
    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  }

  function apply(svg) {
    const id = `chalk-arrow-grain-${++nextId}`;
    const defs = element("defs");
    const filter = element("filter", {
      id,
      x: "-10%",
      y: "-80%",
      width: "120%",
      height: "260%",
    });

    filter.append(
      element("feTurbulence", {
        type: "fractalNoise",
        baseFrequency: "0.6",
        numOctaves: "2",
        seed: "17",
        result: "grain",
      }),
      element("feColorMatrix", {
        in: "grain",
        type: "matrix",
        values: "0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.55 0.55 0.55 0 -0.05",
        result: "chalkTexture",
      }),
      element("feComposite", {
        in: "SourceGraphic",
        in2: "chalkTexture",
        operator: "in",
      }),
    );
    defs.append(filter);
    svg.prepend(defs);
    return `url(#${id})`;
  }

  window.ChalkArrowFilter = { apply };
})();
