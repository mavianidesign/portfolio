// Navegação, idioma, relógios e retorno aos projetos; usado em todas as páginas.
// --- Idioma e menu compartilhado ---
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const menuBackdrop = document.querySelector(".menu-backdrop");
const isEnglish = document.documentElement.lang.toLowerCase().startsWith("en");
const languageSwitcher = document.querySelector(".language-switcher");
const hoverLanguageSwitcher = window.matchMedia("(hover: hover) and (pointer: fine)");
let languageOpenedByHover = false;
languageSwitcher?.addEventListener("pointerenter", () => {
  if (hoverLanguageSwitcher.matches && !languageSwitcher.open) {
    languageSwitcher.open = true;
    languageOpenedByHover = true;
  }
});
languageSwitcher?.addEventListener("pointerleave", () => {
  if (hoverLanguageSwitcher.matches && !languageSwitcher.matches(":focus-within")) {
    languageSwitcher.open = false;
    languageOpenedByHover = false;
  }
});
languageSwitcher?.querySelector("summary")?.addEventListener("click", (event) => {
  if (languageOpenedByHover) {
    event.preventDefault();
    languageOpenedByHover = false;
  }
});
languageSwitcher?.addEventListener("toggle", () => {
  if (!languageSwitcher.open) languageOpenedByHover = false;
});
languageSwitcher?.addEventListener("click", (event) => {
  const link = event.target instanceof Element && event.target.closest("a[href]");
  if (!link || !location.hash) return;
  link.hash = location.hash;
});
document.addEventListener("click", (event) => {
  if (languageSwitcher?.open && !languageSwitcher.contains(event.target)) {
    languageSwitcher.open = false;
    languageOpenedByHover = false;
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && languageSwitcher?.open) {
    languageSwitcher.open = false;
    languageOpenedByHover = false;
    languageSwitcher.querySelector("summary")?.focus();
  }
});
const mobileMenu = window.matchMedia("(max-width: 640px)");
const setMenuOpen = (open, { returnFocus = false } = {}) => {
  if (!menuToggle) return;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open
    ? (isEnglish ? "Close menu" : "Fechar menu")
    : (isEnglish ? "Open menu" : "Abrir menu"));
  siteNav?.classList.toggle("is-open", open);
  menuBackdrop?.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
  if (returnFocus) menuToggle.focus({ preventScroll: true });
};

menuToggle?.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

menuBackdrop?.addEventListener("click", () => setMenuOpen(false, { returnFocus: true }));
mobileMenu.addEventListener("change", () => setMenuOpen(false));

// O fechamento aguarda a transição antes de seguir para âncoras do menu mobile.
siteNav?.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;

  if (mobileMenu.matches && menuToggle?.getAttribute("aria-expanded") === "true" && link.hash) {
    event.preventDefault();
    setMenuOpen(false);
    const closeDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 180;
    window.setTimeout(() => {
      if (window.location.hash === link.hash) {
        document.querySelector(link.hash)?.scrollIntoView();
      } else {
        window.location.hash = link.hash;
      }
    }, closeDuration);
  } else {
    setMenuOpen(false);
  }
  setActiveNavigationLink(link);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle?.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false, { returnFocus: true });
  }
  if (event.key !== "Tab" || menuToggle?.getAttribute("aria-expanded") !== "true") return;
  const links = [...(siteNav?.querySelectorAll("a") ?? [])];
  const first = menuToggle;
  const last = links.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last?.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

// --- Link ativo da navegação da home ---
const navigationLinks = [...(siteNav?.querySelectorAll('a[href^="#"]') ?? [])];
const navigationSections = navigationLinks
  .map((link) => ({ link, section: document.querySelector(link.getAttribute("href")) }))
  .filter(({ section }) => section);

