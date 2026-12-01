(function () {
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
