// Reprodução dos vídeos do produto final conforme a mídia visível no case.
(() => {
  const section = document.querySelector(".financas-final-product");
  if (!section) return;

  const items = [...section.querySelectorAll(".financas-final-product__media")].map((frame) => ({
    frame,
    video: frame.querySelector("video"),
    button: frame.querySelector(".financas-final-product__toggle"),
  })).filter(({ video, button }) => video && button);
  if (!items.length) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isEnglish = document.documentElement.lang.toLowerCase().startsWith("en");
  let sectionVisible = false;
  let activeIndex = -1;
  let pendingPlay = -1;
  let frameRequest = 0;

  const pauseAll = () => items.forEach(({ video }) => video.pause());

  const play = (index) => {
    const video = items[index].video;
    video.muted = true;
    const attempt = video.play();
    if (attempt && typeof attempt.catch === "function") attempt.catch(() => {});
  };

  const centeredIndex = () => {
    const center = window.innerHeight / 2;
    return items.findIndex(({ frame }) => {
      const bounds = frame.getBoundingClientRect();
      return bounds.top <= center && bounds.bottom >= center;
    });
  };

  const checkCenter = () => {
    if (!sectionVisible || document.hidden) return;

    const nextIndex = centeredIndex();
    if (nextIndex !== activeIndex) {
      pauseAll();
      activeIndex = nextIndex;
      if (nextIndex !== -1 && (pendingPlay === nextIndex || !reducedMotion.matches)) {
        play(nextIndex);
      }
      if (pendingPlay === nextIndex) pendingPlay = -1;
    }

    if (pendingPlay === activeIndex && activeIndex !== -1) {
      play(activeIndex);
      pendingPlay = -1;
    }

    frameRequest = window.requestAnimationFrame(checkCenter);
  };

  const setVisible = (visible) => {
    sectionVisible = visible;
    window.cancelAnimationFrame(frameRequest);
    if (visible && !document.hidden) {
      frameRequest = window.requestAnimationFrame(checkCenter);
    } else {
      pauseAll();
      activeIndex = -1;
      pendingPlay = -1;
    }
  };

  items.forEach(({ frame, video, button }, index) => {
    video.controls = false;
    video.muted = true;
    button.hidden = false;

    const updateButton = () => {
      const label = video.paused
        ? (isEnglish ? "Play video" : "Reproduzir vídeo")
        : (isEnglish ? "Pause video" : "Pausar vídeo");
      button.dataset.playing = String(!video.paused);
      button.setAttribute("aria-label", `${label}: ${video.getAttribute("aria-label")}`);
    };
    video.addEventListener("play", updateButton);
    video.addEventListener("pause", updateButton);
    video.addEventListener("volumechange", () => { video.muted = true; });
    updateButton();

    button.addEventListener("click", () => {
      if (index !== activeIndex) {
        pendingPlay = index;
        frame.scrollIntoView({
          behavior: reducedMotion.matches ? "auto" : "smooth",
          block: "center",
        });
        return;
      }
      if (video.paused) {
        play(index);
      } else {
        video.pause();
      }
    });
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(section);
  } else {
    const checkSection = () => {
      const bounds = section.getBoundingClientRect();
      const visible = bounds.top < window.innerHeight && bounds.bottom > 0;
      if (visible !== sectionVisible) setVisible(visible);
    };
    window.addEventListener("scroll", checkSection, { passive: true });
    window.addEventListener("resize", checkSection);
    checkSection();
  }

  document.addEventListener("visibilitychange", () => setVisible(sectionVisible));
  reducedMotion.addEventListener("change", () => {
    pauseAll();
    activeIndex = -1;
  });
})();
