/* ============================================================
   PORTFOLIO SCRIPT — Jaywardhan
   Pure HTML/CSS/JS | localStorage powered
   ============================================================ */

// ===== DEFAULT DATA =====
const DEFAULT_DATA = {
  name: "Jaywardhan",
  title: "Professional Minecraft Plugin Developer",
  tagline: "Building powerful Minecraft experiences, one plugin at a time.",
  avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Jaywardhan",
  about: "Hello my name is Jaywardhan, I'm a professional developer of Minecraft plugins. I create custom Minecraft server systems, optimized plugins, gameplay mechanics, and advanced server features.",
  skills: ["Java", "Minecraft Plugins", "Spigot API", "Paper API", "Bukkit", "Server Optimization"],
  hobbies: ["Gaming", "Coding", "Minecraft Building", "Exploring New Technologies"],
  projects: [
    {
      title: "CustomShop Plugin",
      description: "A fully configurable in-game shop system with GUI menus, economy integration, and admin controls for Spigot servers.",
      tech: "Java, Spigot API, Vault"
    },
    {
      title: "ArenaCore",
      description: "A modular PvP arena framework supporting multiple game modes, team management, and real-time scoreboards.",
      tech: "Java, Paper API, PlaceholderAPI"
    },
    {
      title: "ServerGuard",
      description: "Advanced anti-cheat and server protection plugin with configurable rules, logging, and auto-ban features.",
      tech: "Java, Bukkit, MySQL"
    }
  ],
  contact: {
    email: "jaywardhan@example.com",
    discord: "jaywardhan#0001",
    github: "github.com/jaywardhan"
  }
};

// ===== SKILL ICONS MAP =====
const SKILL_ICONS = {
  "java": "☕",
  "minecraft plugins": "🧩",
  "spigot api": "⚙️",
  "paper api": "📄",
  "bukkit": "🪣",
  "server optimization": "🚀",
  "javascript": "🟨",
  "python": "🐍",
  "html": "🌐",
  "css": "🎨",
  "sql": "🗄️",
  "mysql": "🗄️",
  "git": "🔀",
  "linux": "🐧",
  "docker": "🐳",
  "node": "🟩",
  "react": "⚛️",
  "default": "💡"
};

function getSkillIcon(skill) {
  const key = skill.toLowerCase();
  for (const [k, v] of Object.entries(SKILL_ICONS)) {
    if (key.includes(k)) return v;
  }
  return SKILL_ICONS.default;
}

