// Timelines dos projetos de Inovações; interage com o carrossel e a seção fixa do produto final.
(function initializeInovacoesMotion() {
  const motion = window.portfolioMotion;
  const page = document.querySelector(".inovacoes-page");

  if (!motion || !page) return;

  const {
    gsap, defaults, conditions, createMatchMedia,
  } = motion;
  const media = createMatchMedia(page);
  const animatedProperties = "opacity,visibility,transform";
  // Cada data-motion-section delimita uma timeline local; os reveals comuns vêm depois.
  const lab = page.querySelector('[data-motion-section="inovacoes-lab-intro"]');
  const events = page.querySelector('[data-motion-section="inovacoes-events-parallax"]');
  const opening = page.querySelector('[data-motion-section="financas-opening"]');
  const process = page.querySelector('[data-motion-section="financas-process"]');
  const models = page.querySelector('[data-motion="financas-models"]');
  const carousel = page.querySelector('[data-motion="financas-carousel"]');
  const approved = page.querySelector('[data-motion="financas-approved-stage"]');
  const finalProduct = page.querySelector('[data-motion-section="financas-final-product"]');
  const roleOpening = page.querySelector('[data-motion-section="role-opening-sequence"]');
  const dungeonsOpening = page.querySelector('[data-motion-section="dungeons-opening-sequence"]');
  const dungeonsContentSections = Array.from(page.querySelectorAll(
    '[data-motion-section="dungeons-content-sequence"]',
  ));
  const roleBrief = page.querySelector('[data-motion-section="role-brief-sequence"]');
  const roleActing = page.querySelector('[data-motion-section="role-acting-sequence"]');
  const labMark = lab?.querySelector('[data-motion="inovacoes-lab-mark"]');
  const labTitle = lab?.querySelector('[data-motion="inovacoes-lab-title"]');
  const eventPhotos = events ? [
    { element: events.querySelector('[data-motion="events-photo-left-top"]'), side: "left" },
    { element: events.querySelector('[data-motion="events-photo-left-bottom"]'), side: "left" },
    { element: events.querySelector('[data-motion="events-photo-right"]'), side: "right" },
    { element: events.querySelector('[data-motion="events-photo-right-bottom"]'), side: "right" },
  ].filter(({ element }) => element) : [];
  const eventLogoSegments = events
    ? Array.from(events.querySelectorAll(".inovacoes-lab__logos:not(.inovacoes-lab__logos--duplicate) img"))
    : [];
  const eventLogosCarousel = events?.querySelector(".inovacoes-lab__logos-carousel");
  const eventStatement = events?.querySelector(".inovacoes-events__statement");
  const eventArrow = events?.querySelector('[data-motion="events-arrow"]');
  const openingTitle = opening?.querySelector('[data-motion="financas-title"]');
  const openingCopy = opening?.querySelector('[data-motion="financas-copy"]');
  const openingTags = opening?.querySelector('[data-motion="financas-tags"]');
  const openingTagItems = openingTags
    ? Array.from(openingTags.querySelectorAll(":scope > .tag"))
    : [];
  const openingHeadset = opening?.querySelector('[data-motion="financas-headset"]');
  const processPerson = process?.querySelector('[data-motion="financas-process-person"]');
  const processCollage = process?.querySelector('[data-motion="financas-process-collage"]');
  const actingCardsGroup = page.querySelector('[data-motion="financas-acting-cards"]');
  const actingCards = actingCardsGroup
    ? Array.from(actingCardsGroup.querySelectorAll(":scope > [data-motion-item]"))
    : [];
  const modelItems = models
    ? Array.from(models.querySelectorAll(":scope > [data-motion-item]"))
    : [];
  const carouselItems = carousel
    ? Array.from(carousel.querySelectorAll(":scope > .financas-carousel__item"))
    : [];
  const approvedBackgrounds = approved
    ? Array.from(approved.querySelectorAll("[data-motion-side]"))
    : [];
  const approvedCover = approved?.querySelector('[data-motion-role="cover"]');
  const finalIntro = finalProduct?.querySelector(".financas-final-product__intro");
  const finalTrack = finalProduct?.querySelector('[data-motion="financas-final-product-track"]');
  const finalMedia = finalTrack
    ? Array.from(finalTrack.querySelectorAll(":scope > .financas-final-product__media"))
    : [];
  const roleOpeningTitle = roleOpening?.querySelector('[data-motion="role-opening-title"]');
  const roleOpeningCopy = roleOpening?.querySelector('[data-motion="role-opening-copy"]');
  const roleOpeningTags = roleOpening
    ? Array.from(roleOpening.querySelectorAll('[data-motion="role-opening-tags"] > [data-motion-item]'))
    : [];
  const roleOpeningCover = roleOpening?.querySelector('[data-motion="role-opening-cover"]');
  const roleOpeningAwards = roleOpening
    ? Array.from(roleOpening.querySelectorAll('[data-motion="role-opening-awards"] > li'))
    : [];
  const dungeonsOpeningTitle = dungeonsOpening?.querySelector('[data-motion="dungeons-opening-title"]');
  const dungeonsOpeningCopy = dungeonsOpening?.querySelector('[data-motion="dungeons-opening-copy"]');
  const dungeonsOpeningTags = dungeonsOpening
    ? Array.from(dungeonsOpening.querySelectorAll('[data-motion="dungeons-opening-tags"] > [data-motion-item]'))
    : [];
  const dungeonsOpeningCover = dungeonsOpening?.querySelector('[data-motion="dungeons-opening-cover"]');
  const roleBriefColumns = roleBrief
    ? Array.from(roleBrief.querySelectorAll(":scope > .role-brief__column"))
    : [];
  const roleBriefTitles = roleBriefColumns
    .map((column) => column.querySelector('[data-motion="role-brief-title"]'))
    .filter(Boolean);
  const roleBriefImages = roleBriefColumns
    .map((column) => column.querySelector('[data-motion="role-brief-image"]'))
    .filter(Boolean);
  const roleBriefCardColumns = roleBriefColumns.map((column) => Array.from(
    column.querySelectorAll('[data-motion="role-brief-cards"] > li'),
  ));
  // Intercala as colunas por linha para que a entrada siga a leitura horizontal.
  const roleBriefCards = Array.from({
    length: Math.max(0, ...roleBriefCardColumns.map((cards) => cards.length)),
  }, (_, rowIndex) => roleBriefCardColumns
    .map((cards) => cards[rowIndex])
    .filter(Boolean)).flat();
  const roleActingTitle = roleActing?.querySelector('[data-motion="role-acting-title"]');
  const roleActingExperiences = roleActing
    ? Array.from(roleActing.querySelectorAll(".role-acting__experience"))
    : [];
  const roleActingTargets = roleActingExperiences.flatMap((experience) => [
    experience.querySelector('[data-motion="role-acting-card"]'),
    ...Array.from(experience.querySelectorAll(
      '[data-motion="role-acting-gallery"] > [data-motion-item], [data-motion="role-acting-media"]',
    )),
  ]).filter(Boolean);
  const dungeonsContentTargets = dungeonsContentSections.flatMap((section) => Array.from(
    section.querySelectorAll(
      '[data-motion="dungeons-section-title"], [data-motion="dungeons-section-copy"], [data-motion="dungeons-items"] > [data-motion-item], [data-motion="dungeons-media"], [data-motion="dungeons-columns"] > [data-motion-item], [data-motion="dungeons-feedback-heading"], .dungeons-feedback__summary[data-motion-item]',
    ),
  ));
  const customTargets = [
    labMark, labTitle,
    eventStatement, ...eventPhotos.map(({ element }) => element), eventArrow,
    ...eventLogoSegments, eventLogosCarousel,
    openingTitle, openingCopy, openingTags, ...openingTagItems, openingHeadset,
    processPerson, processCollage,
    ...actingCards, ...modelItems, ...carouselItems, ...approvedBackgrounds, approvedCover,
    finalIntro, ...finalMedia,
    roleOpeningTitle, roleOpeningCopy, ...roleOpeningTags, roleOpeningCover, ...roleOpeningAwards,
    dungeonsOpeningTitle, dungeonsOpeningCopy, ...dungeonsOpeningTags, dungeonsOpeningCover,
    ...roleBriefTitles, ...roleBriefCards, ...roleBriefImages,
    roleActingTitle, ...roleActingTargets,
    ...dungeonsContentTargets,
  ].filter(Boolean);
  const getOffscreenX = (element, side) => {
    const rect = element.getBoundingClientRect();
    const currentX = Number.parseFloat(gsap.getProperty(element, "x")) || 0;
    const layoutLeft = rect.left - currentX;
    const layoutRight = rect.right - currentX;
    const gutter = 32;

    return side === "left"
      ? -(layoutRight + gutter)
      : window.innerWidth - layoutLeft + gutter;
  };

  media.add(conditions, ({ conditions: state }) => {
    if (state.reduceMotion) {
      // As setas escutam estes eventos também quando as timelines são dispensadas.
      gsap.set(customTargets, { clearProps: animatedProperties });
      if (actingCardsGroup) {
        actingCardsGroup.dataset.secondCardRevealed = "true";
        actingCardsGroup.dispatchEvent(new Event("financas-second-card-revealed"));
      }
      if (models) {
        models.dataset.motionEntering = "true";
        models.dispatchEvent(new Event("financas-models-entering"));
      }
      return;
    }

    // --- Aberturas dos projetos ---
    const animateProjectOpening = ({
      section, title, copy, tags, cover, awards = [], start = "top 68%",
    }) => {
      if (!section || !title || !copy || !tags.length || !cover) return;

      const targets = [title, copy, ...tags, cover, ...awards];
      gsap.set(title, { autoAlpha: 0, y: state.compact ? 20 : 30 });
      if (!window.SplitText) {
        gsap.set(copy, { autoAlpha: 0, y: state.compact ? 14 : 18 });
      }
      gsap.set(tags, { opacity: 0, y: state.compact ? 8 : 12 });
      gsap.set(cover, { autoAlpha: 0, y: state.compact ? 18 : 26, scale: 0.98 });
      gsap.set(awards, { autoAlpha: 0, y: 18 });

      const timeline = gsap.timeline({
        defaults: { ease: defaults.ease },
        scrollTrigger: {
          trigger: title,
          start,
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set(targets, { clearProps: animatedProperties });
        },
      });

      timeline
        .to(title, { autoAlpha: 1, y: 0, duration: 0.7 }, 0)
        .to(tags, {
          opacity: 1,
          y: 0,
          duration: 0.34,
          stagger: tags.length > 1 ? 0.09 : 0,
        }, 0.18)
        .to(cover, {
          autoAlpha: 1, y: 0, scale: 1, duration: 0.64,
        }, 0.3);

      if (!window.SplitText) {
        timeline.to(copy, { autoAlpha: 1, y: 0, duration: 0.56 }, 0.12);
      }

      if (awards.length) {
        timeline.to(awards, {
          autoAlpha: 1,
          y: 0,
          duration: 0.48,
          stagger: 0.1,
        }, 1.02);
      }
    };

    animateProjectOpening({
      section: roleOpening,
      title: roleOpeningTitle,
      copy: roleOpeningCopy,
      tags: roleOpeningTags,
      cover: roleOpeningCover,
      awards: roleOpeningAwards,
    });
    animateProjectOpening({
      section: dungeonsOpening,
      title: dungeonsOpeningTitle,
      copy: dungeonsOpeningCopy,
      tags: dungeonsOpeningTags,
      cover: dungeonsOpeningCover,
      start: "top 76%",
    });

    // --- Conteúdo de Dungeons & Data ---
    dungeonsContentSections.forEach((section) => {
      const titles = Array.from(section.querySelectorAll(
        '[data-motion="dungeons-section-title"]',
      ));
      const copies = Array.from(section.querySelectorAll(
        '[data-motion="dungeons-section-copy"]',
      ));
      const items = Array.from(section.querySelectorAll(
        '[data-motion="dungeons-items"] > [data-motion-item]',
      ));
      const mediaItems = Array.from(section.querySelectorAll(
        '[data-motion="dungeons-media"]',
      ));
      const isFeedbackSection = section.classList.contains("dungeons-feedback");
      const columns = isFeedbackSection ? [] : Array.from(section.querySelectorAll(
        '[data-motion="dungeons-columns"] > [data-motion-item]',
      ));
      const feedbackHeadings = isFeedbackSection ? Array.from(section.querySelectorAll(
        '[data-motion="dungeons-feedback-heading"]',
      )) : [];
      const feedbackColumns = isFeedbackSection ? Array.from(section.querySelectorAll(
        ".dungeons-feedback__column",
      )) : [];
      const feedbackCardColumns = feedbackColumns.map((column) => Array.from(
        column.querySelectorAll(".dungeons-feedback__summary[data-motion-item]"),
      ));
      const feedbackCards = Array.from({
        length: Math.max(0, ...feedbackCardColumns.map((cards) => cards.length)),
      }, (_, rowIndex) => feedbackCardColumns
        .map((cards) => cards[rowIndex])
        .filter(Boolean)).flat();
      const targets = [
        ...titles, ...copies, ...items, ...mediaItems, ...columns,
        ...feedbackHeadings, ...feedbackCards,
      ];

      if (!titles.length) return;

      gsap.set(titles, { autoAlpha: 0, y: state.compact ? 20 : 28 });
      if (!window.SplitText) {
        gsap.set(copies, { autoAlpha: 0, y: state.compact ? 14 : 18 });
      }
      gsap.set(items, { autoAlpha: 0, y: state.compact ? 16 : 22 });
      gsap.set(mediaItems, { autoAlpha: 0, y: state.compact ? 20 : 28 });
      columns.forEach((column, index) => {
        gsap.set(column, {
          autoAlpha: 0,
          x: (index % 2 === 0 ? -1 : 1) * (state.compact ? 24 : 48),
        });
      });
      gsap.set(feedbackHeadings, { autoAlpha: 0, y: state.compact ? 10 : 14 });
      feedbackCards.forEach((card) => {
        const columnIndex = feedbackColumns.indexOf(card.closest(".dungeons-feedback__column"));
        gsap.set(card, {
          autoAlpha: 0,
          x: (columnIndex === 0 ? -1 : 1) * (state.compact ? 20 : 32),
        });
      });

      const itemsStart = 0.3;
      const itemsDuration = 0.48;
      const itemsStagger = 0.07;
      const itemsEnd = itemsStart + itemsDuration
        + (Math.max(0, items.length - 1) * itemsStagger);
      const mediaStart = items.length ? itemsEnd + 0.08 : 0.36;
      const timeline = gsap.timeline({
        defaults: { ease: defaults.ease },
        scrollTrigger: {
          trigger: titles[0],
          start: "top 74%",
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set(targets, { clearProps: animatedProperties });
        },
      });

      timeline.to(titles, {
        autoAlpha: 1,
        y: 0,
        duration: 0.62,
        stagger: 0.12,
      }, 0);

      if (copies.length && !window.SplitText) {
        timeline.to(copies, {
          autoAlpha: 1, y: 0, duration: 0.52,
        }, 0.14);
      }
      if (items.length) {
        timeline.to(items, {
          autoAlpha: 1,
          y: 0,
          duration: itemsDuration,
          stagger: itemsStagger,
        }, itemsStart);
      }
      if (columns.length) {
        timeline.to(columns, {
          autoAlpha: 1,
          x: 0,
          duration: 0.62,
          stagger: 0.1,
        }, 0.3);
      }
      if (feedbackHeadings.length) {
        timeline.to(feedbackHeadings, {
          autoAlpha: 1,
          y: 0,
          duration: 0.42,
          stagger: 0.08,
        }, 0.14);
      }
      if (feedbackCards.length) {
        timeline.to(feedbackCards, {
          autoAlpha: 1,
          x: 0,
          duration: 0.46,
          stagger: 0.08,
        }, 0.3);
      }
      if (mediaItems.length) {
        timeline.to(mediaItems, {
          autoAlpha: 1,
          y: 0,
          duration: 0.58,
          stagger: 0.1,
        }, mediaStart);
      }
    });

    // --- Briefing e atuação em Role ---
    if (roleBrief && roleBriefTitles.length && roleBriefCards.length && roleBriefImages.length) {
      gsap.set(roleBriefTitles, { autoAlpha: 0, y: state.compact ? 20 : 28 });
      roleBriefCards.forEach((card) => {
        const columnIndex = roleBriefColumns.indexOf(card.closest(".role-brief__column"));
        gsap.set(card, {
          autoAlpha: 0,
          x: (columnIndex === 0 ? -1 : 1) * (state.compact ? 24 : 48),
        });
      });
      roleBriefImages.forEach((image, columnIndex) => {
        gsap.set(image, {
          autoAlpha: 0,
          x: (columnIndex === 0 ? -1 : 1) * (state.compact ? 28 : 56),
        });
      });

      const briefTimeline = gsap.timeline({
        defaults: { ease: defaults.ease },
        scrollTrigger: {
          trigger: roleBriefTitles[0],
          start: "top 68%",
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set([...roleBriefTitles, ...roleBriefCards, ...roleBriefImages], {
            clearProps: animatedProperties,
          });
        },
      });

      briefTimeline
        .to(roleBriefTitles, { autoAlpha: 1, y: 0, duration: 0.62 }, 0)
        .to(roleBriefCards, {
          autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.08,
        }, 0.48)
        .to(roleBriefImages, {
          autoAlpha: 1, x: 0, duration: 0.58, stagger: 0.08,
        }, 1.46);
    }

    if (roleActing && roleActingTitle) {
      gsap.set(roleActingTitle, { autoAlpha: 0, y: state.compact ? 20 : 28 });
      gsap.to(roleActingTitle, {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        ease: defaults.ease,
        scrollTrigger: {
          trigger: roleActingTitle,
          start: "top 68%",
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set(roleActingTitle, { clearProps: animatedProperties });
        },
      });

      roleActingExperiences.forEach((experience, index) => {
        const card = experience.querySelector('[data-motion="role-acting-card"]');
        const galleryItems = Array.from(experience.querySelectorAll(
          '[data-motion="role-acting-gallery"] > [data-motion-item]',
        ));
        const experienceMedia = experience.querySelector('[data-motion="role-acting-media"]');
        const mediaTargets = galleryItems.length ? galleryItems : [experienceMedia].filter(Boolean);

        if (!card || !mediaTargets.length) return;

        gsap.set(card, { autoAlpha: 0, x: state.compact ? -24 : -48 });
        if (galleryItems.length) {
          gsap.set(galleryItems, { autoAlpha: 0, y: state.compact ? 18 : 28 });
        } else {
          gsap.set(mediaTargets, { autoAlpha: 0, x: state.compact ? 24 : 48 });
        }

        const experienceTimeline = gsap.timeline({
          defaults: { ease: defaults.ease },
          scrollTrigger: {
            trigger: experience,
            start: index === 0 ? "top 60%" : "top 65%",
            invalidateOnRefresh: true,
            once: true,
          },
          onComplete() {
            gsap.set([card, ...mediaTargets], { clearProps: animatedProperties });
          },
        });

        experienceTimeline.to(card, {
          autoAlpha: 1, x: 0, duration: 0.58,
        }, 0);

        if (galleryItems.length) {
          experienceTimeline.to(galleryItems, {
            autoAlpha: 1,
            y: 0,
            duration: 0.52,
            stagger: 0.08,
          }, 0.1);
        } else {
          experienceTimeline.to(mediaTargets, {
            autoAlpha: 1, x: 0, duration: 0.62,
          }, 0.1);
        }
      });
    }

    // --- Laboratório e eventos ---
    if (lab && labMark && labTitle) {
      const distance = state.compact ? 20 : 28;

      gsap.set([labMark, labTitle], { autoAlpha: 0, y: distance });
      gsap.to([labMark, labTitle], {
        autoAlpha: 1, y: 0, duration: defaults.duration, ease: defaults.ease,
        scrollTrigger: {
          trigger: lab.querySelector(".inovacoes-lab__intro"),
          start: defaults.scrollStart,
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set([labMark, labTitle], { clearProps: animatedProperties });
        },
      });
    }

    if (events && eventStatement && eventArrow && eventPhotos.length) {
      if (!window.SplitText) {
        gsap.set(eventStatement, { autoAlpha: 0, y: state.compact ? 14 : 18 });
      }
      gsap.set(eventArrow, { autoAlpha: 0, "--events-arrow-enter-y": "52px" });

      const photosTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: eventStatement,
          start: "top 65%",
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set([
            eventStatement,
            ...eventPhotos.map(({ element }) => element),
          ], {
            clearProps: animatedProperties,
          });
          gsap.set(eventArrow, { clearProps: "opacity,visibility" });
          eventArrow.style.removeProperty("--events-arrow-enter-y");
        },
      });

      if (!window.SplitText) {
        photosTimeline.to(eventStatement, {
          autoAlpha: 1,
          y: 0,
          duration: 0.6,
          ease: defaults.ease,
        }, 0);
      }

      photosTimeline.to(eventArrow, {
        autoAlpha: 1,
        "--events-arrow-enter-y": "0px",
        duration: 0.7,
        ease: "power2.out",
      }, 0.62);

      eventPhotos.forEach(({ element, side }, index) => {
        photosTimeline.fromTo(element, {
          x: () => getOffscreenX(element, side),
        }, {
          x: 0,
          duration: 0.3,
          ease: "power2.inOut",
        }, 0.68 + (index * 0.14));
      });
    }

    if (events && eventLogosCarousel) {
      const logoTargets = state.desktop ? eventLogoSegments : [eventLogosCarousel];

      gsap.set(logoTargets, { autoAlpha: 0, y: 18 });
      gsap.to(logoTargets, {
        autoAlpha: 1,
        y: 0,
        duration: state.desktop ? 0.5 : defaults.duration,
        ease: defaults.ease,
        stagger: state.desktop ? 0.09 : 0,
        scrollTrigger: {
          trigger: eventLogosCarousel,
          start: "top 75%",
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set(logoTargets, { clearProps: animatedProperties });
        },
      });
    }

    // --- Minhas Finanças XR ---
    if (opening && openingTitle) {
      const openingTargets = [openingTitle, openingCopy, openingTags, ...openingTagItems, openingHeadset]
        .filter(Boolean);

      gsap.set(openingTitle, { autoAlpha: 0, y: state.compact ? 20 : 28 });
      if (openingCopy && !window.SplitText) {
        gsap.set(openingCopy, { autoAlpha: 0, y: state.compact ? 14 : 18 });
      }
      gsap.set(openingTagItems, { opacity: 0, y: state.compact ? 8 : 12 });
      if (openingHeadset) {
        gsap.set(openingHeadset, { autoAlpha: 0, y: state.compact ? 20 : 30 });
      }

      const openingTimeline = gsap.timeline({
        defaults: { ease: defaults.ease },
        scrollTrigger: {
          trigger: openingTitle,
          start: "top 42%",
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set(openingTargets, { clearProps: animatedProperties });
        },
      });

      openingTimeline.to(openingTitle, {
        autoAlpha: 1, y: 0, duration: defaults.duration,
      }, 0);
      if (openingCopy && !window.SplitText) {
        openingTimeline.to(openingCopy, {
          autoAlpha: 1, y: 0, duration: 0.56,
        }, 0.12);
      }
      if (openingTagItems.length) {
        openingTimeline.to(openingTagItems, {
          opacity: 1,
          y: 0,
          duration: 0.34,
          stagger: openingTagItems.length > 1 ? 0.09 : 0,
        }, 0.18);
      }
      if (openingHeadset) {
        openingTimeline.to(openingHeadset, {
          autoAlpha: 1, y: 0, duration: 0.68,
        }, 0.3);
      }
    }

    if (process && processPerson && processCollage) {
      gsap.set(processPerson, { autoAlpha: 0, x: state.compact ? -48 : -90 });
      gsap.set(processCollage, { autoAlpha: 0, x: state.compact ? 48 : 90 });

      const processTimeline = gsap.timeline({
        defaults: { ease: defaults.ease },
        scrollTrigger: {
          trigger: processPerson,
          start: "top 82%",
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set([processPerson, processCollage], { clearProps: animatedProperties });
        },
      });

      processTimeline
        .to(processPerson, { autoAlpha: 1, x: 0, duration: 0.72 }, 0)
        .to(processCollage, { autoAlpha: 1, x: 0, duration: 0.72 }, 0.12);
    }

    if (actingCardsGroup && actingCards.length && models && modelItems.length) {
      gsap.set(actingCards, { autoAlpha: 0, y: state.compact ? 20 : 28 });
      gsap.set(modelItems, { autoAlpha: 0, x: state.compact ? 28 : 48 });

      const actingTimeline = gsap.timeline({
        defaults: { ease: defaults.ease },
        scrollTrigger: {
          trigger: actingCardsGroup,
          start: defaults.scrollStart,
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set([...actingCards, ...modelItems], { clearProps: animatedProperties });
        },
      });

      actingTimeline
        .to(actingCards, {
          autoAlpha: 1,
          y: 0,
          duration: 0.64,
          stagger: 0.12,
        }, 0)
        .call(() => {
          actingCardsGroup.dataset.secondCardRevealed = "true";
          actingCardsGroup.dispatchEvent(new Event("financas-second-card-revealed"));
        }, null, 0.76)
        .to(modelItems, {
          autoAlpha: 1,
          x: 0,
          duration: 0.72,
          stagger: 0.24,
          onStart() {
            models.dataset.motionEntering = "true";
            models.dispatchEvent(new Event("financas-models-entering"));
          },
        }, 0);
    }

    if (carousel && carouselItems.length) {
      gsap.set(carouselItems, { autoAlpha: 0, y: state.compact ? 18 : 26 });
      gsap.to(carouselItems, {
        autoAlpha: 1,
        y: 0,
        duration: 0.64,
        ease: defaults.ease,
        stagger: 0.1,
        scrollTrigger: {
          trigger: carousel,
          start: "top 65%",
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set(carouselItems, { clearProps: animatedProperties });
        },
      });
    }

    if (approved && approvedBackgrounds.length && approvedCover) {
      const approvedScrollTrigger = {
        trigger: approved,
        start: "top 68%",
        invalidateOnRefresh: true,
        once: true,
      };

      const approvedTimeline = gsap.timeline({
        scrollTrigger: approvedScrollTrigger,
        onComplete() {
          gsap.set([...approvedBackgrounds, approvedCover], {
            clearProps: "transform,clip-path",
          });
        },
      });

      approvedBackgrounds.forEach((element, index) => {
        approvedTimeline.fromTo(element, {
          x: () => getOffscreenX(element, element.dataset.motionSide),
        }, {
          x: 0,
          duration: 0.62,
          ease: "power2.out",
        }, index * 0.36);
      });
      approvedTimeline.fromTo(approvedCover, {
        x: () => getOffscreenX(approvedCover, "right"),
      }, {
        x: 0,
        duration: 0.7,
        ease: "power2.out",
      }, ((approvedBackgrounds.length - 1) * 0.36) + 0.68);
    }

    if (finalProduct && finalIntro && finalTrack && finalMedia.length) {
      const [firstMedia, secondMedia] = finalMedia;
      gsap.set(finalIntro, { autoAlpha: 0, y: state.compact ? 20 : 28 });
      gsap.set(finalMedia, { autoAlpha: 0, x: state.compact ? 28 : 48 });

      // O titulo e o primeiro video entram pelo mesmo gatilho da secao fixa.
      const entrance = gsap.timeline({
        scrollTrigger: {
          trigger: finalProduct,
          start: "top 55%",
          invalidateOnRefresh: true,
          once: true,
        },
      });
      entrance.to([finalIntro, firstMedia], {
        autoAlpha: 1,
        x: 0,
        y: 0,
        duration: 0.7,
        ease: defaults.ease,
        onComplete() {
          gsap.set([finalIntro, firstMedia], { clearProps: animatedProperties });
        },
      });

      // O segundo video so aparece quando sua propria moldura chega ao viewport.
      const secondEntrance = secondMedia && gsap.to(secondMedia, {
        autoAlpha: 1,
        x: 0,
        duration: 0.7,
        ease: defaults.ease,
        paused: state.desktop,
        scrollTrigger: state.desktop ? undefined : {
          trigger: secondMedia,
          start: "top 75%",
          invalidateOnRefresh: true,
          once: true,
        },
        onComplete() {
          gsap.set(secondMedia, { clearProps: animatedProperties });
        },
      });

      if (state.desktop) {
        const sticky = finalProduct.querySelector(".financas-final-product__sticky");
        const getStickyTop = () => Number.parseFloat(getComputedStyle(sticky).top) || 0;
        const getAvailableScroll = () => Math.max(
          1,
          finalProduct.offsetHeight - sticky.offsetHeight,
        );
        const getTrackShift = () => {
          const gap = Number.parseFloat(getComputedStyle(finalTrack).rowGap) || 0;
          return firstMedia.offsetHeight + gap;
        };
        const revealSecondWhenVisible = () => {
          if (!secondEntrance || secondEntrance.progress() > 0) return;
          if (finalProduct.getBoundingClientRect().top > getStickyTop()) return;
          const bounds = secondMedia.getBoundingClientRect();
          if (bounds.top <= window.innerHeight * 0.75 && bounds.bottom > 0) {
            secondEntrance.play();
          }
        };

        gsap.to(finalTrack, {
          y: () => -getTrackShift(),
          ease: "none",
          onUpdate: revealSecondWhenVisible,
          scrollTrigger: {
            trigger: finalProduct,
            start: () => `top ${getStickyTop()}px`,
            end: () => `+=${getAvailableScroll()}`,
            scrub: true,
            invalidateOnRefresh: true,
            onRefresh: revealSecondWhenVisible,
          },
        });
      }
    }
  });
}());
