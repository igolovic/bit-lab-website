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
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(selectedTheme === "dark"));
      const croatian = document.documentElement.lang === "hr";
      const targetTheme = selectedTheme === "dark" ? "light" : "dark";
      const label = croatian
        ? (targetTheme === "dark" ? "Uključi tamnu temu" : "Uključi svijetlu temu")
        : (targetTheme === "dark" ? "Turn on dark theme" : "Turn on light theme");
      toggle.setAttribute("aria-label", label);
      toggle.dataset.tooltip = label;
    }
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

  function configureContact() {
    const email = window.BITLAB_CONFIG?.contactEmail?.trim() || "";
    const link = document.getElementById("contact-email");
    const emailRow = document.getElementById("contact-email-row");
    const unavailable = document.getElementById("contact-unavailable");
    if (!link || !emailRow || !unavailable) return;

    if (email) {
      link.href = `mailto:${email}`;
      link.textContent = email;
      emailRow.hidden = false;
      unavailable.hidden = true;
    } else {
      link.removeAttribute("href");
      link.textContent = "";
      emailRow.hidden = true;
      unavailable.hidden = false;
    }
  }

  function initializeMascotTooltip() {
    const frame = document.querySelector(".about-mascot-frame");
    const trigger = frame?.querySelector(".about-mascot-trigger");
    if (!frame || !trigger) return;

    let hideTimer;
    trigger.addEventListener("click", () => {
      // Touch devices have no hover, so show the tooltip briefly after a tap.
      if (window.matchMedia?.("(hover: hover) and (pointer: fine)").matches) return;

      window.clearTimeout(hideTimer);
      frame.dataset.purrActive = "true";
      hideTimer = window.setTimeout(() => {
        delete frame.dataset.purrActive;
      }, 2000);
    });
  }

  document.addEventListener("DOMContentLoaded", async () => {
    initializeTheme();
    window.BITLAB_CHATBOT.initialize();
    configureContact();
    initializeMascotTooltip();
    document.getElementById("current-year").textContent = String(new Date().getFullYear());

    await window.BITLAB_LANGUAGE.initialize();
  });
})();
