(function () {
  const supportedLanguages = ["hr", "en"];
  const translations = {};
  let currentLanguage = "hr";

  function getValue(object, path) {
    return path.split(".").reduce((value, part) => value && value[part], object);
  }

  function getThemeImageSource(source) {
    if (typeof source === "string") return source;
    if (!source || typeof source !== "object") return "";

    const theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    return source[theme] || source.light || "";
  }

  function updateIllustrationSources(data) {
    document.querySelectorAll("[data-i18n-src]").forEach((element) => {
      const source = getThemeImageSource(getValue(data, element.dataset.i18nSrc));
      if (source) element.src = source;
    });
  }

  async function loadTranslations(language) {
    if (translations[language]) return translations[language];

    const response = await fetch(`content/${language}.json`);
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

    document.querySelectorAll("[data-language]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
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
      try { localStorage.setItem("bitlab-language", language); } catch { /* Storage may be disabled. */ }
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
      let savedLanguage = "hr";
      try {
        const preference = localStorage.getItem("bitlab-language");
        if (supportedLanguages.includes(preference)) savedLanguage = preference;
      } catch { /* Croatian remains the default if storage is unavailable. */ }

      if (savedLanguage !== "hr" && !(await setLanguage(savedLanguage))) await setLanguage("hr");
      else if (savedLanguage === "hr") await setLanguage("hr");
    },
    setLanguage,
    refreshThemeImages: function () {
      const data = translations[currentLanguage];
      if (data) updateIllustrationSources(data);
    },
    getCurrentLanguage: () => currentLanguage
  };
})();
