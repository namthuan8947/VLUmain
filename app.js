const TOOLS = [
  {
    id: "dental-chart",
    shortcut: "1",
    featured: true,
    category: "clinical",
    categoryLabel: "Lâm sàng · Khám & Ghi nhận",
    title: "App Sơ đồ răng",
    description:
      "Ghi nhận tình trạng răng, sâu răng, phục hình và các ký hiệu nha khoa trực quan phục vụ lập bệnh án lâm sàng nhanh chóng.",
    url: "https://namthuan8947.github.io/dentalChart/",
    displayUrl: "namthuan8947.github.io/dentalChart",
    status: "live",
    statusLabel: "Đang hoạt động",
    actionLabel: "Mở sơ đồ răng",
    visualType: "dental-chart",
  },
  {
    id: "navigation-vlu",
    shortcut: "2",
    featured: false,
    category: "navigation",
    categoryLabel: "Chỉ đường · Cơ sở VLU",
    title: "Map đến Khoa RHM VLU",
    description:
      "Bản đồ hướng dẫn di chuyển trực quan đến Khoa Răng Hàm Mặt — Đại học Văn Lang dành cho sinh viên và bệnh nhân.",
    url: "https://namthuan8947.github.io/navigationVLU/",
    displayUrl: "namthuan8947.github.io/navigationVLU",
    status: "live",
    statusLabel: "Đang hoạt động",
    actionLabel: "Mở bản đồ",
    visualType: "vlu-map",
  },
  {
    id: "farrar-diagram",
    shortcut: "3",
    featured: false,
    category: "clinical",
    categoryLabel: "Lâm sàng · Khớp thái dương hàm",
    title: "App Sơ đồ Farrar",
    description:
      "Công cụ hỗ trợ vẽ và đánh giá biểu đồ Farrar trong khám rối loạn khớp thái dương hàm. Ứng dụng đang trong giai đoạn xây dựng.",
    url: "https://github.com/namthuan8947/FarrarDiagram",
    displayUrl: "github.com/namthuan8947/FarrarDiagram",
    status: "wip",
    statusLabel: "Đang phát triển",
    actionLabel: "Xem kho GitHub",
    visualType: "farrar-diagram",
  },
];

const STORAGE_KEY_NEW_TAB = "vlumain_open_new_tab";

const gridEl = document.getElementById("tools-grid");
const newTabToggle = document.getElementById("new-tab-toggle");
const filterButtons = Array.from(document.querySelectorAll(".filter-pill"));
const toastEl = document.getElementById("toast");

let activeFilter = "all";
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
    // Ignore storage errors in private mode
  }
}

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("is-visible");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("is-visible");
  }, 2400);
}

