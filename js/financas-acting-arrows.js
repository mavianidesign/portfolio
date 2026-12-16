// Geometria e entrada das setas de atuação de Minhas Finanças XR.
(function initializeFinancasActingArrows() {
  const section = document.querySelector(".financas-acting");
  const svg = section?.querySelector("[data-financas-acting-arrows]");
  const cards = section?.querySelectorAll(".financas-acting__steps > li");
  const cardsGroup = section?.querySelector('[data-motion="financas-acting-cards"]');
  const visual = section?.querySelector(".financas-acting__visual");
  const carousel = section?.nextElementSibling?.querySelector(".financas-carousel__scroller");
  const arrows = window.PerfectArrows;
  if (!svg || cards?.length < 3 || !cardsGroup || !visual || !carousel || !arrows) return;

  // Ajuste roughness separadamente para cada seta: 0 = traço liso; valores maiores = mais irregular.
  // A seed fixa impede que o desenho mude a cada recálculo do layout.
  const arrowStyles = [
    { roughness: 1.2, seed: 41 }, // Segundo card → imagens.
    { roughness: 1.2, seed: 42 }, // Terceiro card → carrossel.
  ];
  const RoughGenerator = window.RoughArrowRenderer?.RoughGenerator;
  const roughGenerator = RoughGenerator ? new RoughGenerator() : null;
  const chalkFilter = window.ChalkArrowFilter?.apply(svg);

  const desktop = matchMedia("(min-width: 1025px)");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const namespace = "http://www.w3.org/2000/svg";
  const strokes = [{ paths: [], started: false }, { paths: [], started: false }];
  let frame = 0;
  let scrollEndTimer = 0;
  const needsLayoutUpdate = [true, true];

  function point(x, y, origin) {
    return { x: x - origin.left, y: y - origin.top };
  }

  function cardLayoutRect(card) {
    const rect = card.getBoundingClientRect();
    // GSAP move o card na entrada; a seta usa sua posição final no layout.
    const enterY = Number(window.gsap?.getProperty(card, "y")) || 0;
    return {
      left: rect.left,
      right: rect.right,
      width: rect.width,
      height: rect.height,
      top: rect.top - enterY,
      bottom: rect.bottom - enterY,
    };
  }

  function updateArrow(index, from, to, bend) {
    const geometry = arrows.createArrow({
      from,
      to,
      // Aumente o valor absoluto de bend para arquear mais; inverta o sinal para trocar o lado.
      route: { type: "swoop", bend },
      // Ajuste size para aumentar ou reduzir a ponta das duas setas.
      end: { type: "open-arrow", size: 18 },
    });

    const stroke = strokes[index];
    const style = arrowStyles[index];
    [geometry.body, ...geometry.endDecorations.map((decoration) => decoration.path)]
      .forEach((segment, segmentIndex) => {
        let path = stroke.paths[segmentIndex];
        if (!path) {
          path = document.createElementNS(namespace, "path");
          stroke.paths.push(path);
          svg.append(path);
        }
        const nominalPath = arrows.toSvgPath(segment);
        const pathData = style.roughness === 0 || !roughGenerator
          ? nominalPath
          : roughGenerator.toPaths(roughGenerator.path(nominalPath, {
            roughness: style.roughness,
            seed: style.seed + segmentIndex,
            disableMultiStroke: true,
          }))[0].d;
        path.setAttribute("d", pathData);
        if (chalkFilter) path.setAttribute("filter", chalkFilter);
        if (!stroke.started) {
          const length = path.getTotalLength();
          path.style.strokeDasharray = `${length}`;
          path.style.strokeDashoffset = `${length}`;
        }
      });
  }

  function draw() {
    frame = 0;
    if (!desktop.matches) return;

    const sectionRect = section.getBoundingClientRect();
    const second = cardLayoutRect(cards[1]);
    const third = cardLayoutRect(cards[2]);
    const visualRect = visual.getBoundingClientRect();
    const carouselRect = carousel.getBoundingClientRect();
    if (!sectionRect.width || !carouselRect.width) return;

    const height = Math.ceil(Math.max(sectionRect.height, carouselRect.top - sectionRect.top + 24));
    svg.style.height = `${height}px`;
    svg.setAttribute("viewBox", `0 0 ${sectionRect.width} ${height}`);

    // Segunda etapa -> div das imagens. A entrada das imagens internas não move a ponta.
    if (!strokes[0].started || needsLayoutUpdate[0]) {
      updateArrow(0,
        point(second.right + 8, second.top + second.height * 0.48, sectionRect),
        point(visualRect.left - 12, visualRect.top + Math.min(visualRect.height * 0.26, 190), sectionRect),
        0.12,
      );
      needsLayoutUpdate[0] = false;
    }

    // Terceira etapa -> div do carrossel. O caminho permanece fixo durante a rolagem.
    if (!strokes[1].started || needsLayoutUpdate[1]) {
      updateArrow(1,
        point(third.left + third.width * 0.65, third.bottom + 8, sectionRect),
        point(carouselRect.left + Math.min(carouselRect.width * 0.35, 180), carouselRect.top - 16, sectionRect),
        -0.12,
      );
      needsLayoutUpdate[1] = false;
    }
  }

  function requestDraw() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function requestLayoutDraw() {
    needsLayoutUpdate[0] = true;
    needsLayoutUpdate[1] = true;
    requestDraw();
  }

  function revealArrow(index) {
    const stroke = strokes[index];
    if (stroke.started || !desktop.matches) return;
    needsLayoutUpdate[index] = true;
    draw();
    if (!stroke.paths.length) return;
    stroke.started = true;

    if (reducedMotion.matches || !window.gsap) {
      stroke.paths.forEach((path) => {
        path.style.strokeDasharray = "";
        path.style.strokeDashoffset = "";
      });
      return;
    }

    // Ritmo do desenho: primeiro o corpo, depois a ponta. Ajuste as durações aqui.
    const timeline = gsap.timeline({
      onComplete: () => gsap.set(stroke.paths, { clearProps: "strokeDasharray,strokeDashoffset" }),
    });
    timeline.to(stroke.paths[0], { strokeDashoffset: 0, duration: 0.20, ease: "power1.inOut" });
    timeline.to(stroke.paths.slice(1), { strokeDashoffset: 0, duration: 0.18, ease: "power1.out" }, "-=0.06");
  }

  function revealFirstAfterCard() {
    if (cardsGroup.dataset.secondCardRevealed === "true") revealArrow(0);
  }

  // A primeira seta parte do segundo card assim que a entrada dele termina.
  cardsGroup.addEventListener("financas-second-card-revealed", revealFirstAfterCard);
  revealFirstAfterCard(); // Cobre o caso em que o evento ocorreu antes deste script carregar.

  // O carrossel entra em top 65%; a segunda seta começa um pouco antes, em top 72%.
  window.ScrollTrigger?.create({
    trigger: carousel,
    start: "top 72%",
    invalidateOnRefresh: true,
    once: true,
    onEnter: () => revealArrow(1),
  });

  const observer = new ResizeObserver(requestLayoutDraw);
  [section, cards[1], cards[2], visual, carousel].forEach((element) => observer.observe(element));
  visual.querySelectorAll("img").forEach((image) => image.addEventListener("load", requestLayoutDraw));
  desktop.addEventListener("change", () => {
    requestLayoutDraw();
    if (desktop.matches) {
      const carouselBounds = carousel.getBoundingClientRect();
      revealFirstAfterCard();
      if (carouselBounds.top <= innerHeight * 0.72) revealArrow(1);
    }
  });
  window.addEventListener("resize", requestLayoutDraw, { passive: true });
  window.addEventListener("load", requestLayoutDraw, { once: true });
  window.ScrollTrigger?.addEventListener("refresh", requestLayoutDraw);
  window.addEventListener("scroll", () => {
    const bounds = section.getBoundingClientRect();
    if (bounds.top > innerHeight + 200 || bounds.bottom < -200) return;
    requestDraw();
    clearTimeout(scrollEndTimer);
    scrollEndTimer = setTimeout(requestDraw, 900); // Reposiciona após as entradas GSAP terminarem.
  }, { passive: true });

  requestDraw();
})();
