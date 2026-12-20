(function () {
  const themeStorageKey = "bitlab-theme";

  function applyTheme(theme) {
    const selectedTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = selectedTheme;

    const mascot = document.querySelector(".site-mascot");
    const mascotSource = selectedTheme === "dark" ? mascot?.dataset.themeDarkSrc : mascot?.dataset.themeLightSrc;
    if (mascotSource) mascot.src = mascotSource;
    window.BITLAB_LANGUAGE?.refreshThemeImages();

    const toggle = document.getElementById("theme-toggle");
    if (toggle) toggle.setAttribute("aria-pressed", String(selectedTheme === "dark"));
  }

  function initializeTheme() {
    const toggle = document.getElementById("theme-toggle");
    let theme = window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";

    try {
      const savedTheme = localStorage.getItem(themeStorageKey);
      if (savedTheme === "light" || savedTheme === "dark") theme = savedTheme;
    } catch { /* The system preference remains available when storage is disabled. */ }

    applyTheme(theme);
    if (!toggle) return;

    toggle.addEventListener("click", () => {
      const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      try { localStorage.setItem(themeStorageKey, nextTheme); } catch { /* The current page still changes when storage is disabled. */ }
    });
    toggle.hidden = false;
  }

  function initializeNavigation() {
    const toggle = document.getElementById("navigation-toggle");
    const navigation = document.getElementById("primary-navigation");
    if (!toggle || !navigation) return;

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        toggle.setAttribute("aria-expanded", "false");
        navigation.classList.remove("is-open");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        toggle.setAttribute("aria-expanded", "false");
        navigation.classList.remove("is-open");
        toggle.focus();
      }
    });
  }

  function configureContact() {
    const email = window.BITLAB_CONFIG?.contactEmail?.trim() || "";
    const link = document.getElementById("contact-email");
    const unavailable = document.getElementById("contact-unavailable");
    if (!link || !unavailable) return;

    if (email) {
      link.href = `mailto:${email}`;
      link.hidden = false;
      unavailable.hidden = true;
    } else {
      link.hidden = true;
      unavailable.hidden = false;
    }
  }

  document.addEventListener("DOMContentLoaded", async () => {
    initializeTheme();
    initializeNavigation();
    window.BITLAB_CHATBOT.initialize();
    configureContact();
    document.getElementById("current-year").textContent = String(new Date().getFullYear());

    document.querySelectorAll("[data-language]").forEach((button) => {
      button.addEventListener("click", () => window.BITLAB_LANGUAGE.setLanguage(button.dataset.language));
    });
    await window.BITLAB_LANGUAGE.initialize();
  });
})();
