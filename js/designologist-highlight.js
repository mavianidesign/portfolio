// Configuração e sequência do marca texto de Designólogo, compartilhadas com hero-highlight.js.
const { annotate } = window.RoughNotation;

// Ajuste aqui o traço usado nos marca textos da hero e de Designólogo.
window.portfolioHomeHighlightStyle = {
  strokeWidthMultiplier: 0.8,
  verticalOffsetMultiplier: 0.5,
  iterations: 2,
  roughness: 2,
  seed: 1256,
  animationDuration: 210,
  staggerMs: 120,
};

const definitionList = document.querySelector(".home-designologist__copy ol");
const annotations = [];
let sequenceVersion = 0;

function showPhrase(selector, type, options = {}) {
  const item = definitionList?.querySelector(selector)?.closest("li");
  if (!item) return;

  // Resolve os spans novamente: SplitText pode recriar as linhas no resize.
  const target = {
    ownerDocument: document,
    observedElements: [item],
    getClientRects() {
      return [...item.querySelectorAll(selector)]
        .flatMap((span) => [...span.getClientRects()]);
    },
  };
  const firstRect = target.getClientRects()[0];
  if (!firstRect) return;

  const style = window.portfolioHomeHighlightStyle;
  const annotation = annotate(target, {
    type,
    color: options.color,
    strokeWidth: options.strokeWidth ?? 1.5,
    padding: options.padding ?? 3,
    iterations: style.iterations,
    roughness: style.roughness,
    seed: style.seed + annotations.length,
    animationDuration: style.animationDuration,
    animate: !matchMedia("(prefers-reduced-motion: reduce)").matches,
    layer: { root: item, placement: options.placement ?? "overlay", zIndex: options.zIndex ?? 1 },
  });
  annotations.push(annotation);
  return annotation.show().finished;
}

window.portfolioDesignologistHighlight = {
  async show() {
    if (!definitionList) return;
    const currentSequence = ++sequenceVersion;
    annotations.splice(0).forEach((annotation) => annotation.remove());
    const rootStyle = getComputedStyle(document.documentElement);
    const ink = rootStyle.getPropertyValue("--color-accent").trim();
    const mark = rootStyle.getPropertyValue("--color-highlight-mark").trim();
    const highlightRect = definitionList.querySelector("[data-designologist-highlight]")?.getBoundingClientRect();
    const style = window.portfolioHomeHighlightStyle;

    await showPhrase("[data-designologist-highlight]", "underline", {
      color: mark,
      strokeWidth: (highlightRect?.height ?? 16) * style.strokeWidthMultiplier,
      padding: [0, 0, -(highlightRect?.height ?? 16) * style.verticalOffsetMultiplier, 0],
      placement: "underlay",
      zIndex: -1,
    });
    if (currentSequence !== sequenceVersion) return;
    await showPhrase("[data-designologist-underline]", "underline", { color: ink, padding: 1 });
    if (currentSequence !== sequenceVersion) return;
    await showPhrase("[data-designologist-box]", "box", { color: ink, padding: 4 });
    if (currentSequence !== sequenceVersion) return;

    // Rough Notation ignora `iterations` para `bracket`; cada instancia cria um traco.
    const bracketStrokes = 4;
    const bracketAnimations = [];
    for (let index = 0; index < bracketStrokes; index += 1) {
      const bracket = annotate(definitionList, {
        type: "bracket",
        brackets: ["left"],
        color: ink,
        strokeWidth: 1.5,
        padding: [4, 0, 4, 4],
        roughness: 2,
        seed: 1259 + index,
        animationDuration: 320,
        animate: !matchMedia("(prefers-reduced-motion: reduce)").matches,
        layer: { root: definitionList, placement: "overlay", zIndex: 1 },
      });
      annotations.push(bracket);
      bracketAnimations.push(bracket.show().finished);
    }
    await Promise.all(bracketAnimations);
  },
};
