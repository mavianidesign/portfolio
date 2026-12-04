const { annotate } = window.RoughNotation;

const listItem = document.querySelector(".home-designologist__highlight-line");
let annotation;

window.portfolioDesignologistHighlight = {
  show() {
    if (!listItem) return;

    if (!annotation) {
      // Busca os spans a cada medição: SplitText pode recriá-los ao quebrar linhas.
      const target = {
        ownerDocument: document,
        observedElements: [listItem],
        getClientRects() {
          return [...listItem.querySelectorAll("[data-designologist-highlight]")]
            .flatMap((span) => [...span.getClientRects()]);
        },
      };
      const firstRect = target.getClientRects()[0];
      if (!firstRect) return;

      annotation = annotate(target, {
        // COR DO MARCA TEXTO: amarelo ocre suave, contraste 5,17:1 com #f2f2f2.
        color: "#746520",
        // FAIXA: o tipo highlight fixa 95% da altura; esta linha grossa permite
        // ajustar a espessura aqui (multiplicador da altura do texto).
        type: "underline",
        strokeWidth: firstRect.height * 1.2,
        // Centraliza a faixa na altura das letras. Ajuste a fração para subir/descer.
        padding: [0, 0, -firstRect.height * 0.5, 0],
        iterations: 1,
        roughness: 3,
        seed: 68,
        animationDuration: 360,
        animate: !matchMedia("(prefers-reduced-motion: reduce)").matches,
        // O SVG fica no item da lista, fora do overflow: clip do SplitText.
        layer: { root: listItem, placement: "underlay", zIndex: -1 },
      });
    }

    if (!annotation.isShowing()) annotation.show();
  },
};
