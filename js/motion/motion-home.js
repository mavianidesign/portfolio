// Timelines exclusivas da home; combina alvos data-motion com estados de abertura e scroll.
window.portfolioMotion?.whenReady(function initializeHomeMotion() {
  // MAPA DOS GATILHOS DA HOME:
  // Em start: "top 68%", o topo do elemento chega a 68% da altura da janela.
  // Ao rolar para baixo, um percentual menor dispara MAIS TARDE.
  // O numero apos cada .to(..., numero) e o tempo em segundos desde o gatilho;
  // stagger define o intervalo entre elementos da mesma etapa.
  const motion = window.portfolioMotion;
  const homeHero = document.querySelector(".home-hero");

  if (!motion || !homeHero) return;

  const scratches = [...homeHero.querySelectorAll('[data-motion="home-scratch"]')];
  const arrow = homeHero.querySelector('[data-motion="home-arrow"]');
  const targets = [...scratches, arrow].filter(Boolean);
  const designologist = document.querySelector('[data-motion-section="home-designologist"]');
  const designologistTitle = designologist?.querySelector('[data-motion="designologist-title"]');
  const designologistSketches = [...homeHero.querySelectorAll(".home-designologist__sketch")];
  const designologistExplanations = designologist
    ? [...designologist.querySelectorAll('[data-motion="designologist-explanation"]')]
    : [];
  const designologistNumbers = designologist
    ? [...designologist.querySelectorAll(".home-designologist__number")]
    : [];
  const designologistDiagrams = designologist ? [
    designologist.querySelector('[data-motion="designologist-image-left"]'),
    designologist.querySelector('[data-motion="designologist-image-right"]'),
  ].filter(Boolean) : [];
  const designologistImages = designologist ? [
    designologist.querySelector('[data-motion="designologist-image-bottom"]'),
    designologist.querySelector('[data-motion="designologist-image-mark"]'),
  ].filter(Boolean) : [];
  const projectCards = [...document.querySelectorAll('[data-motion-group="home-projects"] > .project-card')];
  const timelineItems = [...document.querySelectorAll('[data-motion-group="home-timeline"] > .timeline-item')];
  const education = document.querySelector(".education-grid");
  const educationItems = education
    ? [...education.querySelectorAll(".education-list > article")]
    : [];
  const educationSequence = educationItems.flatMap((item) => [
    item.querySelector(":scope > p"),
    item.querySelector(":scope > h3"),
  ]).filter(Boolean);
  const educationArrows = education
    ? [...education.querySelectorAll(".education-arrow")]
    : [];
  if (education) {
    educationSequence.push(...education.querySelectorAll(".education-visual > img"));
  }
  const aboutCopy = document.querySelector('[data-motion="home-about-copy"]');
  const about = document.querySelector(".about");
  const aboutTitle = about?.querySelector(".section-title");
  const aboutVisual = about?.querySelector(".about-visual");

  if (scratches.length < 2 || !arrow) return;

  const {
    gsap, ScrollTrigger, defaults, conditions, createMatchMedia,
  } = motion;
  const media = createMatchMedia(homeHero);
  let introPlayed = false;

  media.add(conditions, ({ conditions: state }) => {
    if (state.reduceMotion) {
      introPlayed = true;
      document.documentElement.classList.remove("home-intro-locked");
      gsap.set([...targets, aboutVisual].filter(Boolean), { clearProps: "clipPath" });
      educationArrows.forEach((svg) => {
        gsap.set(svg.querySelectorAll("path"), { clearProps: "strokeDasharray,strokeDashoffset" });
      });
      gsap.set([
        designologistTitle,
        ...designologistSketches,
        ...designologistDiagrams,
        ...designologistExplanations,
        ...designologistNumbers,
        ...designologistImages,
        ...educationSequence,
        aboutTitle,
        aboutCopy,
      ].filter(Boolean), { clearProps: "opacity,visibility,transform" });
      window.portfolioDesignologistHighlight?.show();
      projectCards.forEach((card) => {
        card.style.removeProperty("--project-parallax-y");
        gsap.set(card, { clearProps: "opacity,visibility,transform" });
        const information = card.querySelectorAll(
          ".project-content:first-of-type > .index, .project-content:first-of-type > h3, .project-content:first-of-type > p, .project-content:first-of-type > .tag-list, .project-button",
        );
        gsap.set(information, { clearProps: "opacity,visibility,transform" });
        gsap.set(card.querySelectorAll(".tag-list > .tag"), { clearProps: "opacity,transform" });
      });
      timelineItems.forEach((item) => {
        item.style.removeProperty("--timeline-line-mask");
        gsap.set(item.querySelectorAll(
          ".timeline-dot img, .timeline-meta > p, .timeline-meta > strong, .timeline-content > h3, .timeline-content > p, .timeline-content > .tag-list",
        ), { clearProps: "opacity,visibility,transform" });
        gsap.set(item.querySelectorAll(".tag-list > .tag"), { clearProps: "opacity,transform" });
      });
      return;
    }

    let cleanupIntro = () => {};
    let arrowPlayed = false;
    let releaseDesignologist = () => {};
    const textSplits = [];
    // Intervalo entre tags do mesmo grupo; a primeira entra sem atraso adicional.
    const tagOpacityStagger = 0.09;
    // Distancia inicial das tags: deslocamento leve de baixo para cima.
    const tagEnterY = state.compact ? 8 : 12;
    // TEXTOS DA HOME: ajuste type, mask, yPercent, duration e stagger aqui.
    // onSplit recria a animacao quando a fonte ou a largura muda a quebra das linhas.
    const createTextReveal = (element) => {
      if (!window.SplitText || !element) return null;
      let tween;
      const split = window.SplitText.create(element, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        aria: "none",
        onSplit(self) {
          tween = gsap.from(self.lines, {
            paused: true,
            immediateRender: true,
            yPercent: 100,
            autoAlpha: 0,
            duration: 0.72,
            stagger: 0.09,
            ease: defaults.ease,
          });
          return tween;
        },
      });
      textSplits.push(split);
      return () => tween?.play();
    };

    // Os rascunhos entram com a abertura da hero, mantendo o mesmo fade e deslocamento.
    if (designologistSketches.length) {
      gsap.set(designologistSketches, { autoAlpha: 0, y: state.compact ? 18 : 28 });
      let sketchesPlayed = false;
      const revealSketches = () => {
        if (sketchesPlayed) return;
        sketchesPlayed = true;
        gsap.to(designologistSketches, {
          autoAlpha: 1, y: 0, duration: 0.58, stagger: 0.18,
          ease: defaults.ease,
          onComplete: () => gsap.set(designologistSketches, { clearProps: "opacity,visibility,transform" }),
        });
      };
      if (document.documentElement.classList.contains("home-loader-active")) {
        document.addEventListener("portfolio:home-revealing", revealSketches, { once: true });
        document.addEventListener("portfolio:home-revealed", revealSketches, { once: true });
      } else {
        revealSketches();
      }
    }

    // A seta entra após o começo da rolagem, antes da sequência de Designólogo.
    if (window.scrollY > 64 || window.location.hash) {
      arrowPlayed = true;
      gsap.set(arrow, { clearProps: "clipPath" });
    } else {
      gsap.set(arrow, { clipPath: "inset(0% 0% 0% 100%)" });
      const arrowTimeline = gsap.timeline({
        paused: true,
        onComplete() {
          arrowPlayed = true;
          gsap.set(arrow, { clearProps: "clipPath" });
          releaseDesignologist();
        },
      }).to(arrow, {
        clipPath: "inset(0% 0% 0% 0%)", duration: 0.18, ease: "power1.out",
      });
      ScrollTrigger.create({
        trigger: homeHero,
        start: "top top-=64",
        once: true,
        onEnter: () => arrowTimeline.play(),
      });
    }

    if (!introPlayed && window.scrollY < 2 && !window.location.hash) {
      const root = document.documentElement;
      let running = false;
      let touchStartY = null;

      gsap.set(scratches, { clipPath: "inset(0% 100% 0% 0%)" });

      const removeListeners = () => {
        window.removeEventListener("wheel", onWheel, true);
        window.removeEventListener("touchstart", onTouchStart, true);
        window.removeEventListener("touchmove", onTouchMove, true);
        window.removeEventListener("keydown", onKeyDown, true);
        window.removeEventListener("scroll", onScroll);
      };
      const releaseScroll = () => {
        introPlayed = true;
        running = false;
        root.classList.remove("home-intro-locked");
        removeListeners();
      };
      const timeline = gsap.timeline({
        paused: true,
        defaults: { ease: "power1.out" },
        onComplete() {
          releaseScroll();
          gsap.set(scratches, { clearProps: "clipPath" });
        },
      })
        .to(scratches[0], { clipPath: "inset(0% 0% 0% 0%)", duration: 0.14 }, 0)
        .to(scratches[1], { clipPath: "inset(0% 0% 0% 0%)", duration: 0.14 }, 0.1)
        .call(releaseScroll, null, 0.24);
      const beginIntro = () => {
        if (running) return;
        running = true;
        root.classList.add("home-intro-locked");
        timeline.play();
      };
      const onWheel = (event) => {
        if (event.ctrlKey) return;
        if (running || (event.deltaY > 0 && window.scrollY < 2)) {
          event.preventDefault();
          beginIntro();
        }
      };
      const onTouchStart = (event) => {
        touchStartY = event.touches[0]?.clientY ?? null;
      };
      const onTouchMove = (event) => {
        if (event.touches.length > 1) return;
        if (running || (touchStartY !== null
          && touchStartY - (event.touches[0]?.clientY ?? touchStartY) > 3
          && window.scrollY < 2)) {
          event.preventDefault();
          beginIntro();
        }
      };
      const onKeyDown = (event) => {
        if (event.target instanceof Element
          && event.target.closest("input, textarea, select, button, [contenteditable]")) return;
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        const startKey = ["ArrowDown", "PageDown", "End", " "].includes(event.key);
        const scrollKey = startKey || ["ArrowUp", "PageUp", "Home"].includes(event.key);
        if (scrollKey && (running || (startKey && window.scrollY < 2))) {
          event.preventDefault();
          beginIntro();
        }
      };
      const onScroll = () => {
        if (!running && window.scrollY > 2) {
          releaseScroll();
          gsap.set(scratches, { clearProps: "clipPath" });
        }
      };

      window.addEventListener("wheel", onWheel, { capture: true, passive: false });
      window.addEventListener("touchstart", onTouchStart, { capture: true, passive: true });
      window.addEventListener("touchmove", onTouchMove, { capture: true, passive: false });
      window.addEventListener("keydown", onKeyDown, true);
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanupIntro = () => {
        if (running) introPlayed = true;
        root.classList.remove("home-intro-locked");
        removeListeners();
      };
    } else {
      gsap.set(scratches, { clearProps: "clipPath" });
    }

    // --- Definição de Designólogo ---
    if (designologist && designologistTitle && designologistExplanations.length) {
      const designologistTargets = [
        designologistTitle,
        ...designologistExplanations,
        ...designologistDiagrams,
      ];

      const explanationReveals = designologistExplanations.map((element) =>
        createTextReveal(element.querySelector(".home-designologist__item-copy") ?? element));
      gsap.set(designologistTitle, { autoAlpha: 0, y: state.compact ? 20 : 32 });
      if (window.SplitText) {
        gsap.set(designologistNumbers, { autoAlpha: 0, yPercent: 100 });
      }
      if (!window.SplitText) {
        gsap.set(designologistExplanations, { autoAlpha: 0, y: state.compact ? 14 : 18 });
      }
      gsap.set(designologistDiagrams, {
        autoAlpha: 0,
        y: state.compact ? 18 : 28,
      });

      const designologistTimeline = gsap.timeline({
        paused: true,
        defaults: { ease: defaults.ease },
        onComplete() {
          gsap.set(designologistTargets, { clearProps: "opacity,visibility,transform" });
        },
      });
      designologistTimeline.to(designologistTitle, {
        autoAlpha: 1, y: 0, duration: 0.62,
      }, 0);
      if (window.SplitText) {
        // Ajuste o intervalo 0.1 para espacamento entre os tres textos.
        explanationReveals.forEach((play, index) => {
          const start = 0.2 + index * 0.1;
          designologistTimeline.call(play, null, start);
          const number = designologistExplanations[index].querySelector(".home-designologist__number");
          if (number) {
            designologistTimeline.to(number, {
              autoAlpha: 1, yPercent: 0, duration: 0.72,
            }, start);
          }
        });
      } else {
        designologistTimeline.to(designologistExplanations, {
          autoAlpha: 1,
          y: 0,
          duration: 0.46,
          stagger: 0.1,
        }, 0.2);
      }
      designologistTimeline.to(designologistDiagrams, {
          autoAlpha: 1,
          y: 0,
          duration: 0.2,
          stagger: 0.36,
        }, 0.42);
      designologistTimeline.call(() => window.portfolioDesignologistHighlight?.show(), null, 1.2);
      let designologistInView = false;
      releaseDesignologist = () => {
        if (designologistInView) designologistTimeline.play();
      };
      ScrollTrigger.create({
        trigger: designologistTitle,
        // O título mantém seu gatilho; a seta precisa concluir antes da entrada.
        start: "top 70%",
        invalidateOnRefresh: true,
        once: true,
        onEnter() {
          designologistInView = true;
          if (arrowPlayed) designologistTimeline.play();
        },
      });

      // As duas imagens da coluna entram com a definicao; os logos inferiores
      // continuam a usar seus proprios gatilhos de rolagem.
      // A próxima só entra depois da anterior e de alcançar seu próprio gatilho de rolagem.
      const imagesInView = designologistImages.map(() => false);
      let nextImageIndex = 0;
      let imageAnimating = false;
      const revealNextImage = () => {
        if (imageAnimating || !imagesInView[nextImageIndex]) return;

        const image = designologistImages[nextImageIndex];
        imageAnimating = true;
        gsap.to(image, {
          autoAlpha: 1,
          y: 0,
          duration: 0.2,
          ease: defaults.ease,
          onComplete() {
            gsap.set(image, { clearProps: "opacity,visibility,transform" });
            nextImageIndex += 1;
            // SEQUENCIA: intervalo entre esta imagem e a proxima.
            gsap.delayedCall(0.16, () => {
              imageAnimating = false;
              revealNextImage();
            });
          },
        });
      };

      gsap.set(designologistImages, { autoAlpha: 0, y: state.compact ? 18 : 28 });
      designologistImages.forEach((image, index) => {
        ScrollTrigger.create({
          trigger: image,
          // MISTO: cada imagem precisa chegar a 68% no scroll E esperar
          // a anterior terminar. A primeira nao e o unico gatilho.
          start: "top 68%",
          invalidateOnRefresh: true,
          once: true,
          onEnter() {
            imagesInView[index] = true;
            revealNextImage();
          },
        });
      });
    }

    // --- Cards de projetos ---
    projectCards.forEach((card, index) => {
      // Na volta de um case, os cards ja percorridos mantem o estado visivel.
      // Assim a restauracao do scroll nao os coloca novamente antes do gatilho.
      if (index <= (window.portfolioHomeReturn?.cardIndex ?? -1)) return;
      const description = card.querySelector(".project-content:first-of-type > p");
      const playDescription = createTextReveal(description);
      const information = [...card.querySelectorAll(
        ".project-content:first-of-type > .index, .project-content:first-of-type > h3, .project-content:first-of-type > p, .project-content:first-of-type > .tag-list",
      )];
      const tagList = card.querySelector(".project-content:first-of-type > .tag-list");
      const tagItems = tagList ? [...tagList.querySelectorAll(":scope > .tag")] : [];
      const button = card.querySelector(".project-button");
      const cardTargets = [...information, button].filter(Boolean);
      const animatedInformation = information.filter((element) => element !== tagList
        && (!playDescription || element !== description));

      if (!information.length || !tagList || !tagItems.length || !button) return;

      gsap.set(card, { autoAlpha: 0, y: state.compact ? 16 : 24 });
      gsap.set(animatedInformation, { autoAlpha: 0, y: state.compact ? 16 : 22 });
      gsap.set(tagItems, { opacity: 0, y: tagEnterY });
      gsap.set(button, { autoAlpha: 0, x: state.compact ? -24 : -36 });

      const informationStart = 0.24;
      const informationDuration = 0.46;
      const informationStagger = 0.08;
      const tagsStart = informationStart + informationStagger * 3;
      const buttonStart = informationStart + informationDuration
        + ((information.length - 1) * informationStagger);

      const cardTimeline = gsap.timeline({
        defaults: { ease: defaults.ease },
        scrollTrigger: {
          trigger: card,
          // SCROLL POR CAPA: cada card dispara ao chegar a 45% da janela.
          // Texto, tags e botao dependem deste gatilho; os tempos abaixo
          // controlam a sequencia interna, sem novo gatilho de scroll.
          start: "top 45%",
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set(card, { clearProps: "opacity,visibility,transform" });
          gsap.set(cardTargets, { clearProps: "opacity,visibility,transform" });
          gsap.set(tagItems, { clearProps: "opacity,transform" });
        },
      });

      cardTimeline
        .to(card, { autoAlpha: 1, y: 0, duration: 0.5 }, 0)
        .to(animatedInformation, {
          autoAlpha: 1,
          y: 0,
          duration: informationDuration,
          stagger: informationStagger,
        }, informationStart)
        .to(tagItems, {
          opacity: 1,
          y: 0,
          duration: 0.34,
          stagger: tagItems.length > 1 ? tagOpacityStagger : 0,
        }, tagsStart)
        .to(button, {
          autoAlpha: 1,
          x: 0,
          duration: 0.46,
        }, buttonStart);
      if (playDescription) {
        // Descricao: entra depois do titulo do card, no tempo 0.4.
        cardTimeline.call(playDescription, null, informationStart + informationStagger * 2);
      }

      gsap.fromTo(card, {
        "--project-parallax-y": "-7%",
      }, {
        "--project-parallax-y": "7%",
        ease: "none",
        scrollTrigger: {
          trigger: card,
          // SCROLL CONTINUO: os outros cards mudam o recorte entre
          // a entrada pelo rodape e a saida pelo topo da janela.
          // Jornadas e excluida acima para manter o alinhamento do case.
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    // --- Experiência, formação e Sobre mim ---
    timelineItems.forEach((item, index) => {
      const dot = item.querySelector(".timeline-dot");
      const node = dot?.querySelector("img");
      const date = item.querySelector(".timeline-meta > p");
      const company = item.querySelector(".timeline-meta > strong");
      const role = item.querySelector(".timeline-content > h3");
      const details = item.querySelector(".timeline-content > p");
      const playDetails = createTextReveal(details);
      const tags = item.querySelector(".timeline-content > .tag-list");
      const tagItems = tags ? [...tags.querySelectorAll(":scope > .tag")] : [];
      const itemTargets = [node, date, company, role, details, tags].filter(Boolean);

      if (!dot || !node || !date || !company || !role || !details || !tagItems.length) return;

      gsap.set(node, { visibility: "hidden", scale: 0, transformOrigin: "center center" });
      gsap.set(date, { autoAlpha: 0, x: state.compact ? 20 : 34 });
      gsap.set(company, { autoAlpha: 0, y: state.compact ? -14 : -20 });
      gsap.set(role, { autoAlpha: 0, x: state.compact ? -20 : -34 });
      if (!playDetails) {
        gsap.set(details, { autoAlpha: 0, y: state.compact ? 14 : 20 });
      }
      gsap.set(tagItems, { opacity: 0, y: tagEnterY });

      const itemTimeline = gsap.timeline({
        defaults: { ease: defaults.ease },
        scrollTrigger: {
          trigger: item,
          // SCROLL POR NO: cada no e seus textos entram quando o item
          // chega a 68%. Os tempos abaixo sao relativos a este gatilho.
          start: "top 68%",
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set(itemTargets, { clearProps: "opacity,visibility,transform" });
          gsap.set(tagItems, { clearProps: "opacity,transform" });
        },
      })
        .set(node, { visibility: "visible" }, 0)
        .to(node, { scale: 1, duration: 0.34 }, 0)
        .to([date, role], { autoAlpha: 1, x: 0, duration: 0.48 }, 0.14)
        .to(company, { autoAlpha: 1, y: 0, duration: 0.44 }, 0.26)
        .to(tagItems, {
          opacity: 1,
          y: 0,
          duration: 0.34,
          stagger: tagItems.length > 1 ? tagOpacityStagger : 0,
        }, 0.44);
      if (playDetails) {
        // Descricao da experiencia: inicie as linhas no tempo 0.34.
        itemTimeline.call(playDetails, null, 0.34);
      } else {
        itemTimeline.to(details, { autoAlpha: 1, y: 0, duration: 0.5 }, 0.34);
      }

      const nextItem = timelineItems[index + 1];
      if (nextItem) {
        let furthestProgress = 0;
        const updateLine = (self) => {
          // Guarda o maior progresso para a linha não regredir ao rolar para cima.
          furthestProgress = Math.max(furthestProgress, self.progress);
          item.style.setProperty("--timeline-line-mask", `${(1 - furthestProgress) * 100}%`);
        };
        ScrollTrigger.create({
          trigger: nextItem,
          // SCROLL DO NO SEGUINTE: esta linha cresce de 88% ate 68%.
          // updateLine guarda o maior progresso; subir nao recolhe a linha.
          // A linha termina junto da entrada do conteúdo do próximo nó (top 68%).
          start: "top 88%",
          end: "top 68%",
          invalidateOnRefresh: true,
          onUpdate: updateLine,
          onRefresh: updateLine,
        });
      }
    });

    if (education && educationSequence.length) {
      gsap.set(educationSequence, { autoAlpha: 0, y: state.compact ? 16 : 24 });
      // SETAS DA FORMAÇÃO: oculta cada traço até a timeline desenhá-lo.
      educationArrows.forEach((svg) => {
        svg.querySelectorAll("path").forEach((path) => {
          const length = path.getTotalLength();
          gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        });
      });
      // GATILHO DA FORMAÇÃO: altere start para antecipar ou atrasar a entrada.
      const educationTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: education,
          start: "top 50%",
          invalidateOnRefresh: true,
          once: true,
        },
      });
      educationTimeline.to(educationSequence, {
        autoAlpha: 1,
        y: 0,
        duration: 0.54,
        ease: defaults.ease,
        stagger: 0.12,
        onComplete() {
          gsap.set(educationSequence, { clearProps: "opacity,visibility,transform" });
        },
      }, 0);
      // DESENHO DAS SETAS: duration controla a velocidade; stagger separa
      // corpo e ponta; o deslocamento final escalona a primeira e a segunda.
      educationArrows.forEach((svg, index) => {
        const paths = svg.querySelectorAll("path");
        educationTimeline.to(paths, {
          strokeDashoffset: 0,
          duration: 0.45,
          ease: "power1.inOut",
          stagger: 0.2,
          onComplete: () => gsap.set(paths, { clearProps: "strokeDasharray,strokeDashoffset" }),
        }, 0.36 + index * 0.28);
      });
    }

    if (aboutTitle && aboutVisual && aboutCopy) {
      const paragraphs = [...aboutCopy.querySelectorAll("p")];
      const paragraphReveals = paragraphs.map(createTextReveal);
      gsap.set(aboutTitle, { autoAlpha: 0, y: state.compact ? 20 : 28 });
      gsap.set(aboutVisual, { autoAlpha: 0, x: state.compact ? -24 : -48 });
      if (!window.SplitText) {
        gsap.set(aboutCopy, { autoAlpha: 0, y: state.compact ? -24 : -48 });
      }
      const aboutTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: aboutTitle,
          start: defaults.scrollStart,
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set([aboutTitle, aboutVisual, aboutCopy], {
            clearProps: "opacity,visibility,transform",
          });
        },
      });
      aboutTimeline.to(aboutTitle, {
        autoAlpha: 1, y: 0, duration: 0.56, ease: defaults.ease,
      }, 0);
      aboutTimeline.to(aboutVisual, {
        autoAlpha: 1, x: 0, duration: 0.62, ease: defaults.ease,
      }, 0.48);
      if (window.SplitText) {
        // Cada parágrafo entra linha a linha após a imagem.
        paragraphReveals.forEach((play, index) => {
          aboutTimeline.call(play, null, 1.06 + index * 0.18);
        });
      } else {
        aboutTimeline.to(aboutCopy, {
          autoAlpha: 1, y: 0, duration: 0.72, ease: defaults.ease,
        }, 1.06);
      }
    }
    return () => {
      cleanupIntro();
      textSplits.forEach((split) => split.revert());
    };
  });
});
