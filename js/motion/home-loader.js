// Abertura opcional da home; sinaliza portfolio:home-revealed para os demais efeitos.
/* Altere apenas esta chave para ligar ou desligar a abertura. */
const ENABLE_HOME_LOADER = true;

(function initializeHomeLoader() {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  if (!ENABLE_HOME_LOADER || location.hash
    || reducedMotion.matches
    || performance.getEntriesByType("navigation")[0]?.type === "back_forward") return;

  try {
    if (sessionStorage.getItem("portfolio:home-project-return")) return;
  } catch { /* O teste continua quando o armazenamento não está disponível. */ }

  const root = document.documentElement;
  const activeClass = "home-loader-active";
  const movingClass = "home-loader-moving";
  const gifSource = new URL("../../assets/images/index/loader_noloop.gif", document.currentScript.src).href;
  const gifCycleMs = 2920; // 73 quadros de 40 ms no GIF sem loop.
  let finished = false;
  let motionTween;
  let revealTween;
  let gifTimer;
  let logo;
  let loaderImage;

  const finish = () => {
    if (finished) return;
    finished = true;
    clearTimeout(watchdog);
    clearTimeout(gifTimer);
    motionTween?.kill();
    revealTween?.kill();
    root.classList.remove(activeClass, movingClass);
    loaderImage?.remove();
    if (window.gsap) {
      window.gsap.set([".site-header", ".language-switcher", ".home-hero__title", ".home-hero__copy"], {
        clearProps: "opacity,visibility,transform",
      });
    }
    document.dispatchEvent(new Event("portfolio:home-revealed"));
  };

  root.classList.add(activeClass);
  const preload = document.createElement("link");
  preload.rel = "preload";
  preload.as = "image";
  preload.href = gifSource;
  document.head.append(preload);
  const watchdog = setTimeout(finish, 8000);
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) finish();
  });
  window.addEventListener("pagehide", finish, { once: true });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) finish();
  });

  document.addEventListener("DOMContentLoaded", () => {
    if (finished) return;
    logo = document.querySelector(".home_hero__logo_bg");
    const motion = window.portfolioMotion;
    if (!logo || !motion?.gsap) {
      finish();
      return;
    }

    loaderImage = document.createElement("img");
    loaderImage.className = "home-loader__image";
    loaderImage.width = 1308;
    loaderImage.height = 1744;
    loaderImage.alt = "";
    loaderImage.setAttribute("aria-hidden", "true");
    document.body.append(loaderImage);

    const gifReady = new Promise((resolve, reject) => {
      const ready = () => {
        loaderImage.classList.add("is-ready");
        resolve(performance.now());
      };
      loaderImage.addEventListener("load", ready, { once: true });
      loaderImage.addEventListener("error", reject, { once: true });
      loaderImage.src = gifSource;
      if (loaderImage.complete && loaderImage.naturalWidth) ready();
    });

    const staticReady = logo.complete && logo.naturalWidth
      ? Promise.resolve()
      : new Promise((resolve, reject) => {
        logo.addEventListener("load", resolve, { once: true });
        logo.addEventListener("error", reject, { once: true });
        if (logo.complete) {
          if (logo.naturalWidth) resolve();
          else reject(new Error("Imagem estática não carregada"));
        }
      });
    const motionReady = new Promise((resolve) => motion.whenReady(resolve));

    const start = async () => {
      try {
        const [gifReadyAt] = await Promise.all([
          gifReady, staticReady, document.fonts?.ready, motionReady,
        ]);
        if (finished) return;
        if (window.scrollY > 2 || location.hash) {
          finish();
          return;
        }

        // O GIF para no último quadro; a API de imagem não informa quando isso acontece.
        gifTimer = setTimeout(() => {
          if (finished) return;
          const gsap = motion.gsap;
          const from = loaderImage.getBoundingClientRect();
          const to = logo.getBoundingClientRect();
          if (!to.width || !to.height) {
            finish();
            return;
          }

          gsap.set(loaderImage, {
            top: from.top, left: from.left, width: from.width, height: from.height,
            transform: "none",
          });
          root.classList.add(movingClass);
          motionTween = gsap.to(loaderImage, {
            top: to.top, left: to.left, width: to.width, height: to.height,
            opacity: 0.1, duration: 0.8, ease: "power2.inOut",
            onComplete() {
              const revealTargets = [
                document.querySelector(".site-header"),
                document.querySelector(".language-switcher"),
                document.querySelector(".home-hero__title"),
                document.querySelector(".home-hero__copy"),
              ].filter(Boolean);
              gsap.set(revealTargets, { autoAlpha: 0, y: 12 });
              gsap.set(revealTargets.filter((target) => target.matches(".site-header, .language-switcher")), {
                y: -48,
              });
              root.classList.remove(activeClass, movingClass);
              loaderImage.remove();
              document.dispatchEvent(new Event("portfolio:home-revealing"));
              revealTween = gsap.to(revealTargets, {
                autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1,
                ease: "power2.out", onComplete: finish,
              });
            },
          });
        }, Math.max(0, gifCycleMs - (performance.now() - gifReadyAt)));
      } catch {
        finish();
      }
    };

    start();
  }, { once: true });
}());