// ===== LOAD / SAVE DATA =====
function loadData() {
  try {
    const saved = localStorage.getItem("portfolio_data");
    return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(DEFAULT_DATA));
  } catch {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

function saveData(data) {
  localStorage.setItem("portfolio_data", JSON.stringify(data));
}

// ===== RENDER PORTFOLIO =====
function renderPortfolio(data) {
  // Navbar & footer name
  document.getElementById("nav-name").textContent = data.name;
  document.getElementById("footer-name").textContent = data.name;
  document.getElementById("footer-year").textContent = new Date().getFullYear();

  // Hero
  document.getElementById("hero-name").textContent = data.name;
  document.getElementById("hero-tagline").textContent = data.tagline;
  const avatar = document.getElementById("hero-avatar");
  avatar.src = data.avatar || DEFAULT_DATA.avatar;
  avatar.onerror = () => { avatar.src = DEFAULT_DATA.avatar; };

  // About
  document.getElementById("about-text").textContent = data.about;

  // Skills
  const skillsGrid = document.getElementById("skills-grid");
  skillsGrid.innerHTML = "";
  data.skills.forEach((skill, i) => {
    const card = document.createElement("div");
    card.className = "skill-card";
    card.style.animationDelay = `${i * 0.06}s`;
    card.innerHTML = `<div class="skill-icon">${getSkillIcon(skill)}</div>${escapeHtml(skill)}`;
    skillsGrid.appendChild(card);
  });

  // Projects
  const projectsGrid = document.getElementById("projects-grid");
  projectsGrid.innerHTML = "";
  if (data.projects.length === 0) {
    projectsGrid.innerHTML = `<p style="color:var(--text-muted);text-align:center;grid-column:1/-1;">No projects yet. Add some in the edit panel!</p>`;
  } else {
    data.projects.forEach(proj => {
      const card = document.createElement("div");
      card.className = "glass-card project-card";
      card.innerHTML = `
        <span class="project-badge">Project</span>
        <div class="project-title">${escapeHtml(proj.title)}</div>
        <div class="project-desc">${escapeHtml(proj.description)}</div>
        <div class="project-tech">🛠 ${escapeHtml(proj.tech)}</div>
      `;
      projectsGrid.appendChild(card);
    });
  }

  // Hobbies
  const hobbiesWrap = document.getElementById("hobbies-wrap");
  hobbiesWrap.innerHTML = "";
  data.hobbies.forEach((hobby, i) => {
    const tag = document.createElement("div");
    tag.className = "hobby-tag";
    tag.style.animationDelay = `${i * 0.07}s`;
    tag.textContent = hobby;
    hobbiesWrap.appendChild(tag);
  });

  // Contact
  const contactGrid = document.getElementById("contact-grid");
  contactGrid.innerHTML = "";
  const contactItems = [
    { icon: "📧", label: "Email", value: data.contact.email, href: `mailto:${data.contact.email}` },
    { icon: "💬", label: "Discord", value: data.contact.discord, href: null },
    { icon: "🐙", label: "GitHub", value: data.contact.github, href: `https://${data.contact.github.replace(/^https?:\/\//, "")}` }
  ];
  contactItems.forEach(item => {
    const card = document.createElement("div");
    card.className = "glass-card contact-card";
    const valueHtml = item.href
      ? `<a class="contact-value" href="${item.href}" target="_blank" rel="noopener">${escapeHtml(item.value)}</a>`
      : `<div class="contact-value">${escapeHtml(item.value)}</div>`;
    card.innerHTML = `
      <div class="contact-icon">${item.icon}</div>
      <div class="contact-label">${item.label}</div>
      ${valueHtml}
    `;
    contactGrid.appendChild(card);
  });

  // Restart typing animation with new title
  startTyping(data.title);
}

// ===== TYPING ANIMATION =====
let typingTimer = null;
function startTyping(text) {
  const el = document.getElementById("typing-text");
  if (!el) return;
  clearTimeout(typingTimer);
  el.textContent = "";
  let i = 0;

  function typeChar() {
    if (i < text.length) {
      el.textContent += text[i++];
      typingTimer = setTimeout(typeChar, 60);
    } else {
      // Pause then erase
      typingTimer = setTimeout(eraseChar, 2500);
    }
  }

  function eraseChar() {
    if (el.textContent.length > 0) {
      el.textContent = el.textContent.slice(0, -1);
      typingTimer = setTimeout(eraseChar, 35);
    } else {
      typingTimer = setTimeout(typeChar, 600);
    }
  }

  typingTimer = setTimeout(typeChar, 400);
}

// ===== ESCAPE HTML =====
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ===== TOAST =====
let toastTimer = null;
function showToast(msg, type = "success") {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.style.background = type === "error"
    ? "linear-gradient(135deg,#f87171,#ef4444)"
    : "linear-gradient(135deg,var(--sky),var(--sky-dark))";
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

// ===== DARK MODE =====
function initDarkMode() {
  const btn = document.getElementById("dark-toggle");
  const saved = localStorage.getItem("portfolio_theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);
  btn.textContent = saved === "dark" ? "☀️" : "🌙";

  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio_theme", next);
    btn.textContent = next === "dark" ? "☀️" : "🌙";
  });
}

// ===== NAVBAR SCROLL EFFECT =====
function initNavbar() {
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar.style.boxShadow = window.scrollY > 20
      ? "0 4px 30px rgba(56,189,248,0.2)"
      : "0 2px 20px rgba(56,189,248,0.1)";
  });

  // Hamburger
  document.getElementById("hamburger").addEventListener("click", () => {
    document.getElementById("nav-links").classList.toggle("open");
  });

  // Close menu on link click
  document.querySelectorAll(".nav-links a").forEach(a => {
    a.addEventListener("click", () => {
      document.getElementById("nav-links").classList.remove("open");
    });
  });
}

