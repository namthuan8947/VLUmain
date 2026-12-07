const TOOLS = [
  {
    id: "dental-chart",
    shortcut: "1",
    title: "App Sơ đồ răng",
    url: "https://namthuan8947.github.io/dentalChart/",
    displayUrl: "namthuan8947.github.io/dentalChart",
    icon: "tooth",
  },
  {
    id: "farrar-diagram",
    shortcut: "2",
    title: "App Sơ đồ Farrar",
    url: "https://namthuan8947.github.io/FarrarDiagram/",
    displayUrl: "namthuan8947.github.io/FarrarDiagram",
    icon: "chart",
  },
  {
    id: "navigation-vlu",
    shortcut: "3",
    title: "Map đến Khoa RHM VLU",
    url: "https://namthuan8947.github.io/navigationVLU/",
    displayUrl: "namthuan8947.github.io/navigationVLU",
    icon: "map",
  },
];

const STORAGE_KEY_NEW_TAB = "vlumain_open_new_tab";

const listEl = document.getElementById("tools-list");
const newTabToggle = document.getElementById("new-tab-toggle");
const toastEl = document.getElementById("toast");

let openInNewTab = loadNewTabPreference();
let toastTimer = null;

function loadNewTabPreference() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_NEW_TAB);
    return saved === null ? true : saved === "true";
  } catch {
    return true;
  }
}

function saveNewTabPreference(value) {
  try {
    localStorage.setItem(STORAGE_KEY_NEW_TAB, String(value));
  } catch {
    // Ignore storage errors
  }
}

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("is-visible");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("is-visible");
  }, 2000);
}

function renderIcon(type) {
  if (type === "tooth") {
    return `
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M8.5 4.5c-2.2 0-4 1.9-4 4.5 0 2.8 1.2 5 1.9 7.8.4 1.7.9 3.2 2 3.2 1 0 1.4-1.3 1.9-2.8.4-1.1.8-1.8 1.7-1.8s1.3.7 1.7 1.8c.5 1.5.9 2.8 1.9 2.8 1.1 0 1.6-1.5 2-3.2.7-2.8 1.9-5 1.9-7.8 0-2.6-1.8-4.5-4-4.5-1.5 0-2.5.7-3.5 1.3-1-.6-2-1.3-3.5-1.3Z" />
      </svg>
    `;
  }

  if (type === "chart") {
    return `
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 3v18h18" />
        <path d="M7 15c2.5-4 5-6 8-4s4-3 5-5" />
      </svg>
    `;
  }

  return `
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 21s-6-5.6-6-10.5a6 6 0 1 1 12 0C18 15.4 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.2" />
    </svg>
  `;
}

function renderList() {
  const targetAttr = openInNewTab ? 'target="_blank" rel="noopener noreferrer"' : "";

  listEl.innerHTML = TOOLS.map(
    (tool) => `
      <li class="tool-item">
        <div class="tool-row" data-tool-id="${tool.id}">
          <a class="tool-link" href="${tool.url}" ${targetAttr}>
            <span class="tool-icon">${renderIcon(tool.icon)}</span>
            <span class="tool-info">
              <span class="tool-title">${tool.title}</span>
              <span class="tool-url">${tool.displayUrl}</span>
            </span>
          </a>

          <div class="tool-actions">
            <button
              type="button"
              class="copy-btn"
              data-copy-url="${tool.url}"
              data-copy-title="${tool.title}"
              aria-label="Sao chép liên kết ${tool.title}"
              title="Sao chép liên kết"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            </button>
            <span class="shortcut" aria-hidden="true">${tool.shortcut}</span>
            <svg class="arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </div>
        </div>
      </li>
    `
  ).join("");
}

async function copyUrl(url, title) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(url);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = url;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    showToast(`Đã sao chép liên kết ${title}`);
  } catch {
    showToast("Không thể sao chép liên kết");
  }
}

function openTool(tool) {
  const row = document.querySelector(`[data-tool-id="${tool.id}"]`);
  if (row) {
    row.classList.add("is-pressed");
    setTimeout(() => row.classList.remove("is-pressed"), 180);
  }

  if (openInNewTab) {
    window.open(tool.url, "_blank", "noopener,noreferrer");
  } else {
    window.location.href = tool.url;
  }
}

if (newTabToggle) {
  newTabToggle.checked = openInNewTab;
  newTabToggle.addEventListener("change", (event) => {
    openInNewTab = event.target.checked;
    saveNewTabPreference(openInNewTab);
    renderList();
  });
}

listEl.addEventListener("click", (event) => {
  const copyBtn = event.target.closest(".copy-btn");
  if (copyBtn) {
    event.preventDefault();
    event.stopPropagation();
    const url = copyBtn.dataset.copyUrl;
    const title = copyBtn.dataset.copyTitle || "công cụ";
    if (url) copyUrl(url, title);
    return;
  }

  if (event.target.closest(".tool-link")) return;

  const row = event.target.closest(".tool-row");
  if (row) {
    const tool = TOOLS.find((item) => item.id === row.dataset.toolId);
    if (tool) openTool(tool);
  }
});

window.addEventListener("keydown", (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const tag = document.activeElement?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

  const matched = TOOLS.find((tool) => tool.shortcut === event.key);
  if (matched) {
    event.preventDefault();
    openTool(matched);
  }
});

renderList();
