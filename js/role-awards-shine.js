// Reflexo dos prêmios do projeto Role durante a passagem pela viewport.
// Desloca o reflexo dos cards de premiação enquanto a seção cruza a janela.
(() => {
  const awards = document.querySelector('.role-opening__awards');
  if (!awards) return;

  const cards = Array.from(awards.children);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;

  const update = () => {
    frame = 0;
    if (reducedMotion.matches) return;

    const bounds = awards.getBoundingClientRect();
    const travel = window.innerHeight + bounds.height;
    const progress = Math.min(1, Math.max(0, (window.innerHeight - bounds.top) / travel));
    const position = `${(-20 + progress * 140).toFixed(1)}%`;
    const borderPosition = `${(-10 + progress * 120).toFixed(1)}%`;

    cards.forEach((card) => {
      card.style.setProperty('--award-sheen-x', position);
      card.style.setProperty('--award-border-x', borderPosition);
    });
  };

  const scheduleUpdate = () => {
    if (!frame && !reducedMotion.matches) frame = requestAnimationFrame(update);
  };

  const handleMotionPreference = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    if (reducedMotion.matches) {
      cards.forEach((card) => {
        card.style.removeProperty('--award-sheen-x');
        card.style.removeProperty('--award-border-x');
      });
    } else {
      scheduleUpdate();
    }
  };

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  reducedMotion.addEventListener('change', handleMotionPreference);
  scheduleUpdate();
})();
