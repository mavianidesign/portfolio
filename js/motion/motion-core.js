// Fundação GSAP compartilhada; expõe window.portfolioMotion aos módulos carregados depois.
(function initializeMotionFoundation() {
  const { gsap, ScrollTrigger, SplitText } = window;

  if (!gsap || !ScrollTrigger) {
    console.warn("Motion foundation unavailable: GSAP or ScrollTrigger was not loaded.");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  if (SplitText) gsap.registerPlugin(SplitText);

  // --- Parâmetros e condições compartilhados ---
  const defaults = Object.freeze({
    duration: 0.7,
    ease: "power2.out",
    stagger: 0.08,
    // SCROLL COMPARTILHADO: titulos de secao e imagem de Sobre Mim da home.
    // "top 55%" = topo do proprio elemento a 55% da altura da janela.
    // Alterar aqui afeta tambem as outras paginas; prefira data-motion-start
    // no elemento da home para um ajuste exclusivo.
    scrollStart: "top 55%",
  });

  const conditions = Object.freeze({
    desktop: "(min-width: 56.3125rem)",
    compact: "(max-width: 56.25rem)",
    reduceMotion: "(prefers-reduced-motion: reduce)",
  });

  const createMatchMedia = (scope) => scope
    ? gsap.matchMedia(scope)
    : gsap.matchMedia();

  // Na home, o navegador pode restaurar o scroll entre a leitura inicial
  // do ScrollTrigger e a criacao dos gatilhos. Aguarde essa restauracao
  // para nao calcular entradas futuras com uma posicao de scroll antiga.
  const homeReady = document.querySelector(".home-hero")
    ? new Promise((resolve) => {
      const prepare = () => {
        Promise.resolve(document.fonts?.ready).then(() => {
          requestAnimationFrame(() => requestAnimationFrame(() => {
            ScrollTrigger.refresh();
            resolve();
          }));
        });
      };
      if (document.readyState === "complete") prepare();
      else window.addEventListener("pageshow", prepare, { once: true });
    })
    : null;
  const whenReady = (initialize) => {
    if (homeReady) homeReady.then(initialize);
    else initialize();
  };

  window.portfolioMotion = Object.freeze({
    gsap,
    ScrollTrigger,
    defaults,
    conditions,
    createMatchMedia,
    whenReady,
  });

  document.documentElement.classList.add("gsap-ready");
}());
