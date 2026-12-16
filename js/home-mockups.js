// Sincroniza as prévias de projetos da home com a área visível dos cards.
(function initializeHomeMockups() {
  const frame = document.querySelector("[data-home-mockups]");
  const image = frame?.querySelector("img");
  if (!image) return;

  const imagesRoot = new URL("../", image.src);
  const isEnglish = document.documentElement.lang.startsWith("en");
  const mockups = [
    { file: "spaces-device.png", width: 750, height: 686, name: "Spaces", device: "laptop" },
    { file: "meira-moraes-device.png", width: 460, height: 785, name: "Meira Morais", device: "phone" },
    { file: "websellers-device.png", width: 757, height: 647, name: "Websellers", device: "desktop" },
    { file: "time-device.png", width: 1143, height: 1145, name: "Time", device: "laptop" },
    { file: "born-device.png", width: 1110, height: 1005, name: "Born", device: "laptop" },
    { file: "center-air-device.png", width: 930, height: 722, name: "Center Air", device: "desktop" },
    {
      directory: "design-system", file: "documentation-annotated-image.png", width: 1200, height: 1115,
      alt: {
        pt: "Mockup da documentação do Design System exibida em um notebook",
        en: "Design System documentation mockup displayed on a laptop",
      },
    },
    {
      directory: "inovacoes-disruptivas", file: "role-solution-image.png", width: 660, height: 466,
      alt: {
        pt: "Mockup do jogo de missões exibido em um celular",
        en: "Mission game mockup displayed on a phone",
      },
    },
  ];
  const deviceNames = isEnglish
    ? { laptop: "laptop", phone: "phone", desktop: "desktop monitor" }
    : { laptop: "notebook", phone: "celular", desktop: "monitor" };
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let current = 0;
  let timer;
  let transitionTimer;
  let generation = 0;

  function schedule() {
    clearTimeout(timer);
    if (!reducedMotion.matches && !document.hidden) timer = setTimeout(advance, 3000);
  }

  async function advance() {
    if (document.hidden || reducedMotion.matches) {
      return;
    }

    const nextIndex = (current + 1) % mockups.length;
    const next = mockups[nextIndex];
    const pending = ++generation;
    const preloaded = new Image();
    preloaded.src = new URL(`${next.directory || "web-design"}/${next.file}`, imagesRoot).href;
    try {
      await preloaded.decode();
    } catch {
      schedule();
      return;
    }
    if (pending !== generation || reducedMotion.matches) return;

    frame.classList.add("is-leaving");
    transitionTimer = setTimeout(() => {
      frame.classList.remove("is-leaving");
      frame.classList.add("is-entering");
      image.src = preloaded.src;
      image.width = next.width;
      image.height = next.height;
      image.alt = next.alt?.[isEnglish ? "en" : "pt"] || (isEnglish
        ? `${next.name} website mockup displayed on a ${deviceNames[next.device]}`
        : `Mockup do site ${next.name} exibido em um ${deviceNames[next.device]}`);
      current = nextIndex;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        frame.classList.remove("is-entering");
        schedule();
      }));
    }, 480);
  }

  function handleMotionChange() {
    generation++;
    clearTimeout(timer);
    clearTimeout(transitionTimer);
    frame.classList.remove("is-leaving", "is-entering");
    if (!reducedMotion.matches) schedule();
  }

  reducedMotion.addEventListener("change", handleMotionChange);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearTimeout(timer);
    } else {
      schedule();
    }
  });
  if (document.documentElement.classList.contains("home-loader-active")) {
    document.addEventListener("portfolio:home-revealed", schedule, { once: true });
  } else {
    schedule();
  }
})();
