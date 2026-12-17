// Radar e revelação dos arquétipos na página de Web Design.
(function initializeWebDesignPersonality() {
  const sections = [...document.querySelectorAll('.web-design-personality[data-project]')];
  if (!sections.length) return;

  const motion = window.portfolioMotion;
  const gsap = motion?.gsap;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const mobileCard = window.matchMedia('(max-width: 40rem)');
  const isEnglish = document.documentElement.lang.toLowerCase().startsWith('en');
  const aspectDescriptions = isEnglish ? [
    'How clearly the project explains concepts, steps, and decisions.',
    'How personal and close the communication feels.',
    'How direct and confident the message and calls to action are.',
    'How original the project’s ideas, language, or execution are.',
    'How far the brand challenges expectations through its proposition, positioning, tone, or experience.',
    'How much humor and playfulness appear in the communication.',
  ] : [
    'Clareza com que o projeto explica conceitos, etapas e decisões.',
    'Proximidade e tom pessoal presentes na comunicação.',
    'Objetividade e confiança da mensagem e das chamadas para ação.',
    'Originalidade das ideias, da linguagem ou da execução do projeto.',
    'Quanto a marca desafia expectativas por meio da proposta, do posicionamento, do tom ou da experiência.',
    'Presença de humor e leveza na comunicação.',
  ];
  const svgNS = 'http://www.w3.org/2000/svg';
  const backUrl = (isEnglish ? '../../' : '../') + 'assets/images/web-design/arquetipos/costas.jpg';
  const compositionDimensions = {
    'spaces-title': { glass: [850, 850], character: [1024, 1462] },
    'meira-title': { glass: [856, 875], character: [1003, 1177] },
    'websellers-title': { glass: [847, 857], character: [1016, 1337] },
    'time-title': { glass: [850, 850], character: [1024, 1244] },
    'born-title': { glass: [855, 856], character: [909, 1460] },
    'center-air-title': { glass: [778, 768], character: [839, 1198] },
  };
  const tooltip = document.createElement('div');
  tooltip.id = 'web-design-radar-tooltip';
  tooltip.className = 'web-design-radar-tooltip';
  tooltip.setAttribute('role', 'tooltip');
  document.body.append(tooltip);
  let tooltipTarget = null;
  let tooltipAnchor = null;
  let tooltipSuppressed = null;
  let tooltipPinned = false;

  function closeTooltip(suppress = false) {
    if (suppress) tooltipSuppressed = tooltipTarget;
    tooltipTarget?.removeAttribute('aria-describedby');
    tooltipTarget = null;
    tooltipAnchor = null;
    tooltipPinned = false;
    tooltip.classList.remove('is-open');
  }

  function placeTooltip(target) {
    const rect = (tooltipAnchor || target).getBoundingClientRect();
    const width = tooltip.offsetWidth;
    const height = tooltip.offsetHeight;
    const left = Math.max(8, Math.min(rect.left + rect.width / 2 - width / 2, innerWidth - width - 20));
    const above = rect.top - height - 10;
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${above >= 8 ? above : Math.min(innerHeight - height - 8, rect.bottom + 10)}px`;
  }

  function openTooltip(target, items, pinned = false, anchor = target) {
    if (tooltipSuppressed === target) return;
    if (tooltipTarget && tooltipTarget !== target) tooltipTarget.removeAttribute('aria-describedby');
    tooltipTarget = target;
    tooltipAnchor = anchor;
    tooltipPinned = pinned;
    tooltip.replaceChildren(...items.map(({ label, score, description }) => {
      const item = document.createElement('div');
      item.className = 'web-design-radar-tooltip__item';
      const name = document.createElement('strong');
      name.className = 'web-design-radar-tooltip__name';
      name.textContent = label;
      const copy = document.createElement('span');
      copy.textContent = description;
      const level = document.createElement('span');
      level.className = 'web-design-radar-tooltip__score';
      level.textContent = `${score}/5`;
      level.setAttribute('aria-label', isEnglish ? `Level ${score} of 5` : `Nível ${score} de 5`);
      item.append(name, copy, level);
      return item;
    }));
    tooltip.classList.add('is-open');
    target.setAttribute('aria-describedby', tooltip.id);
    placeTooltip(target);
  }

  tooltip.addEventListener('pointerleave', () => {
    if (!tooltipPinned && tooltipTarget && !tooltipTarget.matches(':hover, :focus-visible')) closeTooltip();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && tooltipTarget) closeTooltip(true);
  });
  document.addEventListener('pointerdown', (event) => {
    if (tooltipPinned && !tooltip.contains(event.target) && event.target !== tooltipTarget) closeTooltip();
  });
  window.addEventListener('scroll', () => { if (tooltipTarget) placeTooltip(tooltipTarget); }, { passive: true });
  window.addEventListener('resize', () => { if (tooltipTarget) placeTooltip(tooltipTarget); });

  const svgElement = (name, attributes = {}) => {
    const element = document.createElementNS(svgNS, name);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    return element;
  };
  const point = (index, radius) => {
    const angle = -Math.PI / 2 + index * Math.PI / 3;
    return [220 + Math.cos(angle) * radius, 180 + Math.sin(angle) * radius];
  };
  const pointsString = (radius) => Array.from({ length: 6 }, (_, index) => point(index, radius).join(',')).join(' ');

  function buildRadar(radar, entries) {
    const chart = radar.querySelector('.web-design-personality__chart');
    const markers = [];
    const rings = [];
    const axes = [];
    const svg = svgElement('svg', { viewBox: '0 0 440 360', 'aria-hidden': 'true', focusable: 'false' });
    for (let ring = 1; ring <= 5; ring += 1) {
      const polygon = svgElement('polygon', { class: 'radar-grid', points: pointsString(112 * ring / 5) });
      rings.push(polygon);
      svg.append(polygon);
    }
    entries.forEach((entry, index) => {
      const [x, y] = point(index, 112);
      const axis = svgElement('line', { class: 'radar-axis', x1: 220, y1: 180, x2: x, y2: y });
      axes.push(axis);
      svg.append(axis);
    });
    const areaPoints = entries.map((entry, index) => point(index, 112 * entry.score / 5).join(',')).join(' ');
    const area = svgElement('polygon', {
      class: 'radar-area',
      points: areaPoints,
    });
    const outline = svgElement('polygon', { class: 'radar-area-outline', points: areaPoints });
    svg.append(area, outline);
    entries.forEach((entry, index) => {
      const [x, y] = point(index, 112 * entry.score / 5);
      const marker = svgElement('circle', { class: 'radar-point', cx: x, cy: y, r: 6, 'data-axis': index });
      svg.append(marker);
      const label = document.createElement('button');
      label.type = 'button';
      label.className = 'web-design-personality__axis-label';
      label.textContent = entry.label;
      label.setAttribute('aria-label', `${entry.label}, ${entry.score}/5`);
      const [lx, ly] = point(index, 152);
      label.style.left = `${lx / 440 * 100}%`;
      label.style.top = `${ly / 360 * 100}%`;
      chart.append(label);
      markers.push({ marker, label, x, y, entry: { ...entry, description: aspectDescriptions[index] } });
      const item = [{ ...entry, description: aspectDescriptions[index] }];
      label.addEventListener('pointerenter', () => openTooltip(label, item));
      label.addEventListener('pointerleave', (event) => {
        tooltipSuppressed = null;
        if (!tooltip.contains(event.relatedTarget) && !tooltipPinned && !label.matches(':focus-visible')) closeTooltip();
      });
      label.addEventListener('focus', () => openTooltip(label, item));
      label.addEventListener('blur', () => { if (!tooltipPinned && !label.matches(':hover')) closeTooltip(); });
      label.addEventListener('click', (event) => {
        if (event.pointerType === 'touch' || matchMedia('(pointer: coarse)').matches) {
          if (tooltipTarget === label && tooltipPinned) closeTooltip();
          else openTooltip(label, item, true);
        }
      });
      marker.addEventListener('pointerenter', () => {
        const grouped = markers.filter((candidate) => Math.abs(candidate.x - x) < .01 && Math.abs(candidate.y - y) < .01);
        openTooltip(label, grouped.map(({ entry: groupedEntry }) => groupedEntry), false, marker);
      });
      marker.addEventListener('pointerleave', (event) => {
        tooltipSuppressed = null;
        if (!tooltip.contains(event.relatedTarget) && !tooltipPinned && !label.matches(':hover, :focus-visible')) closeTooltip();
      });
    });
    chart.prepend(svg);
    radar.classList.add('is-enhanced');
    if (reduceMotion.matches || !gsap || !motion?.ScrollTrigger) return;

    const axisState = { radius: 0 };
    const updateAxes = () => axes.forEach((axis, index) => {
      const [x, y] = point(index, axisState.radius);
      axis.setAttribute('x2', x);
      axis.setAttribute('y2', y);
    });
    const outlineLength = outline.getTotalLength();
    const ringStates = rings.map(() => ({ radius: 0 }));
    rings.forEach((ring) => ring.setAttribute('points', pointsString(0)));
    updateAxes();
    gsap.set(markers.map(({ marker, label }) => [marker, label]).flat(), { autoAlpha: 0 });
    gsap.set(area, { autoAlpha: 0 });
    outline.setAttribute('stroke-dasharray', outlineLength);
    outline.setAttribute('stroke-dashoffset', outlineLength);

    const timeline = gsap.timeline({ paused: true });
    rings.forEach((ring, index) => {
      timeline.to(ringStates[index], {
        radius: 112 * (index + 1) / rings.length,
        duration: .32,
        ease: 'power2.out',
        onUpdate: () => ring.setAttribute('points', pointsString(ringStates[index].radius)),
      });
      timeline.to(axisState, {
        radius: 112 * (index + 1) / rings.length,
        duration: .32,
        ease: 'power2.out',
        onUpdate: updateAxes,
      }, '<');
    });
    markers.forEach(({ marker, x, y }, index) => {
      timeline.fromTo(marker, { attr: { cx: 220, cy: 180 }, autoAlpha: 0 }, {
        attr: { cx: x, cy: y }, autoAlpha: 1, duration: .45, ease: 'power2.out',
      }, index ? '<+0.06' : undefined);
    });
    timeline.to(markers.map(({ label }) => label), { autoAlpha: 1, duration: .28, stagger: .04 });
    timeline.to(outline, { attr: { 'stroke-dashoffset': 0 }, duration: .7, ease: 'power1.inOut' });
    timeline.to(area, { autoAlpha: 1, duration: .45, ease: 'power2.out' });
    let viewportReached = false;
    const playWhenReady = () => {
      if (viewportReached && radar.dataset.motionReady === 'true') timeline.play();
    };
    radar.addEventListener('portfolio:radar-ready', playWhenReady);
    motion.ScrollTrigger.create({
      trigger: chart,
      start: 'top 65%',
      once: true,
      onEnter: () => { viewportReached = true; playWhenReady(); },
    });
    reduceMotion.addEventListener('change', () => { if (reduceMotion.matches) timeline.progress(1); });
  }

  function linkProjectAspects(section, entries) {
    const blocks = [...section.querySelectorAll('.web-design-personality__copy-block')];
    const heading = isEnglish ? 'PROJECT ASPECTS' : 'ASPECTOS DO PROJETO';
    const paragraph = blocks.find((block) => block.querySelector('h5')?.textContent.trim() === heading)?.querySelector('p');
    if (!paragraph) return;
    const pattern = isEnglish
      ? /\b(educational clarity|relaxed tone|assertiveness|creativity|intimacy|boldness)\b/gi
      : /\b(tom didático|didatismo|intimismo|assertividade|criatividade|ousadia|descontração)\b/gi;
    const aspectIndex = (term) => {
      const value = term.toLowerCase();
      if (/didát|didat|educational/.test(value)) return 0;
      if (/intim/.test(value)) return 1;
      if (/assert/.test(value)) return 2;
      if (/criativ|creativ/.test(value)) return 3;
      if (/ousad|bold/.test(value)) return 4;
      return 5;
    };
    const walker = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    textNodes.forEach((node) => {
      const source = node.textContent;
      const matches = [...source.matchAll(pattern)];
      if (!matches.length) return;
      const fragment = document.createDocumentFragment();
      let offset = 0;
      matches.forEach((match) => {
        fragment.append(document.createTextNode(source.slice(offset, match.index)));
        const index = aspectIndex(match[0]);
        const entry = { ...entries[index], description: aspectDescriptions[index] };
        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'web-design-personality__aspect-term';
        trigger.textContent = match[0];
        trigger.setAttribute('aria-label', `${match[0]}, ${entry.score}/5`);
        trigger.addEventListener('pointerenter', () => openTooltip(trigger, [entry]));
        trigger.addEventListener('pointerleave', (event) => {
          tooltipSuppressed = null;
          if (!tooltip.contains(event.relatedTarget) && !tooltipPinned && !trigger.matches(':focus-visible')) closeTooltip();
        });
        trigger.addEventListener('focus', () => openTooltip(trigger, [entry]));
        trigger.addEventListener('blur', () => { if (!tooltipPinned && !trigger.matches(':hover')) closeTooltip(); });
        trigger.addEventListener('click', (event) => {
          if (event.pointerType === 'touch' || matchMedia('(pointer: coarse)').matches) {
            if (tooltipTarget === trigger && tooltipPinned) closeTooltip();
            else openTooltip(trigger, [entry], true);
          }
        });
        fragment.append(trigger);
        offset = match.index + match[0].length;
      });
      fragment.append(document.createTextNode(source.slice(offset)));
      node.replaceWith(fragment);
    });
  }

  function buildCards(section) {
    const stage = section.querySelector('.web-design-personality__stage');
    const result = section.querySelector('.web-design-personality__result');
    const name = result.querySelector('h4').textContent;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'web-design-personality__reveal';
    button.setAttribute('aria-label', isEnglish ? 'Reveal archetype' : 'Revelar arquétipo');
    button.setAttribute('aria-controls', result.id);
    button.setAttribute('aria-expanded', 'false');
    const ornamentUrl = section.dataset.ornament;
    const cards = Array.from({ length: 6 }, (_, index) => {
      const card = document.createElement('span');
      card.className = `web-design-personality__card${ornamentUrl ? ' is-layered' : ''}`;
      card.dataset.card = index;
      card.innerHTML = `<span class="web-design-personality__depth-shadow"></span><span class="web-design-personality__float"><span class="web-design-personality__lift"><span class="web-design-personality__tilt"><span class="web-design-personality__flip"><span class="web-design-personality__face web-design-personality__face--back"><img src="${backUrl}" width="1024" height="2000" alt="" loading="lazy"></span><span class="web-design-personality__face web-design-personality__face--front"><img class="web-design-personality__art" width="1024" height="2000" alt="" hidden><span class="web-design-personality__image-fallback">${name}</span><span class="web-design-personality__shine"></span></span><span class="web-design-personality__halo"></span></span></span></span></span>`;
      card.querySelector('.web-design-personality__halo').insertAdjacentHTML('beforebegin', '<span class="web-design-personality__depth-face web-design-personality__depth-face--back" aria-hidden="true"></span><span class="web-design-personality__depth-face web-design-personality__depth-face--left" aria-hidden="true"></span><span class="web-design-personality__depth-face web-design-personality__depth-face--right" aria-hidden="true"></span><span class="web-design-personality__depth-face web-design-personality__depth-face--top" aria-hidden="true"></span><span class="web-design-personality__depth-face web-design-personality__depth-face--bottom" aria-hidden="true"></span>');
      const front = card.querySelector('.web-design-personality__face--front');
      if (ornamentUrl) {
        const artwork = document.createElement('span');
        artwork.className = 'web-design-personality__artwork';
        artwork.append(front.querySelector('.web-design-personality__art'), front.querySelector('.web-design-personality__image-fallback'), front.querySelector('.web-design-personality__shine'));
        front.append(artwork);
        const ornament = document.createElement('span');
        ornament.className = 'web-design-personality__ornament';
        ornament.setAttribute('aria-hidden', 'true');
        ornament.innerHTML = `<img class="web-design-personality__ornament-image" src="${ornamentUrl}" width="1024" height="2000" alt="" loading="lazy"><img class="web-design-personality__ornament-shine" src="${ornamentUrl}" width="1024" height="2000" alt="" loading="lazy"><span class="web-design-personality__ornament-number"></span><span class="web-design-personality__ornament-label"></span>`;
        ornament.querySelector('.web-design-personality__ornament-number').textContent = section.dataset.cardNumber;
        ornament.querySelector('.web-design-personality__ornament-label').textContent = section.dataset.cardLabel;
        const ornamentShadow = document.createElement('img');
        ornamentShadow.className = 'web-design-personality__ornament-shadow';
        ornamentShadow.src = ornamentUrl;
        ornamentShadow.alt = '';
        ornamentShadow.width = 1024;
        ornamentShadow.height = 2000;
        ornamentShadow.loading = 'lazy';
        ornamentShadow.setAttribute('aria-hidden', 'true');
        front.append(ornamentShadow, ornament);
      }
      button.append(card);
      return card;
    });
    stage.append(button);
    section.classList.add('is-enhanced');
    return { button, cards };
  }

  function fanPositions(stage) {
    const factor = stage.clientWidth < 640 ? Math.min(1, stage.clientWidth / 360) : Math.min(1, stage.clientWidth / 900);
    const mobile = stage.clientWidth < 640;
    const x = mobile ? [-112, -68, -22, 26, 70, 112] : [-260, -162, -61, 43, 151, 254];
    const y = mobile ? [20, -6, -14, 5, -9, 22] : [30, -8, 4, -14, 10, 26];
    const rotation = [-16, -10, -3, 5, 12, 19];
    return x.map((offset, index) => ({ x: offset * factor, y: y[index], rotation: rotation[index] }));
  }

  sections.forEach((section) => {
    const radar = section.closest('.web-design-project')?.querySelector('.web-design-personality__radar');
    if (!radar) return;
    const entries = [...radar.querySelectorAll('.web-design-personality__data li')].map((item) => ({
      label: item.textContent.split(':')[0].trim(), score: Number(item.dataset.score),
    }));
    if (entries.length !== 6 || entries.some(({ score }) => !Number.isInteger(score) || score < 0 || score > 5)) return;
    buildRadar(radar, entries);
    linkProjectAspects(section, entries);
    const { button, cards } = buildCards(section);
    const result = section.querySelector('.web-design-personality__result');
    const archetypeName = result.querySelector('h4').textContent;
    const target = section.querySelector('.web-design-personality__card-destination');
    const art = cards.map((card) => card.querySelector('.web-design-personality__art'));
    const flips = cards.map((card) => card.querySelector('.web-design-personality__flip'));
    let positions = fanPositions(button);
    let entrance = null;
    let reveal = null;
    let entered = false;
    let state = 'ready';
    let activeIndex = 2;
    let preparedImage = null;
    let tiltFrame = 0;
    const sensorCard = section.dataset.project === 'spaces-title';
    const singleCard = () => sensorCard && mobileCard.matches;
    let sensorOrigin = null;
    let sensorActive = false;

    function applyTilt(x, y) {
      if (reduceMotion.matches || state === 'gathering') return;
      const selected = cards[activeIndex];
      if (state !== 'revealed' && !singleCard()) return;
      selected.querySelector('.web-design-personality__tilt').style.transform = `perspective(850px) translate3d(${x * 8}px, ${y * 7}px, 0) rotateX(${-y * 18}deg) rotateY(${x * 22}deg)`;
      selected.querySelector('.web-design-personality__shine').style.setProperty('--shine-offset', `${x * 24}%`);
      selected.querySelector('.web-design-personality__face--back').style.setProperty('--back-shine-offset', `${x * 30}%`);
      selected.querySelector('.web-design-personality__ornament-shine')?.style.setProperty('--ornament-light-position', `${50 - x * 40}%`);
      if (selected.classList.contains('is-layered')) {
        const borderTravel = selected.offsetWidth * .025;
        const shadowTravel = selected.offsetWidth * .02;
        selected.style.setProperty('--ornament-parallax-x', `${x * borderTravel}px`);
        selected.style.setProperty('--ornament-parallax-y', `${y * borderTravel}px`);
        selected.style.setProperty('--ornament-shadow-x', `${5 - x * shadowTravel}px`);
        selected.style.setProperty('--ornament-shadow-y', `${8 - y * shadowTravel}px`);
        if (selected.classList.contains('is-composed')) {
          selected.style.setProperty('--glass-parallax-x', `${-x * selected.offsetWidth * .012}px`);
          selected.style.setProperty('--glass-parallax-y', `${-y * selected.offsetWidth * .012}px`);
          selected.style.setProperty('--glass-shadow-x', `${5 - x * selected.offsetWidth * .035}px`);
          selected.style.setProperty('--glass-shadow-y', `${7 - y * selected.offsetWidth * .035}px`);
          const characterTravel = ['time-title', 'center-air-title'].includes(section.dataset.project) ? .005 : .018;
          selected.style.setProperty('--character-parallax-x', `${x * selected.offsetWidth * characterTravel}px`);
          selected.style.setProperty('--character-parallax-y', `${y * selected.offsetWidth * characterTravel}px`);
          selected.style.setProperty('--character-shadow-x', `${6 - x * selected.offsetWidth * .045}px`);
          selected.style.setProperty('--character-shadow-y', `${10 - y * selected.offsetWidth * .045}px`);
        }
      }
      const shadow = selected.querySelector('.web-design-personality__depth-shadow');
      shadow.style.setProperty('--shadow-x', `${-x * 18}px`);
      shadow.style.setProperty('--shadow-y', `${18 - y * 14}px`);
    }

    function resetTilt() {
      cancelAnimationFrame(tiltFrame);
      const selected = cards[activeIndex];
      selected.querySelector('.web-design-personality__tilt').style.transform = '';
      selected.querySelector('.web-design-personality__shine').style.removeProperty('--shine-offset');
      selected.querySelector('.web-design-personality__face--back').style.removeProperty('--back-shine-offset');
      selected.querySelector('.web-design-personality__ornament-shine')?.style.removeProperty('--ornament-light-position');
      selected.style.removeProperty('--ornament-parallax-x');
      selected.style.removeProperty('--ornament-parallax-y');
      selected.style.removeProperty('--ornament-shadow-x');
      selected.style.removeProperty('--ornament-shadow-y');
      selected.style.removeProperty('--glass-parallax-x');
      selected.style.removeProperty('--glass-parallax-y');
      selected.style.removeProperty('--glass-shadow-x');
      selected.style.removeProperty('--glass-shadow-y');
      selected.style.removeProperty('--character-parallax-x');
      selected.style.removeProperty('--character-parallax-y');
      selected.style.removeProperty('--character-shadow-x');
      selected.style.removeProperty('--character-shadow-y');
      const shadow = selected.querySelector('.web-design-personality__depth-shadow');
      shadow.style.removeProperty('--shadow-x');
      shadow.style.removeProperty('--shadow-y');
    }

    function placeFan() {
      positions = fanPositions(button);
      cards.forEach((card, index) => {
        const isSingleCard = singleCard();
        const position = isSingleCard ? { x: 0, y: 0, rotation: 0 } : positions[index];
        card.style.zIndex = String(index + 1);
        card.style.visibility = isSingleCard && index !== 2 ? 'hidden' : 'visible';
        if (gsap) gsap.set(card, {
          xPercent: -50,
          yPercent: -50,
          ...position,
          visibility: (isSingleCard && index !== 2) || (!entered && !reduceMotion.matches) ? 'hidden' : 'visible',
        });
        else card.style.transform = `translate(-50%, -50%) translate(${position.x}px, ${position.y}px) rotate(${position.rotation}deg)`;
      });
    }

    function belowViewportY(card) {
      const stage = button.getBoundingClientRect();
      return innerHeight + card.offsetHeight / 2 + 32 - stage.top - stage.height / 2;
    }
    placeFan();

    const visibility = new IntersectionObserver((records) => {
      section.classList.toggle('is-visible', records.some((record) => record.isIntersecting));
      sensorActive = records.some((record) => record.isIntersecting);
      if (!sensorActive && singleCard()) resetTilt();
    });
    visibility.observe(section.querySelector('.web-design-personality__stage'));

    function prepareArt() {
      if (preparedImage) return;
      preparedImage = new Image();
      preparedImage.src = section.dataset.image;
      if (section.dataset.ornament) {
        const ornamentImage = new Image();
        ornamentImage.src = section.dataset.ornament;
      }
      if (section.dataset.stainedGlass && section.dataset.character) {
        [section.dataset.stainedGlass, section.dataset.character].forEach((src) => {
          const layerImage = new Image();
          layerImage.src = src;
        });
      }
    }

    const proximity = new IntersectionObserver((records, observer) => {
      if (records.some((record) => record.isIntersecting)) {
        prepareArt();
        observer.disconnect();
      }
    }, { rootMargin: '600px 0px' });
    proximity.observe(section.querySelector('.web-design-personality__archetype'));

    function enter() {
      if (entered) return;
      entered = true;
      if (reduceMotion.matches || !gsap) {
        placeFan();
        cards.forEach((card) => card.classList.add('has-landed'));
        section.classList.add('has-entered');
        return;
      }
      // Cada carta só aparece no seu turno, abaixo da janela naquele instante.
      // Assim a rolagem durante a sequência não antecipa as cartas seguintes.
      entrance = gsap.timeline({ onComplete: () => section.classList.add('has-entered') });
      cards.forEach((card, index) => {
        if (singleCard() && index !== 2) return;
        const start = index * .17;
        entrance.set(card, { y: () => belowViewportY(card), visibility: 'visible' }, start);
        entrance.to(card, {
          y: singleCard() ? 0 : positions[index].y,
          duration: .36,
          ease: 'back.out(1.2)',
          onComplete: () => card.classList.add('has-landed'),
        }, start);
      });
    }
    const stage = section.querySelector('.web-design-personality__stage');
    if (motion?.ScrollTrigger) {
      motion.ScrollTrigger.create({ trigger: stage, start: 'top 55%', once: true, onEnter: enter });
    } else {
      const observer = new IntersectionObserver((records) => {
        if (records.some((record) => record.isIntersecting)) { enter(); observer.disconnect(); }
      }, { rootMargin: '0px 0px -45% 0px' });
      observer.observe(stage);
    }
    if (stage.getBoundingClientRect().top <= innerHeight * .55) enter();

    function destinationOffset() {
      const base = button.getBoundingClientRect();
      const dest = target.getBoundingClientRect();
      return {
        x: dest.left + dest.width / 2 - (base.left + base.width / 2),
        y: dest.top + dest.height / 2 - (base.top + base.height / 2),
        width: dest.width,
      };
    }

    function finish() {
      const firstReveal = state !== 'revealed';
      state = 'revealed';
      cards.forEach((card, index) => { card.style.visibility = index === activeIndex ? 'visible' : 'hidden'; });
      section.classList.add('is-revealed');
      button.setAttribute('aria-expanded', 'true');
      button.tabIndex = -1;
      button.style.pointerEvents = 'none';
      cards[activeIndex].style.pointerEvents = 'auto';
      cards[activeIndex].classList.add('is-face-up');
      cards[activeIndex].classList.remove('is-flipping');
      if (gsap) gsap.set(flips[activeIndex], { rotationY: 0, rotationX: 0, x: 0, z: 0 });
      else flips[activeIndex].style.transform = 'none';
      if (firstReveal) result.querySelector('h4').focus({ preventScroll: true });
    }

    function settleFinal() {
      reveal?.kill();
      cards.forEach((card, index) => { card.style.visibility = index === activeIndex ? 'visible' : 'hidden'; });
      const selected = cards[activeIndex];
      selected.querySelector('.web-design-personality__lift').style.transform = 'none';
      if (gsap) {
        gsap.set(selected, { xPercent: -50, yPercent: -50, rotation: 0, scale: 1, ...destinationOffset() });
      } else {
        const dest = destinationOffset();
        selected.style.width = `${dest.width}px`;
        selected.style.transform = `translate(-50%, -50%) translate(${dest.x}px, ${dest.y}px)`;
      }
      finish();
    }

    function showArt(index) {
      const image = art[index];
      const hasComposition = Boolean(section.dataset.stainedGlass && section.dataset.character);
      image.alt = hasComposition ? '' : (isEnglish ? `Illustration of the ${archetypeName} archetype` : `Ilustração do arquétipo ${archetypeName}`);
      image.addEventListener('load', () => { image.hidden = false; }, { once: true });
      image.addEventListener('error', () => { image.hidden = true; }, { once: true });
      image.src = section.dataset.image;
      if (image.complete && image.naturalWidth) image.hidden = false;
      if (hasComposition) {
        const card = cards[index];
        const composition = document.createElement('span');
        composition.className = 'web-design-personality__composition';
        const dimensions = compositionDimensions[section.dataset.project];
        const characterAlt = isEnglish ? `Illustration of the ${archetypeName} archetype` : `Ilustração do arquétipo ${archetypeName}`;
        const layers = [
          ['glass-shadow', section.dataset.stainedGlass, ...dimensions.glass, ''],
          ['glass', section.dataset.stainedGlass, ...dimensions.glass, ''],
          ['character-shadow', section.dataset.character, ...dimensions.character, ''],
          ['character', section.dataset.character, ...dimensions.character, characterAlt],
        ];
        layers.forEach(([layer, src, width, height, alt]) => {
          const layerImage = document.createElement('img');
          layerImage.className = `web-design-personality__${layer}`;
          layerImage.src = src;
          layerImage.width = width;
          layerImage.height = height;
          layerImage.alt = alt;
          layerImage.loading = 'lazy';
          if (!alt) layerImage.setAttribute('aria-hidden', 'true');
          composition.append(layerImage);
        });
        card.querySelector('.web-design-personality__artwork').append(composition);
        card.classList.add('is-composed');
      }
    }

    function activate(index) {
      if (state !== 'ready') return;
      if (singleCard()) index = 2;
      state = 'gathering';
      activeIndex = index;
      prepareArt();
      showArt(index);
      entrance?.kill();
      section.classList.add('is-gathering');
      resetTilt();
      cards.forEach((card) => card.classList.remove('is-hovered'));
      cards[index].style.zIndex = '10';
      if (reduceMotion.matches || !gsap) { settleFinal(); return; }
      const halo = cards[index].querySelector('.web-design-personality__halo');
      reveal = gsap.timeline();
      if (!singleCard()) reveal.to(cards, { x: 0, y: 0, rotation: 0, duration: .3, ease: 'power2.inOut' });
      reveal.call(() => cards.forEach((card, cardIndex) => { if (cardIndex !== index) card.style.visibility = 'hidden'; }));
      reveal.fromTo(halo, { opacity: 0 }, { opacity: .9, duration: .18, ease: 'power2.out' });
      reveal.to(halo, { opacity: 0, duration: .35, ease: 'power2.in' });
      reveal.call(() => cards[index].classList.add('is-flipping'));
      reveal.to(flips[index], { rotationY: 180, duration: .68, ease: 'power2.inOut' });
      reveal.to(cards[index], { ...destinationOffset(), scale: 1, duration: .68, ease: 'power2.inOut' }, '<');
      reveal.to(flips[index], { rotationX: -5, x: 6, z: 8, duration: .34, ease: 'sine.out' }, '<');
      reveal.to(flips[index], { rotationX: 0, x: 0, z: 0, duration: .34, ease: 'sine.in' });
      reveal.call(finish);
    }

    button.addEventListener('pointermove', (event) => {
      if (state === 'ready') {
        if (singleCard()) return;
        const card = event.target.closest('.web-design-personality__card');
        cards.forEach((item) => item.classList.toggle('is-hovered', item === card && finePointer.matches));
        cards.forEach((item, index) => { item.style.zIndex = item === card ? '9' : String(index + 1); });
        if (card) activeIndex = Number(card.dataset.card);
      } else if (state === 'revealed' && finePointer.matches && !reduceMotion.matches) {
        cancelAnimationFrame(tiltFrame);
        tiltFrame = requestAnimationFrame(() => {
          const selected = cards[activeIndex];
          const destination = target.getBoundingClientRect();
          const x = Math.max(-1, Math.min(1, (event.clientX - destination.left - destination.width / 2) / (selected.offsetWidth / 2)));
          const y = Math.max(-1, Math.min(1, (event.clientY - destination.top - destination.height / 2) / (selected.offsetHeight / 2)));
          applyTilt(x, y);
        });
      }
    });
    if (sensorCard) {
      // Sem requestPermission: navegadores que exigem autorização usam o toque como alternativa.
      window.addEventListener('deviceorientation', (event) => {
        if (!singleCard() || !sensorActive || document.hidden || reduceMotion.matches || state === 'gathering') return;
        if (!Number.isFinite(event.beta) || !Number.isFinite(event.gamma)) return;
        const angle = screen.orientation?.angle ?? window.orientation ?? 0;
        const horizontal = Math.abs(angle) === 90 ? event.beta : event.gamma;
        const vertical = Math.abs(angle) === 90 ? event.gamma : event.beta;
        if (!sensorOrigin) sensorOrigin = { horizontal, vertical };
        const x = Math.max(-1, Math.min(1, (horizontal - sensorOrigin.horizontal) / 18));
        const y = Math.max(-1, Math.min(1, (vertical - sensorOrigin.vertical) / 18));
        cancelAnimationFrame(tiltFrame);
        tiltFrame = requestAnimationFrame(() => applyTilt(x, y));
      }, { passive: true });
      screen.orientation?.addEventListener?.('change', () => { sensorOrigin = null; resetTilt(); });
      button.addEventListener('pointermove', (event) => {
        if (!singleCard() || event.pointerType !== 'touch' || reduceMotion.matches || state === 'gathering') return;
        const bounds = cards[activeIndex].getBoundingClientRect();
        const x = Math.max(-1, Math.min(1, (event.clientX - bounds.left - bounds.width / 2) / (bounds.width / 2)));
        const y = Math.max(-1, Math.min(1, (event.clientY - bounds.top - bounds.height / 2) / (bounds.height / 2)));
        applyTilt(x, y);
      });
      button.addEventListener('pointerup', () => { if (singleCard()) resetTilt(); });
    }
    button.addEventListener('pointerleave', () => {
      cards.forEach((card, index) => { card.classList.remove('is-hovered'); if (state === 'ready') card.style.zIndex = String(index + 1); });
      if (state === 'revealed' && !singleCard()) resetTilt();
    });
    cards.forEach((card, index) => card.addEventListener('pointerleave', () => {
      if (state === 'revealed' && index === activeIndex && !singleCard()) resetTilt();
    }));
    button.addEventListener('click', (event) => {
      const card = event.detail ? event.target.closest('.web-design-personality__card') : null;
      activate(card ? Number(card.dataset.card) : 2);
    });
    window.addEventListener('resize', () => {
      sensorOrigin = null;
      if (sensorCard) resetTilt();
      if (state === 'gathering') settleFinal();
      else if (state === 'revealed') settleFinal();
      else {
        entrance?.kill();
        placeFan();
        if (entered) {
          cards.forEach((card) => card.classList.add('has-landed'));
          section.classList.add('has-entered');
        }
      }
    });
    reduceMotion.addEventListener('change', () => {
      if (reduceMotion.matches && state === 'gathering') settleFinal();
      if (reduceMotion.matches && !entered) enter();
      else if (reduceMotion.matches && entrance && !section.classList.contains('has-entered')) {
        entrance.kill();
        placeFan();
        cards.forEach((card) => card.classList.add('has-landed'));
        section.classList.add('has-entered');
      }
    });
  });
}());
