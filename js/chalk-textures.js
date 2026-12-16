// Monta a camada decorativa .chalk-page__texture para todas as páginas.
(function () {
  'use strict';

  const page = document.body;
  const texture = document.createElement('div');
  const accents = ['019', '033', '034', '038', '040'];
  const imageRatio = 1686 / 2382;
  const overlapRatio = 0.2;
  let tileCount = 0;

  page.classList.add('chalk-page');
  texture.className = 'chalk-page__texture';
  texture.setAttribute('aria-hidden', 'true');
  page.prepend(texture);

  function updateTexture() {
    const pageWidth = page.clientWidth;
    if (!pageWidth) return;

    const pageHeight = Math.max(page.scrollHeight, document.documentElement.scrollHeight);
    const imageHeight = pageWidth * imageRatio;
    const tileStep = pageWidth * (imageRatio - overlapRatio);
    const needed = Math.max(1, Math.ceil((pageHeight - imageHeight) / tileStep) + 1);
    if (needed === tileCount) return;

    const tiles = document.createDocumentFragment();
    for (let index = 0; index < needed; index += 1) {
      const tile = document.createElement('div');
      const base = document.createElement('div');
      const accent = document.createElement('div');

      tile.className = 'chalk-page__tile';
      base.className = `chalk-page__base chalk-page__base--${index % 2 ? '002' : '001'}`;
      accent.className = `chalk-page__accent chalk-page__accent--${accents[index % accents.length]}`;

      tile.append(base, accent);
      tiles.append(tile);
    }

    texture.replaceChildren(tiles);
    tileCount = needed;
  }

  updateTexture();
  if ('ResizeObserver' in window) {
    new ResizeObserver(updateTexture).observe(page);
  }
  window.addEventListener('resize', updateTexture);
  window.addEventListener('load', updateTexture, { once: true });
})();