function renderVisual(type) {
  if (type === "dental-chart") {
    return `
      <svg class="visual-svg" viewBox="0 0 420 156" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="210" y1="12" x2="210" y2="144" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 4" />
        <line x1="20" y1="78" x2="400" y2="78" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 4" />
        <text x="26" y="24" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">Q1</text>
        <text x="380" y="24" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">Q2</text>
        <text x="26" y="142" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">Q4</text>
        <text x="380" y="142" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">Q3</text>

        <!-- Upper arch -->
        <g stroke="#94a3b8" stroke-width="1.35" fill="#ffffff">
          <rect class="tooth-unit" x="46" y="34" width="20" height="28" rx="6" />
          <rect class="tooth-unit" x="72" y="32" width="20" height="30" rx="6" />
          <rect class="tooth-unit tooth-unit--focus" x="98" y="30" width="20" height="32" rx="6" fill="#ccfbf1" stroke="#0d9488" />
          <rect class="tooth-unit" x="124" y="32" width="18" height="30" rx="6" />
          <rect class="tooth-unit" x="148" y="34" width="17" height="28" rx="5.5" />
          <rect class="tooth-unit" x="171" y="32" width="15" height="30" rx="5" />
          <rect class="tooth-unit" x="190" y="30" width="15" height="32" rx="5" />

          <rect class="tooth-unit" x="215" y="30" width="15" height="32" rx="5" />
          <rect class="tooth-unit" x="234" y="32" width="15" height="30" rx="5" />
          <rect class="tooth-unit" x="255" y="34" width="17" height="28" rx="5.5" />
          <rect class="tooth-unit" x="278" y="32" width="18" height="30" rx="6" />
          <rect class="tooth-unit" x="302" y="30" width="20" height="32" rx="6" />
          <rect class="tooth-unit" x="328" y="32" width="20" height="30" rx="6" />
          <rect class="tooth-unit" x="354" y="34" width="20" height="28" rx="6" />
        </g>

        <!-- Lower arch -->
        <g stroke="#94a3b8" stroke-width="1.35" fill="#ffffff">
          <rect class="tooth-unit" x="46" y="94" width="20" height="28" rx="6" />
          <rect class="tooth-unit" x="72" y="94" width="20" height="30" rx="6" />
          <rect class="tooth-unit" x="98" y="94" width="20" height="32" rx="6" />
          <rect class="tooth-unit" x="124" y="94" width="18" height="30" rx="6" />
          <rect class="tooth-unit" x="148" y="94" width="17" height="28" rx="5.5" />
          <rect class="tooth-unit" x="171" y="94" width="15" height="30" rx="5" />
          <rect class="tooth-unit" x="190" y="94" width="15" height="32" rx="5" />

          <rect class="tooth-unit" x="215" y="94" width="15" height="32" rx="5" />
          <rect class="tooth-unit" x="234" y="94" width="15" height="30" rx="5" />
          <rect class="tooth-unit" x="255" y="94" width="17" height="28" rx="5.5" />
          <rect class="tooth-unit" x="278" y="94" width="18" height="30" rx="6" />
          <rect class="tooth-unit tooth-unit--focus" x="302" y="94" width="20" height="32" rx="6" fill="#ccfbf1" stroke="#0d9488" />
          <rect class="tooth-unit" x="328" y="94" width="20" height="30" rx="6" />
          <rect class="tooth-unit" x="354" y="94" width="20" height="28" rx="6" />
        </g>

        <!-- Highlighted occlusal dots -->
        <circle cx="108" cy="46" r="3.5" fill="#0d9488" />
        <circle cx="312" cy="110" r="3.5" fill="#0d9488" />
      </svg>
    `;
  }

  if (type === "vlu-map") {
    return `
      <svg class="visual-svg" viewBox="0 0 320 90" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M16 74 L84 62 L138 30 L214 48 L272 24" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M16 74 L84 62 L138 30 L214 48 L272 24" stroke="#0d9488" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="6 5" />
        <circle cx="16" cy="74" r="4.5" fill="#64748b" />
        <circle class="map-pulse" cx="272" cy="24" r="9" fill="rgba(13, 148, 136, 0.25)" />
        <circle cx="272" cy="24" r="5.5" fill="#0d9488" stroke="#ffffff" stroke-width="2" />
        <rect x="206" y="57" width="96" height="22" rx="6" fill="#ffffff" stroke="#e2e8f0" />
        <text x="254" y="71.5" text-anchor="middle" fill="#0f172a" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="500">KHOA RHM · VLU</text>
      </svg>
    `;
  }

  return `
    <svg class="visual-svg" viewBox="0 0 320 90" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="36" y1="16" x2="36" y2="76" stroke="#cbd5e1" stroke-width="1.2" />
      <line x1="36" y1="76" x2="288" y2="76" stroke="#cbd5e1" stroke-width="1.2" />
      <line x1="36" y1="46" x2="288" y2="46" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3 3" />
      <path d="M52 24 C96 28, 128 62, 168 60 C208 58, 232 34, 274 26" stroke="#0d9488" stroke-width="2.2" stroke-linecap="round" />
      <path d="M52 24 C96 36, 132 70, 168 68 C202 66, 236 46, 274 26" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3" stroke-linecap="round" />
      <circle cx="52" cy="24" r="3.5" fill="#0f172a" />
      <circle cx="168" cy="60" r="3.5" fill="#0d9488" />
      <circle cx="274" cy="26" r="3.5" fill="#0f172a" />
      <text x="44" y="18" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="9">FARRAR</text>
    </svg>
  `;
}

function getLayoutMode(list) {
  if (activeFilter === "all" && list.length === 3) return "asymmetric";
  if (list.length === 1) return "single";
  return "filtered";
}

