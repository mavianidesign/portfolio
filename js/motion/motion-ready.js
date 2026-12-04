(function finalizeMotionPreload() {
  const reveal = () => document.documentElement.classList.remove("motion-preload");
  if (window.portfolioMotion) window.portfolioMotion.whenReady(reveal);
  else reveal();
}());
