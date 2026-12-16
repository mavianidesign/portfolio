// Reveals recorrentes de títulos, mídia e grupos em home e cases.
window.portfolioMotion?.whenReady(function initializeRevealMotion() {
  const motion = window.portfolioMotion;

  if (!motion) return;

  // Os parágrafos de case pertencem a motion-case-text.js quando SplitText está disponível.
  const caseSplitCopy = Boolean(window.SplitText
    && document.querySelector('main [data-motion-section="case-intro"]'));
  const revealTargets = Array.from(document.querySelectorAll(
    '[data-motion="section-title"], [data-motion="section-copy"], [data-motion="media"], [data-motion="heuristic-card"]',
  )).filter((target) => !(caseSplitCopy
    && target.matches('p[data-motion="section-copy"]')
    && target.hasAttribute("data-motion-split")));
  const maskTargets = Array.from(document.querySelectorAll(
    '[data-motion="mask-reveal"]',
  ));
  const groups = Array.from(document.querySelectorAll(
    '[data-motion-group="cards"], [data-motion-group="metrics"], [data-motion-group="list"], [data-motion-group="logo-grid"], [data-motion-group="image-grid"], [data-motion-group="opposite-columns"], [data-motion-group="line-reveal"]',
  ));

  if (!revealTargets.length && !maskTargets.length && !groups.length) return;

  const {
    gsap,
    defaults,
    conditions,
    createMatchMedia,
  } = motion;
  const media = createMatchMedia(document.documentElement);
  const animatedProperties = "opacity,visibility,transform";
  // Estados das linhas coordenam CSS e JS sem criar gatilhos por item.
  const lineReadyClass = "is-motion-line-ready";
  const lineRevealedClass = "is-motion-line-revealed";
  const getGroupItems = (group) => {
    let selector = "[data-motion-item]";

    if (group.matches('[data-motion-group="logo-grid"], [data-motion-group="line-reveal"]')) {
      selector = ":scope > li";
    } else if (group.matches('[data-motion-group="list"]') && group.matches("ul, ol")) {
      selector = ":scope > li";
    } else if (group.matches('[data-motion-group="image-grid"]')) {
      selector = "figure, :scope > img";
    }

    return Array.from(group.querySelectorAll(selector))
      .filter((item) => item.closest("[data-motion-group]") === group);
  };
  const groupedTargets = groups.flatMap(getGroupItems);
  const lineGroups = groups.filter((group) => group.matches(
    '[data-motion-group="line-reveal"]',
  ));
  const lineContentTargets = lineGroups.flatMap((group) => getGroupItems(group)
    .flatMap((item) => Array.from(item.children)));
  const allTargets = [
    ...revealTargets,
    ...maskTargets,
    ...groupedTargets,
    ...lineContentTargets,
  ];

  media.add(conditions, ({ conditions: state }) => {
    if (state.reduceMotion) {
      gsap.set(allTargets, { clearProps: animatedProperties });
      gsap.set(maskTargets, { clearProps: "clipPath" });
      revealTargets.filter((target) => target.matches('[data-motion="media"]'))
        .forEach((target) => target.dispatchEvent(new Event("portfolio:media-revealed")));
      lineGroups.forEach((group) => {
        group.classList.remove(lineReadyClass);
        getGroupItems(group).forEach((item) => {
          item.classList.remove(lineRevealedClass);
        });
      });
      return;
    }

    const distance = state.compact ? 20 : 28;
    const groupStep = state.compact ? 0.05 : defaults.stagger;

    revealTargets.forEach((target) => {
      // HOME: os titulos PROJETOS, EXPERIENCIA, FORMACAO, SOBRE MIM e
      // a imagem de Sobre Mim entram quando CADA proprio elemento cruza
      // o scrollStart compartilhado. Nao aguardam a secao anterior.
      const isCopy = target.matches('[data-motion="section-copy"]');
      const offset = isCopy ? (state.compact ? 14 : 18) : distance;

      gsap.set(target, { autoAlpha: 0, y: offset });
      gsap.to(target, {
        autoAlpha: 1,
        y: 0,
        duration: isCopy ? 0.6 : defaults.duration,
        ease: defaults.ease,
        scrollTrigger: {
          trigger: target,
          // Ajuste local: data-motion-start no HTML; ajuste global: motion-core.js.
          start: target.dataset.motionStart || defaults.scrollStart,
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set(target, { clearProps: animatedProperties });
          if (target.matches('[data-motion="media"]')) {
            target.dispatchEvent(new Event("portfolio:media-revealed"));
          }
        },
      });
    });

    maskTargets.forEach((target) => {
      const direction = target.dataset.motionDirection || "left-to-right";
      const initialClipPaths = {
        "left-to-right": "inset(0% 100% 0% 0%)",
        "right-to-left": "inset(0% 0% 0% 100%)",
        "top-to-bottom": "inset(0% 0% 100% 0%)",
        "bottom-to-top": "inset(100% 0% 0% 0%)",
      };

      gsap.set(target, {
        clipPath: initialClipPaths[direction] || initialClipPaths["left-to-right"],
      });
      gsap.to(target, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.42,
        ease: "power1.out",
        scrollTrigger: {
          trigger: target,
          start: target.dataset.motionStart || defaults.scrollStart,
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set(target, { clearProps: "clipPath" });
        },
      });
    });

    groups.forEach((group) => {
      const items = getGroupItems(group);

      if (!items.length) return;

      if (group.matches('[data-motion-group="line-reveal"]')) {
        // Insights-chave: um so gatilho inicia todas as linhas e seus conteudos.
        // Os itens seguintes dependem apenas dos tempos desta timeline.
        const lineDuration = 0.38;
        const configuredLineStagger = Number.parseFloat(
          group.dataset.motionLineStagger,
        );
        const lineStagger = Number.isFinite(configuredLineStagger)
          ? configuredLineStagger
          : 0.1;
        const contentStart = lineDuration;
        const contentTargets = items.flatMap((item) => Array.from(item.children));

        group.classList.add(lineReadyClass);
        items.forEach((item) => item.classList.remove(lineRevealedClass));
        gsap.set(contentTargets, { autoAlpha: 0, y: 10 });

        const timeline = gsap.timeline({
          defaults: { ease: defaults.ease },
          scrollTrigger: {
            trigger: group,
            start: group.dataset.motionStart || defaults.scrollStart,
            invalidateOnRefresh: true,
            once: true,
          },
          onComplete() {
            gsap.set(contentTargets, { clearProps: animatedProperties });
          },
        });

        items.forEach((item, index) => {
          timeline.call(() => {
            item.classList.add(lineRevealedClass);
          }, null, index * lineStagger);
        });

        items.forEach((item, index) => {
          timeline.to(item.children, {
            autoAlpha: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.03,
          }, contentStart + (index * lineStagger));
        });
        return;
      }

      if (group.matches('[data-motion-group="image-grid"]')) {
        gsap.set(items, { autoAlpha: 0, y: distance });

        items.forEach((item, index) => {
          gsap.to(item, {
            autoAlpha: 1,
            y: 0,
            duration: defaults.duration,
            delay: index * (state.compact ? 0.04 : 0.05),
            ease: defaults.ease,
            scrollTrigger: {
              trigger: item,
              start: defaults.scrollStart,
              invalidateOnRefresh: true,
              once: true,
              toggleActions: "play none none none",
            },
            onComplete() {
              gsap.set(item, { clearProps: animatedProperties });
            },
          });
        });
        return;
      }

      if (group.matches('[data-motion-group="opposite-columns"]')) {
        items.forEach((item, index) => {
          const direction = index % 2 === 0 ? -1 : 1;
          gsap.set(item, {
            autoAlpha: 0,
            x: direction * (state.compact ? 24 : 56),
          });
        });

        gsap.to(items, {
          autoAlpha: 1,
          x: 0,
          duration: 0.76,
          ease: defaults.ease,
          stagger: 0.14,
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
        return;
      }

      if (group.matches('[data-motion-group="logo-grid"]')) {
        gsap.set(items, { autoAlpha: 0, y: distance });
        gsap.to(items, {
          autoAlpha: 1,
          y: 0,
          duration: defaults.duration,
          ease: defaults.ease,
          stagger: 0.08,
          scrollTrigger: {
            trigger: group,
            start: "top 65%",
            end: "bottom 35%",
            invalidateOnRefresh: true,
            scrub: 0.8,
          },
        });
        return;
      }

      const staggerDuration = Math.min(0.56, (items.length - 1) * groupStep);

      gsap.set(items, { autoAlpha: 0, y: distance });
      gsap.to(items, {
        autoAlpha: 1,
        y: 0,
        duration: defaults.duration,
        ease: defaults.ease,
        stagger: items.length > 1
          ? { amount: staggerDuration, from: "start" }
          : 0,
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
  });
});
