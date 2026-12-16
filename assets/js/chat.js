(function () {
  const widget = document.getElementById("chat-widget");
  const configEl = document.getElementById("chat-config");
  if (!widget || !configEl) return;

  let config;
  try {
    config = JSON.parse(configEl.textContent);
  } catch (e) {
    return;
  }

  const launcher = document.getElementById("chat-launcher");
  const panel = document.getElementById("chat-panel");
  const closeBtn = document.getElementById("chat-close");
  const messages = document.getElementById("chat-messages");
  const form = document.getElementById("chat-form");
  const input = document.getElementById("chat-input");
  const quick = document.getElementById("chat-quick");
  const bookUrl = config.bookUrl || widget.getAttribute("data-book-url");

  let opened = false;

  function escapeHtml(text) {
    const d = document.createElement("div");
    d.textContent = text;
    return d.innerHTML;
  }

  function addMessage(text, who) {
    const div = document.createElement("div");
    div.className = `chat-msg chat-msg--${who}`;
    div.innerHTML = `<p>${escapeHtml(text)}</p>`;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  function addBookCta() {
    const wrap = document.createElement("div");
    wrap.className = "chat-msg chat-msg--bot chat-msg--cta";
    wrap.innerHTML = `<a class="btn btn-primary chat-book-btn" href="${escapeHtml(bookUrl)}" target="_blank" rel="noopener">${escapeHtml(config.bookCta)}</a>`;
    messages.appendChild(wrap);
    messages.scrollTop = messages.scrollHeight;
  }

  function findAnswer(text) {
    const q = text.toLowerCase().trim();
    if (!q) return null;
    let best = null;
    let bestScore = 0;
    (config.quick || []).forEach((item) => {
      let score = 0;
      (item.keywords || []).forEach((kw) => {
        if (q.includes(kw.toLowerCase())) score += 2;
      });
      if (item.label && q.includes(item.label.toLowerCase().slice(0, 12))) score += 1;
      if (score > bestScore) {
        bestScore = score;
        best = item.answer;
      }
    });
    return bestScore > 0 ? best : null;
  }

  function respond(userText) {
    addMessage(userText, "user");
    const answer = findAnswer(userText) || config.fallback;
    window.setTimeout(() => {
      addMessage(answer, "bot");
      addBookCta();
    }, 400);
  }

  function openChat() {
    panel.hidden = false;
    launcher.setAttribute("aria-expanded", "true");
    if (!opened) {
      opened = true;
      addMessage(config.greeting, "bot");
    }
    input.focus();
  }

  function closeChat() {
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  }

  launcher?.addEventListener("click", () => {
    if (panel.hidden) openChat();
    else closeChat();
  });

  closeBtn?.addEventListener("click", closeChat);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) closeChat();
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    respond(text);
  });

  quick?.querySelectorAll("[data-chat-question]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const label = btn.getAttribute("data-chat-question") || btn.textContent || "";
      const item = (config.quick || []).find((i) => i.label === label);
      if (panel.hidden) openChat();
      addMessage(label, "user");
      window.setTimeout(() => {
        addMessage(item?.answer || config.fallback, "bot");
        addBookCta();
      }, 400);
    });
  });
})();