const setActiveNavigationLink = (activeLink) => {
  navigationLinks.forEach((link) => {
    if (link === activeLink) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
};

const updateActiveNavigationLink = () => {
  const headerHeight = document.querySelector(".site-header")?.offsetHeight ?? 0;
  // O link ativo acompanha a última seção que cruzou o cabeçalho fixo.
  const activeSection = navigationSections
    .filter(({ section }) => section.getBoundingClientRect().top <= headerHeight)
    .at(-1);

  setActiveNavigationLink(activeSection?.link);
};

if (navigationSections.length) {
  let navigationUpdateQueued = false;
  const requestNavigationUpdate = () => {
    if (navigationUpdateQueued) return;
    navigationUpdateQueued = true;
    window.requestAnimationFrame(() => {
      updateActiveNavigationLink();
      navigationUpdateQueued = false;
    });
  };

  window.addEventListener("scroll", requestNavigationUpdate, { passive: true });
  window.addEventListener("resize", requestNavigationUpdate);
  window.addEventListener("hashchange", requestNavigationUpdate);
  requestNavigationUpdate();
}

// --- Horários localizados do rodapé ---
const localTime = document.querySelector("[data-local-time]");
const brasiliaTime = document.querySelector("[data-brasilia-time]");
const timeFormatter = (timeZone) => new Intl.DateTimeFormat(isEnglish ? "en-US" : "pt-BR", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  hourCycle: "h23",
  timeZone
});
const renderTime = (element, timeZone) => {
  if (!element) return;
  const parts = timeFormatter(timeZone).formatToParts(new Date());
  const hour = parts.find(({ type }) => type === "hour")?.value;
  const minute = parts.find(({ type }) => type === "minute")?.value;
  if (!hour || !minute) return;

  const separator = document.createElement("span");
  separator.className = "time-info__separator";
  separator.setAttribute("aria-hidden", "true");
  separator.textContent = ":";
  element.replaceChildren(`[${hour}`, separator, `${minute}]`);
  element.setAttribute("aria-label", `${hour}:${minute}`);
};
const updateTime = () => {
  renderTime(localTime);
  renderTime(brasiliaTime, "America/Sao_Paulo");
};
updateTime();
window.setInterval(updateTime, 60_000);

// --- Restauração da posição da home após visitar um case ---
// A volta de um case usa a posição e o card da home selecionados nesta aba.
const homeReturnKey = "portfolio:home-project-return";
const homeProjectCards = [...document.querySelectorAll('[data-motion-group="home-projects"] > .project-card')];
const normalizeHomePath = (path) => path.replace(/(?:^|\/)index\.html$/, "/");
const readHomeReturn = () => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(homeReturnKey));
    return saved && typeof saved.homePath === "string"
      && typeof saved.projectPath === "string"
      && Number.isInteger(saved.cardIndex) && Number.isFinite(saved.cardTop)
      && Number.isFinite(saved.scrollY) ? saved : null;
  } catch {
    return null;
  }
};
const clearHomeReturn = () => {
  try { sessionStorage.removeItem(homeReturnKey); } catch { /* Armazenamento indisponivel. */ }
};

if (homeProjectCards.length) {
  const matchesHome = (saved) => saved
    && normalizeHomePath(saved.homePath) === normalizeHomePath(location.pathname)
    && saved.cardIndex >= 0 && saved.cardIndex < homeProjectCards.length;
  const restoreHome = (saved) => {
    const card = homeProjectCards[saved.cardIndex];
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    const targetY = card.getBoundingClientRect().top + window.scrollY - saved.cardTop;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, Number.isFinite(targetY) ? targetY : saved.scrollY);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      window.portfolioMotion?.ScrollTrigger.refresh();
      root.style.scrollBehavior = previousBehavior;
      clearHomeReturn();
    }));
  };

  document.querySelector('[data-motion-group="home-projects"]')?.addEventListener("click", (event) => {
    const link = event.target instanceof Element && event.target.closest("a.project-button");
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey
      || event.altKey || link.target === "_blank") return;
    const card = link.closest(".project-card");
    try {
      sessionStorage.setItem(homeReturnKey, JSON.stringify({
        homePath: location.pathname,
        projectPath: new URL(link.href).pathname,
        cardIndex: homeProjectCards.indexOf(card),
        cardTop: card.getBoundingClientRect().top,
        scrollY: window.scrollY,
      }));
    } catch { /* A navegacao continua normalmente sem armazenamento. */ }
  });

  const savedReturn = readHomeReturn();
  if (matchesHome(savedReturn)) {
    window.portfolioHomeReturn = savedReturn;
    window.portfolioMotion?.whenReady(() => restoreHome(savedReturn));
  }
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    const saved = readHomeReturn();
    if (!matchesHome(saved)) return;
    window.portfolioHomeReturn = saved;
    restoreHome(saved);
  });
} else {
  const backLink = document.querySelector(".back-link");
  backLink?.addEventListener("click", (event) => {
    const saved = readHomeReturn();
    if (!saved || saved.projectPath !== location.pathname) return;
    event.preventDefault();
    const previousPage = document.referrer && new URL(document.referrer);
    if (previousPage && previousPage.origin === location.origin
      && normalizeHomePath(previousPage.pathname) === normalizeHomePath(saved.homePath)
      && history.length > 1) {
      history.back();
    } else {
      location.assign(backLink.href.split("#")[0]);
    }
  });
}
