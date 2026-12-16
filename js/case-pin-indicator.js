// Indicador lateral dos quatro cases; os destinos são declarados em cada HTML.
(function initializeCasePinIndicator() {
  const indicator = document.querySelector(".case-pin-indicator");
  const main = document.querySelector("main");
  if (!indicator || !main) return;

  const items = [...indicator.querySelectorAll('a[href^="#"]')]
    .map((link) => {
      const heading = document.getElementById(link.hash.slice(1));
      return heading ? { link, heading } : null;
    })
    .filter(Boolean);
  if (!items.length) return;

  let updateQueued = false;
  const update = () => {
    const marker = window.innerHeight * 0.25;
    let activeIndex = 0;

    items.forEach(({ heading }, index) => {
      if (heading.getBoundingClientRect().top <= marker) activeIndex = index;
    });

    const afterCase = main.getBoundingClientRect().bottom <= marker;
    indicator.classList.toggle("is-hidden", afterCase);

    items.forEach(({ link }, index) => {
      if (!afterCase && index === activeIndex) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
    updateQueued = false;
  };

  const requestUpdate = () => {
    if (updateQueued) return;
    updateQueued = true;
    window.requestAnimationFrame(update);
  };

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  window.addEventListener("hashchange", requestUpdate);
  window.addEventListener("load", requestUpdate);
  requestUpdate();
}());
