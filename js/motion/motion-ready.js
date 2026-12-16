// Libera o estado de pré-carga depois que motion-core.js estiver pronto.
(function finalizeMotionPreload() {
  const reveal = () => document.documentElement.classList.remove("motion-preload");
  if (window.portfolioMotion) window.portfolioMotion.whenReady(reveal);
  else reveal();
}());
