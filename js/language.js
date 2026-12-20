(function () {
  const supportedLanguages = ["hr", "en"];
  const translations = {};
  let currentLanguage = "hr";

  function getValue(object, path) {
    return path.split(".").reduce((value, part) => value && value[part], object);
  }

  function getSiteRootUrl() {
    return new URL(document.documentElement.dataset.siteRoot || "./", window.location.href);
  }

  function getSiteUrl(path) {
    return new URL(path, getSiteRootUrl()).href;
  }

  function getThemeImageSource(source) {
    if (typeof source === "string") return source;
    if (!source || typeof source !== "object") return "";

    const theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    const path = source[theme] || source.light || "";
    return path ? getSiteUrl(path) : "";
  }

  function updateIllustrationSources(data) {
    document.querySelectorAll("[data-i18n-src]").forEach((element) => {
      const source = getThemeImageSource(getValue(data, element.dataset.i18nSrc));
      if (source) element.src = source;
    });
  }

  function updateHreflangLinks() {
    document.querySelectorAll("link[data-site-hreflang]").forEach((link) => {
      const path = link.dataset.siteHreflang === "en" ? "en/" : "./";
      link.href = getSiteUrl(path);
    });
  }

  async function loadTranslations(language) {
    if (translations[language]) return translations[language];

    const response = await fetch(getSiteUrl(`content/${language}.json`));
    if (!response.ok) throw new Error("Translation file could not be loaded.");
    const data = await response.json();
    if (!data || typeof data !== "object") throw new Error("Translation file is invalid.");
    translations[language] = data;
    return data;
  }

  function renderServices(items) {
    const container = document.querySelector('[data-render="services"]');
    if (!container) return;
    container.replaceChildren();

    items.forEach((service) => {
      const article = document.createElement("article");
      article.className = "service-card";
      const heading = document.createElement("h3");
      heading.textContent = service.title;
      const description = document.createElement("p");
      description.textContent = service.description;
      const examples = document.createElement("ul");
      service.examples.forEach((example) => {
        const item = document.createElement("li");
        item.textContent = example;
        examples.append(item);
      });
      article.append(heading, description, examples);
      container.append(article);
    });
  }

  function renderSimpleList(selector, items) {
    const container = document.querySelector(selector);
    if (!container) return;
    container.replaceChildren();
    items.forEach((text) => {
      const item = document.createElement("li");
      item.textContent = text;
      container.append(item);
    });
  }

  function renderProcess(steps) {
    const container = document.querySelector('[data-render="process"]');
    if (!container) return;
    container.replaceChildren();
    steps.forEach((step) => {
      const item = document.createElement("li");
      const heading = document.createElement("h3");
      heading.textContent = step.title;
      const description = document.createElement("p");
      description.textContent = step.description;
      item.append(heading, description);
      container.append(item);
    });
  }

  function applyTranslations(language, data) {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = getValue(data, element.dataset.i18n);
      if (typeof value === "string") element.textContent = value;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      const value = getValue(data, element.dataset.i18nPlaceholder);
      if (typeof value === "string") element.placeholder = value;
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      const value = getValue(data, element.dataset.i18nAriaLabel);
      if (typeof value === "string") element.setAttribute("aria-label", value);
    });
    document.querySelectorAll("[data-i18n-content]").forEach((element) => {
      const value = getValue(data, element.dataset.i18nContent);
      if (typeof value === "string") element.setAttribute("content", value);
    });
    document.querySelectorAll("[data-i18n-src]").forEach((element) => {
      const source = getThemeImageSource(getValue(data, element.dataset.i18nSrc));
      const altText = getValue(data, element.dataset.i18nAlt);
      if (source) element.src = source;
      if (typeof altText === "string") element.alt = altText;
    });

    renderServices(data.services.items);
    renderSimpleList('[data-render="values"]', data.about.values);
    renderProcess(data.process.steps);
    currentLanguage = language;

    document.querySelectorAll("[data-language]").forEach((link) => {
      if (link.dataset.language === language) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    document.dispatchEvent(new CustomEvent("languagechange", { detail: { language, data } }));
  }

  async function setLanguage(language) {
    const status = document.getElementById("page-status");
    if (!supportedLanguages.includes(language)) {
      if (status) status.textContent = translations[currentLanguage]?.errors.languageUnavailable || "The selected language is unavailable.";
      return false;
    }

    try {
      const data = await loadTranslations(language);
      applyTranslations(language, data);
      if (status) status.textContent = "";
      return true;
    } catch {
      if (language !== "hr" && translations.hr) {
        applyTranslations("hr", translations.hr);
        if (status) status.textContent = translations.hr.errors.languageUnavailable;
      } else if (status) {
        status.textContent = translations.hr?.errors.contentUnavailable || "Page content could not be loaded. Please try again later.";
      }
      return false;
    }
  }

  window.BITLAB_LANGUAGE = {
    initialize: async function () {
      updateHreflangLinks();
      const pageLanguage = document.documentElement.lang;
      await setLanguage(supportedLanguages.includes(pageLanguage) ? pageLanguage : "hr");
    },
    setLanguage,
    refreshThemeImages: function () {
      const data = translations[currentLanguage];
      if (data) updateIllustrationSources(data);
    },
    getCurrentLanguage: () => currentLanguage
  };
})();
