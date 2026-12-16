// SplitText dos parágrafos dos quatro cases; mantém visibilidade estática em movimento reduzido.
window.portfolioMotion?.whenReady(function initializeCaseTextMotion() {
  const motion = window.portfolioMotion;
  const main = document.querySelector("main");

  if (!motion || !main || !main.querySelector('[data-motion-section="case-intro"]')) return;

  const textTargets = [...main.querySelectorAll("p")].filter((element) => {
    if (element.matches(".eyebrow, .notice__title, .challenge-number, .dungeons-challenge__number")) return false;
    if (element.closest(".notice, .ds-type-sample")) return false;
    // O card revela seu conteudo como um unico bloco, sem SplitText interno.
    if (element.closest('.surface-card, .role-acting__card, [data-motion="role-brief-cards"]')) return false;
    if (element.matches(".ds-challenges .ds-list > p")) return false;
    // Insights-chave ja usam uma unica timeline: linha e conteudo compartilham o gatilho.
    if (element.closest('[data-motion-group="line-reveal"]')) return false;
    if (element.querySelector("img, svg, .icon-badge")) return false;

    // Alvos definidos no HTML de origem; a traducao nao altera a selecao.
    return element.hasAttribute("data-motion-split");
  });

  if (!textTargets.length) return;

  const {
    gsap, ScrollTrigger, defaults, conditions, createMatchMedia,
  } = motion;
  const media = createMatchMedia(main);

  media.add(conditions, ({ conditions: state }) => {
    if (state.reduceMotion || !window.SplitText) return;

    const splits = [];

    textTargets.forEach((element) => {
      let lineTween;
      let revealRequested = false;
      const revealLines = () => {
        revealRequested = true;
        lineTween?.play();
      };
      const split = window.SplitText.create(element, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        aria: "none",
        onSplit(self) {
          // Ajuste aqui os parametros do SplitText dos quatro cases.
          lineTween = gsap.from(self.lines, {
            paused: true,
            immediateRender: true,
            yPercent: 100,
            autoAlpha: 0,
            duration: 0.72,
            stagger: 0.09,
            ease: defaults.ease,
          });
          // O gatilho pode disparar antes de as linhas serem recriadas após carregar a fonte.
          if (revealRequested) lineTween.play();
          return lineTween;
        },
      });
      splits.push(split);

      const cover = element.closest('[data-motion-section="case-intro"]');
      const financas = element.closest('[data-motion-section="financas-opening"]');
      const role = element.closest('[data-motion-section="role-opening-sequence"]');
      const dungeons = element.closest('[data-motion-section="dungeons-opening-sequence"]');
      const eventsStatement = element.matches('[data-motion="events-statement"]');
      const dungeonsCopy = element.matches('[data-motion="dungeons-section-copy"]');
      const opening = financas || role || dungeons;
      const coverIndex = cover
        ? [...cover.querySelectorAll('.case-cover__copy > p')].indexOf(element)
        : -1;
      const lineDelay = coverIndex >= 0 ? 0.22 + coverIndex * 0.12
        : opening ? 0.12 : 0;
      const trigger = opening?.querySelector(".case-title")
        || (dungeonsCopy
          ? element.closest('[data-motion-section="dungeons-content-sequence"]')
            ?.querySelector('[data-motion="dungeons-section-title"]')
          : null)
        || element;
      let start = element.dataset.motionStart || defaults.scrollStart;
      if (financas) start = "top 42%";
      else if (role) start = "top 68%";
      else if (dungeons) start = "top 76%";
      else if (dungeonsCopy) start = "top 74%";
      else if (eventsStatement) start = "top 65%";

      if (cover) {
        // A capa já está visível na abertura; um ScrollTrigger iniciado após
        // seu ponto de entrada pode deixar as linhas pausadas e invisíveis.
        gsap.delayedCall(lineDelay, revealLines);
        return;
      }

      ScrollTrigger.create({
        trigger,
        start,
        invalidateOnRefresh: true,
        once: true,
        onEnter() {
          if (lineDelay) gsap.delayedCall(lineDelay, revealLines);
          else revealLines();
        },
      });
    });

    return () => splits.forEach((split) => split.revert());
  });
});