function renderTools() {
  const filtered = TOOLS.filter((tool) =>
    activeFilter === "all" ? true : tool.category === activeFilter
  );

  gridEl.dataset.layout = getLayoutMode(filtered);

  if (filtered.length === 0) {
    gridEl.innerHTML = `
      <div class="empty-state">
        Chưa có công cụ nào thuộc nhóm này.
      </div>
    `;
    return;
  }

  const targetAttr = openInNewTab ? 'target="_blank" rel="noopener noreferrer"' : "";

  gridEl.innerHTML = filtered
    .map((tool, index) => {
      const statusClass =
        tool.status === "live" ? "status-pill--live" : "status-pill--wip";
      const actionClass =
        tool.status === "live" ? "card-action--primary" : "card-action--secondary";

      return `
        <article
          class="tool-card"
          data-tool-id="${tool.id}"
          data-featured="${tool.featured}"
          style="--index: ${index};"
        >
          <div>
            <div class="card-top">
              <div class="card-badges">
                <span class="status-pill ${statusClass}">
                  <span class="status-dot" aria-hidden="true"></span>
                  ${tool.statusLabel}
                </span>
              </div>

              <div class="card-top-right">
                <button
                  type="button"
                  class="copy-btn"
                  data-copy-url="${tool.url}"
                  data-copy-title="${tool.title}"
                  aria-label="Sao chép liên kết ${tool.title}"
                  title="Sao chép liên kết"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="9" y="9" width="13" height="13" rx="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                </button>
                <span class="key-hint" title="Nhấn phím ${tool.shortcut} để mở nhanh">${tool.shortcut}</span>
              </div>
            </div>

            <div class="card-visual">
              ${renderVisual(tool.visualType)}
            </div>

            <div class="card-body">
              <span class="card-category">${tool.categoryLabel}</span>
              <h2 class="card-title">${tool.title}</h2>
              <p class="card-desc">${tool.description}</p>
            </div>
          </div>

          <div class="card-footer">
            <span class="card-url" title="${tool.url}">${tool.displayUrl}</span>
            <a
              class="card-action ${actionClass}"
              href="${tool.url}"
              ${targetAttr}
            >
              <span>${tool.actionLabel}</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

function updateFilterCounts() {
  const counts = {
    all: TOOLS.length,
    clinical: TOOLS.filter((t) => t.category === "clinical").length,
    navigation: TOOLS.filter((t) => t.category === "navigation").length,
  };

  Object.entries(counts).forEach(([key, value]) => {
    const el = document.querySelector(`[data-count="${key}"]`);
    if (el) el.textContent = String(value);
  });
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
  const card = document.querySelector(`[data-tool-id="${tool.id}"]`);
  if (card) {
    card.classList.add("is-pressed");
    setTimeout(() => card.classList.remove("is-pressed"), 180);
  }

  if (openInNewTab) {
    window.open(tool.url, "_blank", "noopener,noreferrer");
  } else {
    window.location.href = tool.url;
  }
}

// Event Listeners
if (newTabToggle) {
  newTabToggle.checked = openInNewTab;
  newTabToggle.addEventListener("change", (event) => {
    openInNewTab = event.target.checked;
    saveNewTabPreference(openInNewTab);
    renderTools();
    showToast(
      openInNewTab ? "Đang bật chế độ mở trong tab mới" : "Đang bật chế độ chuyển trang trực tiếp"
    );
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter || "all";
    filterButtons.forEach((item) => {
      const isActive = item === btn;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });
    renderTools();
  });
});

gridEl.addEventListener("click", (event) => {
  const copyBtn = event.target.closest(".copy-btn");
  if (copyBtn) {
    event.preventDefault();
    event.stopPropagation();
    const url = copyBtn.dataset.copyUrl;
    const title = copyBtn.dataset.copyTitle || "công cụ";
    if (url) copyUrl(url, title);
    return;
  }

  if (event.target.closest(".card-action")) return;

  const card = event.target.closest(".tool-card");
  if (card) {
    const tool = TOOLS.find((item) => item.id === card.dataset.toolId);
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

// Init
updateFilterCounts();
renderTools();
