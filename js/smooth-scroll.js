// Suaviza a roda do mouse nas páginas estáticas, respeitando rolagem própria e movimento reduzido.
(function initializeSmoothScroll() {
  const motionAllowed = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
  const root = document.documentElement;
  let frame = 0;
  let targetY = window.scrollY;
  let previousScrollBehavior = "";

  const stop = () => {
    if (!frame) return;
    window.cancelAnimationFrame(frame);
    frame = 0;
    root.style.scrollBehavior = previousScrollBehavior;
    targetY = window.scrollY;
  };

  const animate = () => {
    const distance = targetY - window.scrollY;
    if (Math.abs(distance) < 0.5) {
      window.scrollTo(0, targetY);
      stop();
      return;
    }

    window.scrollTo(0, window.scrollY + distance * 0.16);
    frame = window.requestAnimationFrame(animate);
  };

  const hasOwnVerticalScroll = (target, direction) => {
    for (let element = target; element && element !== root; element = element.parentElement) {
      const overflow = window.getComputedStyle(element).overflowY;
      if (!/^(auto|scroll)$/.test(overflow) || element.scrollHeight <= element.clientHeight + 1) continue;

      const canScrollDown = element.scrollTop + element.clientHeight < element.scrollHeight - 1;
      const canScrollUp = element.scrollTop > 1;
      if (direction > 0 ? canScrollDown : canScrollUp) return true;
    }
    return false;
  };

  window.addEventListener("wheel", (event) => {
    if (root.classList.contains("home-intro-locked")) {
      event.preventDefault();
      return;
    }
    const ownScroll = event.target instanceof Element
      && hasOwnVerticalScroll(event.target, event.deltaY);
    if (!motionAllowed.matches || event.defaultPrevented || event.ctrlKey || event.metaKey
      || Math.abs(event.deltaX) >= Math.abs(event.deltaY) || !event.deltaY || ownScroll) {
      stop();
      return;
    }
    // Deltas pequenos em pixels normalmente vêm do touchpad, que já tem rolagem suave nativa.
    if (event.deltaMode === WheelEvent.DOM_DELTA_PIXEL && Math.abs(event.deltaY) < 50) {
      stop();
      return;
    }

    const distance = event.deltaY * (
      event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? window.innerHeight : 1
    );
    const maxY = Math.max(0, root.scrollHeight - window.innerHeight);
    const nextY = Math.max(0, Math.min(maxY, (frame ? targetY : window.scrollY) + distance));
    if (nextY === window.scrollY && !frame) return;

    event.preventDefault();
    targetY = nextY;
    if (!frame) {
      previousScrollBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      frame = window.requestAnimationFrame(animate);
    }
  }, { passive: false });

  document.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest('a[href*="#"]')) stop();
  });
  window.addEventListener("keydown", stop);
  window.addEventListener("touchstart", stop, { passive: true });
  window.addEventListener("hashchange", stop);
  motionAllowed.addEventListener("change", stop);
}());
