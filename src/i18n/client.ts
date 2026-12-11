import type { Lang } from "../data/projects";

const LANG_STORAGE_KEY = "portfolio-lang";

export function applyLanguage(lang: Lang) {
  document.documentElement.lang = lang;

  const titleAttr = lang === "en" ? "data-page-title-en" : "data-page-title-es";
  const nextTitle = document.body.getAttribute(titleAttr);
  if (nextTitle) {
    document.title = nextTitle;
  }

  const descAttr = lang === "en" ? "data-page-desc-en" : "data-page-desc-es";
  const nextDesc = document.body.getAttribute(descAttr);
  const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (nextDesc && metaDesc) {
    metaDesc.content = nextDesc;
  }

  document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((element) => {
    const value = element.dataset[lang];
    if (value !== undefined) {
      element.textContent = value;
    }
  });

  document.querySelectorAll<HTMLElement>("[data-aria-es][data-aria-en]").forEach((element) => {
    const value = element.getAttribute(`data-aria-${lang}`);
    if (value !== null) {
      element.setAttribute("aria-label", value);
    }
  });

  document.querySelectorAll<HTMLElement>("[data-title-es][data-title-en]").forEach((element) => {
    const value = element.getAttribute(`data-title-${lang}`);
    if (value !== null) {
      element.setAttribute("title", value);
    }
  });

  document.querySelectorAll<HTMLElement>("[data-tooltip-es][data-tooltip-en]").forEach((element) => {
    const value = element.getAttribute(`data-tooltip-${lang}`);
    if (value !== null) {
      element.setAttribute("data-tooltip", value);
    }
  });

  document.querySelectorAll<HTMLElement>("[data-alt-es][data-alt-en]").forEach((element) => {
    const value = element.getAttribute(`data-alt-${lang}`);
    if (value !== null) {
      element.setAttribute("alt", value);
    }
  });

  document.querySelectorAll<HTMLAnchorElement>("[data-href-es][data-href-en]").forEach((link) => {
    const value = link.getAttribute(`data-href-${lang}`);
    if (value !== null) {
      link.setAttribute("href", value);
    }
  });

  document.querySelectorAll<HTMLAnchorElement>("[data-download-es][data-download-en]").forEach((link) => {
    const value = link.getAttribute(`data-download-${lang}`);
    if (value !== null) {
      link.setAttribute("download", value);
    }
  });

  const languageSwitch = document.querySelector<HTMLAnchorElement>("[data-language-switch]");
  if (languageSwitch) {
    languageSwitch.setAttribute("data-active-lang", lang);

    const esOption = languageSwitch.querySelector<HTMLElement>('[data-lang-option="es"]');
    const enOption = languageSwitch.querySelector<HTMLElement>('[data-lang-option="en"]');

    if (esOption && enOption) {
      esOption.className = `relative z-10 inline-flex h-7 w-8 items-center justify-center rounded-full transition-colors duration-200 ${
        lang === "es" ? "text-amber font-semibold" : "text-slate-400"
      }`;
      enOption.className = `relative z-10 inline-flex h-7 w-8 items-center justify-center rounded-full transition-colors duration-200 ${
        lang === "en" ? "text-amber font-semibold" : "text-slate-400"
      }`;
    }

    if (lang === "en") {
      const enAria = languageSwitch.getAttribute("data-aria-switch-en") || "Switch to Spanish";
      languageSwitch.setAttribute("aria-label", enAria);
      const esHref = languageSwitch.getAttribute("data-switch-es");
      if (esHref) languageSwitch.setAttribute("href", esHref);
    } else {
      const esAria = languageSwitch.getAttribute("data-aria-switch-es") || "Cambiar a inglés";
      languageSwitch.setAttribute("aria-label", esAria);
      const enHref = languageSwitch.getAttribute("data-switch-en");
      if (enHref) languageSwitch.setAttribute("href", enHref);
    }
  }

  window.dispatchEvent(new CustomEvent("portfolio:languagechange", { detail: { lang } }));
}

export function setupLanguageSwitcher() {
  const languageSwitch = document.querySelector<HTMLAnchorElement>("[data-language-switch]");
  if (!languageSwitch) return;

  const pathIsEn = window.location.pathname.startsWith("/en");
  let savedLang: Lang | null = null;
  try {
    const raw = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (raw === "es" || raw === "en") savedLang = raw;
  } catch {
    savedLang = null;
  }

  const preserveUrlOnInit = languageSwitch.getAttribute("data-preserve-url") === "true";
  const initialLang: Lang = pathIsEn ? "en" : savedLang === "en" ? "en" : "es";

  if (document.documentElement.lang !== initialLang) {
    applyLanguage(initialLang);
    if (initialLang === "en" && !pathIsEn && !preserveUrlOnInit) {
      const enUrl = languageSwitch.getAttribute("data-switch-en") || "/en/";
      window.history.replaceState({ lang: "en" }, "", enUrl + window.location.search + window.location.hash);
    }
  }

  let isSwitching = false;

  const runSmoothSwitch = (targetLang: Lang, updateHistory = true, persist = true) => {
    if (persist) {
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, targetLang);
      } catch {
        // Ignore storage errors in restricted environments
      }
    }

    const preserveUrl = languageSwitch.getAttribute("data-preserve-url") === "true";
    const targetUrl =
      targetLang === "en"
        ? languageSwitch.getAttribute("data-switch-en") || "/en/"
        : languageSwitch.getAttribute("data-switch-es") || "/";

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      applyLanguage(targetLang);
      if (updateHistory && !preserveUrl && window.location.pathname !== targetUrl) {
        window.history.pushState(
          { lang: targetLang },
          "",
          targetUrl + window.location.search + window.location.hash,
        );
      }
      return;
    }

    isSwitching = true;
    languageSwitch.setAttribute("data-active-lang", targetLang);
    document.body.classList.add("language-switching");

    window.setTimeout(() => {
      applyLanguage(targetLang);
      if (updateHistory && !preserveUrl && window.location.pathname !== targetUrl) {
        window.history.pushState(
          { lang: targetLang },
          "",
          targetUrl + window.location.search + window.location.hash,
        );
      }
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.body.classList.remove("language-switching");
          window.setTimeout(() => {
            isSwitching = false;
          }, 220);
        });
      });
    }, 160);
  };

  languageSwitch.addEventListener("click", (event) => {
    event.preventDefault();
    if (isSwitching) return;

    const currentLang: Lang = document.documentElement.lang === "en" ? "en" : "es";
    const clickedOption = (event.target as HTMLElement | null)
      ?.closest<HTMLElement>("[data-lang-option]")
      ?.dataset.langOption as Lang | undefined;

    if (clickedOption && clickedOption === currentLang) {
      return;
    }

    const targetLang: Lang = clickedOption || (currentLang === "en" ? "es" : "en");
    runSmoothSwitch(targetLang, true, true);
  });

  window.addEventListener("popstate", () => {
    const nextLang: Lang = window.location.pathname.startsWith("/en") ? "en" : "es";
    if (document.documentElement.lang !== nextLang) {
      runSmoothSwitch(nextLang, false, false);
    }
  });
}
