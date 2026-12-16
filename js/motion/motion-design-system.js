// Timelines próprias do Design System; carregado antes dos reveals compartilhados.
(function initializeDesignSystemMotion() {
  const motion = window.portfolioMotion;
  const page = document.querySelector(".design-system-page");

  if (!motion || !page) return;

  const {
    gsap,
    defaults,
    conditions,
    createMatchMedia,
  } = motion;
  const media = createMatchMedia(page);
  const animatedProperties = "opacity,visibility,transform";
  // Os hooks do HTML separam esta composição das entradas genéricas em motion-reveals.js.
  const challengeSection = page.querySelector(
    '[data-motion-section="ds-challenges-solutions"]',
  );
  const paletteGroups = Array.from(page.querySelectorAll(
    '[data-motion-group="ds-palette"]',
  ));
  const typeGroup = page.querySelector('[data-motion-group="ds-type-samples"]');
  const documentationSection = page.querySelector(
    '[data-motion-section="ds-documentation-parallax"]',
  );
  const documentationVisual = documentationSection?.querySelector(
    '[data-motion="ds-documentation-visual"]',
  );
  const librarySection = page.querySelector(
    '[data-motion-section="ds-library-stagger"]',
  );

  const challengeColumns = challengeSection
    ? Array.from(challengeSection.querySelectorAll(".ds-challenge-column"))
    : [];
  const paletteItems = paletteGroups.flatMap((group) => (
    Array.from(group.querySelectorAll(".ds-swatch"))
  ));
  const secondaryPaletteTitle = page.querySelector('[data-motion="ds-secondary-title"]');
  const typeItems = typeGroup
    ? Array.from(typeGroup.querySelectorAll(":scope > .ds-type-sample"))
    : [];
  const documentationTargets = documentationSection
    ? Array.from(documentationSection.querySelectorAll(
      '[data-motion^="ds-documentation-"]',
    ))
    : [];
  const libraryItems = librarySection
    ? Array.from(librarySection.querySelectorAll(".ds-library-grid figure"))
    : [];
  const libraryDecorations = librarySection
    ? Array.from(librarySection.querySelectorAll(".ds-library-tape"))
    : [];
  const allTargets = [
    ...challengeColumns.flatMap((column) => [
      column.querySelector(".case-title"),
      column.querySelector(".ds-challenge-illustration"),
      ...column.querySelectorAll(".ds-list > p"),
    ]),
    ...paletteItems,
    secondaryPaletteTitle,
    ...typeItems,
    ...documentationTargets,
    ...libraryItems,
    ...libraryDecorations,
  ].filter(Boolean);

  media.add(conditions, ({ conditions: state }) => {
    // A classe do visual acompanha o pin somente no desktop com movimento permitido.
    documentationVisual?.classList.toggle(
      "is-parallax-pinned",
      Boolean(state.desktop && !state.reduceMotion),
    );

    if (state.reduceMotion) {
      gsap.set(allTargets, { clearProps: animatedProperties });
      return;
    }

    // --- Desafios e soluções ---
    challengeColumns.forEach((column, columnIndex) => {
      const title = column.querySelector(".case-title");
      const illustration = column.querySelector(".ds-challenge-illustration");
      const cards = Array.from(column.querySelectorAll(".ds-list > p"));
      const startX = columnIndex === 0 ? -44 : 44;

      gsap.set(title, { autoAlpha: 0, y: state.compact ? 20 : 28 });
      gsap.set(illustration, { autoAlpha: 0, scale: 0.88 });
      gsap.set(cards, { autoAlpha: 0, x: state.compact ? startX * 0.65 : startX });

      const timeline = gsap.timeline({
        defaults: { ease: defaults.ease },
        scrollTrigger: {
          trigger: column,
          start: defaults.scrollStart,
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set([title, illustration, ...cards], {
            clearProps: animatedProperties,
          });
        },
      });

      timeline
        .to(title, {
          autoAlpha: 1,
          y: 0,
          duration: defaults.duration,
        })
        .to(illustration, {
          opacity: 0.2,
          visibility: "inherit",
          scale: 1,
          duration: 0.52,
        }, 0.18)
        .to(cards, {
          autoAlpha: 1,
          x: 0,
          duration: 0.62,
          stagger: 0.14,
        }, 0.34);
    });

    // --- Paleta e amostras tipográficas ---
    paletteGroups.forEach((group) => {
      const items = Array.from(group.querySelectorAll(".ds-swatch"));
      const title = group.parentElement?.querySelector('[data-motion="ds-secondary-title"]');

      gsap.set(items, {
        autoAlpha: 0,
        x: state.compact ? 24 : 38,
      });

      if (title) {
        gsap.set(title, { autoAlpha: 0, y: state.compact ? 20 : 28 });
        gsap.timeline({
          defaults: { ease: defaults.ease },
          scrollTrigger: {
            trigger: title,
            start: defaults.scrollStart,
            invalidateOnRefresh: true,
            once: true,
          },
          onComplete() {
            gsap.set([title, ...items], { clearProps: animatedProperties });
          },
        })
          .to(title, { autoAlpha: 1, y: 0, duration: defaults.duration })
          .to(items, {
            autoAlpha: 1,
            x: 0,
            duration: 0.58,
            stagger: 0.07,
          });
        return;
      }

      gsap.to(items, {
        autoAlpha: 1,
        x: 0,
        duration: 0.58,
        ease: defaults.ease,
        stagger: 0.07,
        scrollTrigger: {
          trigger: group,
          start: defaults.scrollStart,
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set(items, { clearProps: animatedProperties });
        },
      });
    });

    if (typeGroup && typeItems.length) {
      gsap.set(typeItems, {
        autoAlpha: 0,
        y: state.compact ? 20 : 30,
      });
      gsap.to(typeItems, {
        autoAlpha: 1,
        y: 0,
        duration: defaults.duration,
        ease: defaults.ease,
        stagger: 0.14,
        scrollTrigger: {
          trigger: typeGroup,
          start: defaults.scrollStart,
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set(typeItems, { clearProps: animatedProperties });
        },
      });
    }

    if (documentationSection) {
      const visual = documentationVisual;
      const fastLayer = documentationSection.querySelector(
        '[data-motion="ds-documentation-fast"]',
      );
      const stickyLayer = documentationSection.querySelector(
        ".ds-documentation-sticky",
      );

      if (visual) {
        gsap.set(visual, { autoAlpha: 0 });
        gsap.to(visual, {
          autoAlpha: 1,
          duration: defaults.duration,
          ease: defaults.ease,
          scrollTrigger: {
            trigger: visual,
            start: defaults.scrollStart,
            invalidateOnRefresh: true,
            once: true,
          },
          onComplete() {
            gsap.set(visual, { clearProps: animatedProperties });
          },
        });
      }

      if (state.desktop && fastLayer && stickyLayer) {
        const getParallaxDistance = () => Math.max(
          0,
          fastLayer.offsetHeight - stickyLayer.offsetHeight,
        );

        if (fastLayer) {
          gsap.fromTo(fastLayer, { y: 0 }, {
            y: () => -getParallaxDistance(),
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: visual,
              start: "top 16%",
              end: () => `+=${getParallaxDistance()}`,
              scrub: 0.8,
              pin: visual,
              pinSpacing: true,
              anticipatePin: 1,
              refreshPriority: 1,
              invalidateOnRefresh: true,
            },
          });
        }
      }
    }

    if (librarySection && libraryItems.length) {
      gsap.set(libraryItems, {
        autoAlpha: 0,
        y: state.compact ? 18 : 26,
      });
      gsap.set(libraryDecorations, { autoAlpha: 0, scale: 0.94 });

      const timeline = gsap.timeline({
        defaults: { ease: defaults.ease },
        scrollTrigger: {
          trigger: librarySection,
          start: defaults.scrollStart,
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set([...libraryItems, ...libraryDecorations], {
            clearProps: animatedProperties,
          });
        },
      });

      timeline
        .to(libraryItems, {
          autoAlpha: 1,
          y: 0,
          duration: 0.66,
          stagger: 0.12,
        })
        .to(libraryDecorations, {
          autoAlpha: 1,
          scale: 1,
          duration: 0.4,
          stagger: 0.05,
        }, "-=0.28");
    }
  });
}());
