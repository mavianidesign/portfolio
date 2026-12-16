// Marca o documento antes dos estilos para evitar primeira pintura dos alvos de motion.
(function initializeMotionPreload() {
  document.documentElement.classList.add("js-enabled");
  document.documentElement.classList.add("motion-preload");

  window.addEventListener("load", () => {
    const reveal = () => document.documentElement.classList.remove("motion-preload");
    if (window.portfolioMotion) window.portfolioMotion.whenReady(reveal);
    else reveal();
  }, { once: true });
}());
