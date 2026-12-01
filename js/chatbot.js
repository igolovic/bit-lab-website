(function () {
  let isSending = false;
  let currentErrorKey = "";

  function addMessage(role, message) {
    const list = document.getElementById("chat-messages");
    const data = window.BITLAB_CURRENT_TRANSLATIONS || {};
    const item = document.createElement("li");
    item.className = "chat-message";
    const speaker = document.createElement("strong");
    speaker.dataset.chatSpeaker = role;
    speaker.textContent = `${data.chatbot?.[`${role}Label`] || role}:`;
    const text = document.createElement("span");
    text.textContent = message;
    item.append(speaker, text);
    list.append(item);
    item.scrollIntoView({ block: "nearest" });
  }

  async function requestAssistantResponse(message, backendUrl) {
    if (!backendUrl) throw new Error("unavailable");

    const response = await fetch(backendUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });
    if (!response.ok) throw new Error("unavailable");

    const result = await response.json();
    if (!result || typeof result.reply !== "string") throw new Error("unavailable");
    return result.reply;
  }

  function initialize() {
    const form = document.getElementById("chat-form");
    if (!form) return;

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (isSending) return;

      const input = document.getElementById("chat-input");
      const sendButton = document.getElementById("chat-send");
      const loading = document.getElementById("chat-loading");
      const error = document.getElementById("chat-error");
      const message = input.value.trim();
      const languageData = window.BITLAB_CURRENT_TRANSLATIONS || {};

      error.hidden = true;
      currentErrorKey = "";
      if (!message) {
        currentErrorKey = "emptyMessage";
        error.textContent = languageData.chatbot?.[currentErrorKey] || "Type a message before sending.";
        error.hidden = false;
        input.focus();
        return;
      }

      addMessage("user", message);
      input.value = "";
      isSending = true;
      sendButton.disabled = true;
      input.disabled = true;
      loading.hidden = false;

      try {
        const backendUrl = window.BITLAB_CONFIG?.chatbotBackendUrl?.trim() || "";
        const reply = await requestAssistantResponse(message, backendUrl);
        addMessage("assistant", reply);
      } catch {
        currentErrorKey = "unavailable";
        error.textContent = languageData.chatbot?.unavailable || "The assistant demonstration is not available yet.";
        error.hidden = false;
      } finally {
        loading.hidden = true;
        sendButton.disabled = false;
        input.disabled = false;
        isSending = false;
        input.focus();
      }
    });

    document.addEventListener("languagechange", (event) => {
      window.BITLAB_CURRENT_TRANSLATIONS = event.detail.data;
      const data = event.detail.data;
      document.querySelectorAll("[data-chat-speaker]").forEach((speaker) => {
        const role = speaker.dataset.chatSpeaker;
        speaker.textContent = `${data.chatbot?.[`${role}Label`] || role}:`;
      });

      const error = document.getElementById("chat-error");
      if (currentErrorKey && !error.hidden) {
        error.textContent = data.chatbot?.[currentErrorKey] || "";
      }
    });
  }

  window.BITLAB_CHATBOT = { initialize };
})();
