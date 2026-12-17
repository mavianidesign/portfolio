// Entradas das capas e metadados dos cases; usa data-motion e a fundação compartilhada.
window.portfolioMotion?.whenReady(function initializeSharedIntros() {
  const motion = window.portfolioMotion;

  if (!motion) return;

  const caseIntros = Array.from(document.querySelectorAll(
    '[data-motion-section="case-intro"]',
  ));
  const projectMetaGroups = Array.from(document.querySelectorAll(
    '[data-motion-group="project-meta"]',
  ));

  if (!caseIntros.length && !projectMetaGroups.length) return;

  const {
    gsap,
    defaults,
    conditions,
    createMatchMedia,
  } = motion;
  const media = createMatchMedia(document.documentElement);
  const animatedProperties = "opacity,visibility,transform";
  const metaLineProperty = "--motion-line-scale";
  const compact = (targets) => targets.filter(Boolean);
  const getGroupItems = (group) => group
    ? Array.from(group.querySelectorAll("[data-motion-item]"))
      .filter((item) => item.closest("[data-motion-group]") === group)
    : [];
  const getProjectMetaItems = (group) => Array.from(group.children)
    .filter((item) => item.matches("div"));
  const getProjectFollowupTargets = (group) => {
    const details = group.closest(".web-design-project__details");

    return {
      palette: details?.querySelector('[data-motion="project-palette"]'),
      paletteHeading: details?.querySelector('.web-design-project__subheading'),
      radarHeading: details?.querySelector('.web-design-personality__radar h3'),
      mockup: details?.querySelector('[data-motion="project-mockup"]'),
    };
  };
  const getMetaContent = (items) => items.flatMap((item) => Array.from(
    item.querySelectorAll("dt, dd"),
  ));

  const getCaseTargets = (section) => {
    const meta = section.querySelector('[data-motion-group="intro-meta"]');
    const metaItems = getGroupItems(meta);

    return compact([
      section.querySelector('[data-motion="intro-background"]'),
      section.querySelector('[data-motion="intro-title"]'),
      section.querySelector('[data-motion="intro-eyebrow"]'),
      section.querySelector('[data-motion="intro-copy"]'),
      section.querySelector('[data-motion="intro-notice"]'),
      ...metaItems.flatMap((item) => Array.from(item.querySelectorAll("dt, dd"))),
    ]);
  };

  const allTargets = [
    ...caseIntros.flatMap(getCaseTargets),
    ...projectMetaGroups.flatMap((group) => {
      const { palette, paletteHeading, radarHeading, mockup } = getProjectFollowupTargets(group);

      return [
        ...getMetaContent(getProjectMetaItems(group)),
        palette,
        paletteHeading,
        radarHeading,
        ...Array.from(palette?.querySelectorAll('.web-design-project__swatch') || []),
        mockup,
      ].filter(Boolean);
    }),
  ];

  media.add(conditions, ({ conditions: state }) => {
    if (state.reduceMotion) {
      gsap.set(allTargets, { clearProps: animatedProperties });
      caseIntros.forEach((section) => {
        const meta = section.querySelector('[data-motion-group="intro-meta"]');
        gsap.set(getGroupItems(meta), { clearProps: metaLineProperty });
      });
      projectMetaGroups.forEach((group) => {
        gsap.set(getProjectMetaItems(group), { clearProps: metaLineProperty });
      });
      return;
    }

    caseIntros.forEach((section) => {
      const background = section.querySelector('[data-motion="intro-background"]');
      const title = section.querySelector('[data-motion="intro-title"]');
      const eyebrow = section.querySelector('[data-motion="intro-eyebrow"]');
      const copy = section.querySelector('[data-motion="intro-copy"]');
      const notice = section.querySelector('[data-motion="intro-notice"]');
      const meta = section.querySelector('[data-motion-group="intro-meta"]');
      const metaItems = getGroupItems(meta);
      const metaContent = getMetaContent(metaItems);
      const targets = compact([title, eyebrow, copy, notice, ...metaContent]);

      if (title) gsap.set(title, { autoAlpha: 0, y: state.compact ? 20 : 30 });
      if (eyebrow) gsap.set(eyebrow, { autoAlpha: 0, y: 12 });
      if (copy) gsap.set(copy, { autoAlpha: 0, y: state.compact ? 14 : 18 });
      if (notice) gsap.set(notice, { autoAlpha: 0, y: state.compact ? 20 : 28 });
      if (metaItems.length) {
        gsap.set(metaItems, { [metaLineProperty]: 0 });
        gsap.set(metaContent, { autoAlpha: 0, y: 10 });
      }

      const timeline = gsap.timeline({
        defaults: { ease: defaults.ease },
        onComplete() {
          gsap.set(targets, { clearProps: animatedProperties });
          gsap.set(metaItems, { clearProps: metaLineProperty });
        },
      });

      if (background) {
        const parallaxDistance = state.compact ? 14 : 24;

        gsap.fromTo(background, {
          y: -parallaxDistance,
        }, {
          y: parallaxDistance,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 1.5,
          },
        });
      }

      if (title) timeline.to(title, { autoAlpha: 1, y: 0, duration: 0.72 }, 0);
      if (eyebrow) timeline.to(eyebrow, { autoAlpha: 1, y: 0, duration: 0.45 }, 0.12);
      if (copy) timeline.to(copy, { autoAlpha: 1, y: 0, duration: 0.56 }, 0.18);
      if (notice) timeline.to(notice, { autoAlpha: 1, y: 0, duration: 0.62 }, 0.28);
      if (metaItems.length) {
        const lineDuration = 0.38;
        const lineStagger = 0.1;
        const linesStart = 0.28;
        const contentStart = linesStart
          + lineDuration
          + ((metaItems.length - 1) * lineStagger);

        timeline.to(metaItems, {
          [metaLineProperty]: 1,
          duration: lineDuration,
          ease: "power2.inOut",
          stagger: lineStagger,
        }, 0.28);

        metaItems.forEach((item, index) => {
          timeline.to(item.querySelectorAll("dt, dd"), {
            autoAlpha: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.03,
          }, contentStart + (index * 0.08));
        });
      }
    });

    projectMetaGroups.forEach((group) => {
      const metaItems = getProjectMetaItems(group);
      const { palette, paletteHeading, radarHeading, mockup } = getProjectFollowupTargets(group);
      const radar = radarHeading?.closest('.web-design-personality__radar');
      const followupTargets = [palette, mockup].filter(Boolean);
      const swatches = palette ? Array.from(palette.querySelectorAll('.web-design-project__swatch')) : [];

      if (!metaItems.length) return;

      const metaContent = getMetaContent(metaItems);
      gsap.set(metaItems, { [metaLineProperty]: 0 });
      gsap.set(metaContent, { autoAlpha: 0, y: 10 });
      const metaTimeline = gsap.timeline({
        defaults: { ease: defaults.ease },
        scrollTrigger: { trigger: group, start: 'top 80%', once: true },
        onComplete() {
          gsap.set(metaItems, { clearProps: metaLineProperty });
          gsap.set(metaContent, { clearProps: animatedProperties });
          gsap.set([paletteHeading, radarHeading].filter(Boolean), { clearProps: animatedProperties });
        },
      });
      metaItems.forEach((item) => {
        const content = item.querySelectorAll('dt, dd');
        metaTimeline.to(item, { [metaLineProperty]: 1, duration: 0.3, ease: 'power2.inOut' });
        metaTimeline.to(content, {
          autoAlpha: 1,
          y: 0,
          duration: 0.28,
          stagger: 0.02,
        }, '<+0.1');
      });

      gsap.set([paletteHeading, radarHeading].filter(Boolean), { autoAlpha: 0, y: 12 });

      gsap.set(followupTargets, {
        autoAlpha: 0,
        y: state.compact ? -18 : -26,
      });
      gsap.set(swatches, { autoAlpha: 0, y: 12 });

      if (paletteHeading) metaTimeline.to(paletteHeading, { autoAlpha: 1, y: 0, duration: .32 });

      const followupTimeline = gsap.timeline({
        defaults: { ease: defaults.ease },
        onComplete() {
          gsap.set([...followupTargets, ...swatches], { clearProps: animatedProperties });
        },
      });

      if (palette) {
        followupTimeline.to(palette, {
          autoAlpha: 1,
          y: 0,
          duration: 0.34,
        }, 0);
        followupTimeline.to(swatches, {
          autoAlpha: 1,
          y: 0,
          duration: 0.3,
          stagger: 0.04,
        }, 0.08);
      }
      if (mockup) {
        followupTimeline.to(mockup, {
          autoAlpha: 1,
          y: 0,
          duration: 0.42,
        }, palette ? 0.14 : 0);
      }
      if (followupTargets.length) metaTimeline.add(followupTimeline);
      if (radarHeading) metaTimeline.to(radarHeading, { autoAlpha: 1, y: 0, duration: .32 });
      if (radar) metaTimeline.call(() => {
        radar.dataset.motionReady = 'true';
        radar.dispatchEvent(new Event('portfolio:radar-ready'));
      });
    });

  });
});