// ===== EDIT PANEL =====
let panelData = null; // working copy while panel is open

function openPanel() {
  panelData = JSON.parse(JSON.stringify(loadData()));
  populatePanel(panelData);
  document.getElementById("edit-panel").classList.add("open");
  document.getElementById("panel-overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closePanel() {
  document.getElementById("edit-panel").classList.remove("open");
  document.getElementById("panel-overlay").classList.remove("open");
  document.body.style.overflow = "";
}

function populatePanel(data) {
  document.getElementById("p-name").value = data.name;
  document.getElementById("p-title").value = data.title;
  document.getElementById("p-tagline").value = data.tagline;
  document.getElementById("p-avatar").value = data.avatar;
  document.getElementById("p-about").value = data.about;
  document.getElementById("p-email").value = data.contact.email;
  document.getElementById("p-discord").value = data.contact.discord;
  document.getElementById("p-github").value = data.contact.github;

  renderPanelSkills(data.skills);
  renderPanelHobbies(data.hobbies);
  renderPanelProjects(data.projects);
}

// --- Panel Skills ---
function renderPanelSkills(skills) {
  const list = document.getElementById("p-skills-list");
  list.innerHTML = "";
  skills.forEach((skill, i) => {
    const item = document.createElement("div");
    item.className = "tag-item";
    item.innerHTML = `${escapeHtml(skill)}<button class="tag-remove" data-index="${i}" title="Remove">✕</button>`;
    list.appendChild(item);
  });
  list.querySelectorAll(".tag-remove").forEach(btn => {
    btn.addEventListener("click", () => {
      panelData.skills.splice(parseInt(btn.dataset.index), 1);
      renderPanelSkills(panelData.skills);
    });
  });
}

function addSkill() {
  const input = document.getElementById("p-skill-input");
  const val = input.value.trim();
  if (!val) return;
  if (panelData.skills.includes(val)) { showToast("Skill already exists", "error"); return; }
  panelData.skills.push(val);
  renderPanelSkills(panelData.skills);
  input.value = "";
  input.focus();
}

// --- Panel Hobbies ---
function renderPanelHobbies(hobbies) {
  const list = document.getElementById("p-hobbies-list");
  list.innerHTML = "";
  hobbies.forEach((hobby, i) => {
    const item = document.createElement("div");
    item.className = "tag-item";
    item.innerHTML = `${escapeHtml(hobby)}<button class="tag-remove" data-index="${i}" title="Remove">✕</button>`;
    list.appendChild(item);
  });
  list.querySelectorAll(".tag-remove").forEach(btn => {
    btn.addEventListener("click", () => {
      panelData.hobbies.splice(parseInt(btn.dataset.index), 1);
      renderPanelHobbies(panelData.hobbies);
    });
  });
}

function addHobby() {
  const input = document.getElementById("p-hobby-input");
  const val = input.value.trim();
  if (!val) return;
  if (panelData.hobbies.includes(val)) { showToast("Hobby already exists", "error"); return; }
  panelData.hobbies.push(val);
  renderPanelHobbies(panelData.hobbies);
  input.value = "";
  input.focus();
}

// --- Panel Projects ---
function renderPanelProjects(projects) {
  const list = document.getElementById("p-projects-list");
  list.innerHTML = "";
  projects.forEach((proj, i) => {
    const editor = document.createElement("div");
    editor.className = "project-editor";
    editor.innerHTML = `
      <div class="project-editor-header">
        <span>Project ${i + 1}</span>
        <button class="btn-remove-project" data-index="${i}">🗑 Remove</button>
      </div>
      <input type="text" placeholder="Project Title" value="${escapeHtml(proj.title)}" data-field="title" data-index="${i}" />
      <textarea rows="3" placeholder="Description" data-field="description" data-index="${i}">${escapeHtml(proj.description)}</textarea>
      <input type="text" placeholder="Technologies Used" value="${escapeHtml(proj.tech)}" data-field="tech" data-index="${i}" />
    `;
    list.appendChild(editor);
  });

  // Remove buttons
  list.querySelectorAll(".btn-remove-project").forEach(btn => {
    btn.addEventListener("click", () => {
      panelData.projects.splice(parseInt(btn.dataset.index), 1);
      renderPanelProjects(panelData.projects);
    });
  });

  // Live update on input/textarea change
  list.querySelectorAll("input[data-field], textarea[data-field]").forEach(el => {
    el.addEventListener("input", () => {
      const idx = parseInt(el.dataset.index);
      const field = el.dataset.field;
      panelData.projects[idx][field] = el.value;
    });
  });
}

function addProject() {
  panelData.projects.push({ title: "", description: "", tech: "" });
  renderPanelProjects(panelData.projects);
  // Scroll to bottom of panel body
  const body = document.querySelector(".panel-body");
  setTimeout(() => { body.scrollTop = body.scrollHeight; }, 50);
}

// --- Save ---
function savePanel() {
  // Read identity fields
  panelData.name = document.getElementById("p-name").value.trim() || DEFAULT_DATA.name;
  panelData.title = document.getElementById("p-title").value.trim() || DEFAULT_DATA.title;
  panelData.tagline = document.getElementById("p-tagline").value.trim() || DEFAULT_DATA.tagline;
  panelData.avatar = document.getElementById("p-avatar").value.trim() || DEFAULT_DATA.avatar;
  panelData.about = document.getElementById("p-about").value.trim() || DEFAULT_DATA.about;
  panelData.contact.email = document.getElementById("p-email").value.trim();
  panelData.contact.discord = document.getElementById("p-discord").value.trim();
  panelData.contact.github = document.getElementById("p-github").value.trim();

  // Filter empty projects
  panelData.projects = panelData.projects.filter(p => p.title.trim() !== "");

  saveData(panelData);
  renderPortfolio(panelData);
  showToast("✅ Portfolio saved successfully!");
  closePanel();
}

// --- Reset ---
function resetPanel() {
  if (!confirm("Reset all portfolio data to defaults? This cannot be undone.")) return;
  localStorage.removeItem("portfolio_data");
  const fresh = JSON.parse(JSON.stringify(DEFAULT_DATA));
  saveData(fresh);
  renderPortfolio(fresh);
  showToast("🔄 Portfolio reset to defaults");
  closePanel();
}

// ===== INTERSECTION OBSERVER (scroll reveal) =====
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".section").forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(30px)";
    section.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(section);
  });
}

// ===== BIND PANEL EVENTS =====
function bindPanelEvents() {
  document.getElementById("open-panel-btn").addEventListener("click", openPanel);
  document.getElementById("close-panel-btn").addEventListener("click", closePanel);
  document.getElementById("panel-overlay").addEventListener("click", closePanel);

  document.getElementById("p-skill-add").addEventListener("click", addSkill);
  document.getElementById("p-skill-input").addEventListener("keydown", e => {
    if (e.key === "Enter") { e.preventDefault(); addSkill(); }
  });

  document.getElementById("p-hobby-add").addEventListener("click", addHobby);
  document.getElementById("p-hobby-input").addEventListener("keydown", e => {
    if (e.key === "Enter") { e.preventDefault(); addHobby(); }
  });

  document.getElementById("p-project-add").addEventListener("click", addProject);
  document.getElementById("p-save").addEventListener("click", savePanel);
  document.getElementById("p-reset").addEventListener("click", resetPanel);

  // Close panel on Escape key
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closePanel();
  });
}

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  const data = loadData();
  renderPortfolio(data);
  initDarkMode();
  initNavbar();
  bindPanelEvents();
  initScrollReveal();
});
