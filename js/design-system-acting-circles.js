(function initializeActingCircles() {
  const figure = document.querySelector(".ds-acting-visual");
  const image = figure?.querySelector("img");
  const roughNotation = window.RoughNotation;
  if (!figure || !image || !roughNotation) return;

  // Limites na imagem original (2735 × 2432), incluindo a foto em cada canto.
  // Ajuste estes retângulos se a composição PNG mudar.
  const regions = [
    { x: 2171, y: 208, width: 540, height: 273 }, // Product Owner + Scrum Master
    { x: 18, y: 513, width: 533, height: 153 }, // UX/UI Designer
    { x: 2171, y: 1058, width: 540, height: 178 }, // Product Owner
  ];

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let shown = false;

  function showCircles() {
    if (shown || !image.complete || !image.naturalWidth) return;
    shown = true;

    const color = getComputedStyle(document.documentElement)
      .getPropertyValue("--color-border").trim();
    const annotations = regions.map((region, index) => {
      const target = {
        ownerDocument: document,
        observedElements: [image],
        getClientRects() {
          const bounds = image.getBoundingClientRect();
          const scaleX = bounds.width / image.naturalWidth;
          const scaleY = bounds.height / image.naturalHeight;
          return [{
            x: bounds.left + region.x * scaleX,
            y: bounds.top + region.y * scaleY,
            width: region.width * scaleX,
            height: region.height * scaleY,
          }];
        },
      };

      return roughNotation.annotate(target, {
        type: "circle",
        color,
        strokeWidth: 2,
        roughness: 1.8,
        padding: 4,
        iterations: 2,
        seed: 41 + index,
        animationDuration: 650,
        animate: !reducedMotion,
        layer: { root: figure, placement: "overlay", zIndex: 1 },
      });
    });

    roughNotation.annotationGroup(annotations).show();
  }

  if (!('IntersectionObserver' in window)) {
    if (image.complete) showCircles();
    else image.addEventListener("load", showCircles, { once: true });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    if (image.complete) showCircles();
    else image.addEventListener("load", showCircles, { once: true });
  }, { threshold: 0.3 });
  observer.observe(figure);
})();
