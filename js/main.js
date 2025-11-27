// Main Application Logic

// State
const state = {
  currentPage: "home",
  isMobile: window.innerWidth <= 768,
  history: [],
};

try {
  const saved = localStorage.getItem("devgen_history");
  if (saved) state.history = JSON.parse(saved);
  if (!Array.isArray(state.history)) state.history = [];
} catch (e) {
  console.error("Failed to load history:", e);
  state.history = [];
}

// DOM Elements
const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebar-toggle");
const menuBtn = document.getElementById("menu-btn");
const contentArea = document.getElementById("content-area");
const pageTitle = document.getElementById("page-title");
const navItems = document.querySelectorAll(".nav-item");

// Navigation Map
const routes = {
  home: {
    title: "Dashboard",
    render: renderHome,
  },
  password: {
    title: "Password Generator",
    path: "./generators/password.js",
  },
  email: {
    title: "Email Generator",
    path: "./generators/email.js",
  },
  colors: {
    title: "Color Palettes",
    path: "./generators/colors.js",
  },
  username: {
    title: "Username Generator",
    path: "./generators/username.js",
  },
  gradients: {
    title: "Gradient Generator",
    path: "./generators/gradients.js",
  },
  phone: {
    title: "Phone Number Generator",
    path: "./generators/phone.js",
  },
  random: {
    title: "Random Number Generator",
    path: "./generators/random.js",
  },
  csv: {
    title: "CSV Dataset Generator",
    path: "./generators/csv.js",
  },
  qrcode: {
    title: "QR Code Generator",
    path: "./generators/qrcode.js",
  },
};

// Global Helpers
window.showToast = function (message, type = "info") {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;

  const icon =
    type === "success"
      ? "fa-circle-check"
      : type === "error"
      ? "fa-circle-exclamation"
      : "fa-circle-info";

  toast.innerHTML = `
        <i class="fa-solid ${icon}"></i>
        <span>${message}</span>
    `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = "slideOut 0.3s ease-in forwards";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
};

window.addToHistory = function (type, value) {
  const item = { type, value, date: new Date().toISOString() };
  state.history.unshift(item);
  if (state.history.length > 10) state.history.pop();
  localStorage.setItem("devgen_history", JSON.stringify(state.history));
};

// Event Listeners
document.addEventListener("DOMContentLoaded", () => {
  initApp();
  initColorPicker();
});

menuBtn.addEventListener("click", toggleSidebar);
sidebarToggle.addEventListener("click", toggleSidebar);

navItems.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    const target = item.dataset.target;
    navigateTo(target);
    if (window.innerWidth <= 768) {
      toggleSidebar();
    }
  });
});

// Functions
function initApp() {
  navigateTo("home");
}

function initColorPicker() {
  const options = document.querySelectorAll(".color-option");
  options.forEach((opt) => {
    opt.addEventListener("click", () => {
      // Remove active class
      options.forEach((o) => o.classList.remove("active"));
      opt.classList.add("active");

      // Set variables
      const primary = opt.dataset.color;
      const accent = opt.dataset.accent;
      document.documentElement.style.setProperty("--primary", primary);
      document.documentElement.style.setProperty("--accent", accent);

      // Update hover (approximate)
      document.documentElement.style.setProperty("--primary-hover", primary);
    });
  });
}

function toggleSidebar() {
  sidebar.classList.toggle("active");
}

async function navigateTo(pageId) {
  // Update State
  state.currentPage = pageId;

  // Update UI
  navItems.forEach((item) => {
    if (item.dataset.target === pageId) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });

  const route = routes[pageId];
  if (!route) return;

  pageTitle.textContent = route.title;
  contentArea.innerHTML =
    '<div class="loading"><i class="fa-solid fa-spinner fa-spin"></i> Loading...</div>';

  try {
    if (route.render) {
      contentArea.innerHTML = route.render();
      if (route.init) route.init();
    } else if (route.path) {
      // Dynamic Import
      const module = await import(route.path);
      contentArea.innerHTML = module.render();
      if (module.init) module.init();
    }
  } catch (error) {
    console.error("Error loading page:", error);
    contentArea.innerHTML = `
            <div class="error-message">
                <i class="fa-solid fa-triangle-exclamation"></i>
                <h3>Error Loading Module</h3>
                <p>Could not load the requested tool. Please try again.</p>
            </div>
        `;
  }
}

function renderHome() {
  const historyHtml =
    state.history.length > 0
      ? state.history
          .map(
            (item) => `
            <div class="history-item" style="background: var(--bg-dark); padding: 1rem; border-radius: 0.5rem; border: 1px solid var(--border); margin-bottom: 0.5rem; display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <span style="font-size: 0.8rem; color: var(--primary); font-weight: 600; text-transform: uppercase;">${
                      item.type
                    }</span>
                    <div style="font-family: monospace; margin-top: 0.25rem; word-break: break-all;">${item.value.substring(
                      0,
                      50
                    )}${item.value.length > 50 ? "..." : ""}</div>
                </div>
                <button class="icon-btn" onclick="navigator.clipboard.writeText('${item.value.replace(
                  /'/g,
                  "\\'"
                )}'); window.showToast('Copied from history!', 'success')">
                    <i class="fa-regular fa-copy"></i>
                </button>
            </div>
        `
          )
          .join("")
      : '<p style="color: var(--text-secondary); font-style: italic;">No recent history.</p>';

  return `
        <div class="welcome-screen">
            <div class="hero-card">
                <h2><i class="fa-solid fa-wand-magic-sparkles"></i> Welcome to DevGen</h2>
                <p>Your all-in-one toolkit for generating development assets. Select a tool from the sidebar to get started.</p>
            </div>
            
            <div class="quick-links">
                <h3>Popular Tools</h3>
                <div class="grid-links">
                    <div class="link-card" onclick="document.querySelector('[data-target=password]').click()">
                        <i class="fa-solid fa-key"></i>
                        <span>Password</span>
                    </div>
                    <div class="link-card" onclick="document.querySelector('[data-target=colors]').click()">
                        <i class="fa-solid fa-palette"></i>
                        <span>Colors</span>
                    </div>
                    <div class="link-card" onclick="document.querySelector('[data-target=csv]').click()">
                        <i class="fa-solid fa-file-csv"></i>
                        <span>CSV Data</span>
                    </div>
                </div>
            </div>
            
            <div class="history-section" style="margin-top: 3rem;">
                <h3><i class="fa-solid fa-clock-rotate-left"></i> Recent History</h3>
                <div class="history-list" style="margin-top: 1rem;">
                    ${historyHtml}
                </div>
            </div>
        </div>
    `;
}
