// Revela o marca texto da hero após portfolio:home-revealed.
(() => {
  const copy = document.querySelector(".home-hero__copy");
  const targets = copy ? [...copy.querySelectorAll("[data-home-highlight]")] : [];
  if (!copy || !targets.length || !window.RoughNotation?.annotate) return;

  let shown = false;
  const show = () => {
    if (shown) return;
    shown = true;

    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const color = getComputedStyle(document.documentElement)
      .getPropertyValue("--color-highlight-mark").trim();
    const style = window.portfolioHomeHighlightStyle;

    targets.forEach((target, index) => {
      const firstRect = target.getClientRects()[0];
      if (!firstRect) return;

      const annotation = window.RoughNotation.annotate(target, {
        type: "underline",
        color,
        strokeWidth: firstRect.height * style.strokeWidthMultiplier,
        padding: [0, 0, -firstRect.height * style.verticalOffsetMultiplier, 0],
        iterations: style.iterations,
        roughness: style.roughness,
        seed: style.seed + index,
        animationDuration: style.animationDuration,
        animate: !reduceMotion,
        layer: { root: copy, placement: "underlay", zIndex: -1 },
      });

      if (reduceMotion) annotation.show();
      else setTimeout(() => annotation.show(), index * style.staggerMs);
    });
  };

  document.addEventListener("portfolio:home-revealed", show, { once: true });
  document.addEventListener("DOMContentLoaded", () => {
    if (document.documentElement.classList.contains("home-loader-active")) return;
    Promise.resolve(document.fonts?.ready).then(() => {
      requestAnimationFrame(() => requestAnimationFrame(show));
    });
  }, { once: true });
})();
