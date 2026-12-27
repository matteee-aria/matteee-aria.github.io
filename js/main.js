// ===========================
// RENDER SKILLS
// ===========================
function renderSkills() {
  const container = document.getElementById("skills-content");
  if (!container) return;

  const categories = [
    { key: "languages",  label: "Languages" },
    { key: "frameworks", label: "Frameworks & Libraries" },
    { key: "tools",      label: "Tools" },
  ];

  categories.forEach(({ key, label }) => {
    const items = SKILLS[key];
    if (!items || items.length === 0) return;

    const section = document.createElement("div");
    section.className = "skills-category reveal";

    const title = document.createElement("div");
    title.className = "skills-category-title";
    title.textContent = label;
    section.appendChild(title);

    const grid = document.createElement("div");
    grid.className = "skills-grid";

    items.forEach(skill => {
      const item = document.createElement("div");
      item.className = "skill-item";

      if (skill.icon) {
        const img = document.createElement("img");
        img.src = skill.icon;
        img.alt = skill.name;
        img.loading = "lazy";
        item.appendChild(img);
      } else if (skill.emoji) {
        const span = document.createElement("span");
        span.textContent = skill.emoji;
        span.style.fontSize = "1.2rem";
        item.appendChild(span);
      }

      const name = document.createElement("span");
      name.textContent = skill.name;
      item.appendChild(name);
      grid.appendChild(item);
    });

    section.appendChild(grid);
    container.appendChild(section);
  });
}

// ===========================
// RENDER PROJECTS
// ===========================
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  if (!PROJECTS || PROJECTS.length === 0) {
    grid.innerHTML = '<p style="color:var(--text-muted);text-align:center;grid-column:1/-1;">Nessun progetto ancora. Aggiungili in data.js!</p>';
    return;
  }

  PROJECTS.forEach((p, i) => {
    const card = document.createElement("a");
    card.className = "project-card reveal";
    card.href = p.url || "#";
    if (p.url) card.target = "_blank";
    card.style.animationDelay = `${i * 0.1}s`;

    const logoEl = p.logo
      ? `<img src="${p.logo}" alt="${p.name}" class="project-logo" />`
      : `<div class="project-logo-placeholder">${p.emoji || "📁"}</div>`;

    const techHtml = (p.tech || [])
      .map(t => `<span style="font-size:0.75rem;color:var(--text-muted);font-family:var(--font-mono);">${t}</span>`)
      .join(" · ");

    card.innerHTML = `
      <div class="project-header">
        ${logoEl}
        <div class="project-header-text">
          <div class="project-name">${p.name}</div>
          <span class="project-tag">${p.tag || "Project"}</span>
        </div>
      </div>
      <div class="project-desc">${p.description}</div>
      <div class="project-footer">
        <span style="font-size:0.8rem;color:var(--text-muted)">${techHtml}</span>
        <span class="project-arrow">→</span>
      </div>
    `;

    grid.appendChild(card);
  });
}

// ===========================
// TYPEWRITER
// ===========================
const phrases = [
  "node install portfolio",
  "npm run Mattee",
  "python bot.py",
  "console.log('Hello World!')",
  "SELECT * FROM projects;",
];

let phraseIdx = 0, charIdx = 0, deleting = false;

function typewriter() {
  const el = document.getElementById("typedText");
  if (!el) return;

  const current = phrases[phraseIdx];

  if (!deleting) {
    el.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typewriter, 1800);
      return;
    }
  } else {
    el.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
  }

  setTimeout(typewriter, deleting ? 50 : 80);
}

// ===========================
// MUSIC PLAYER
// ===========================
function initMusic() {
  const btn = document.getElementById("musicBtn");
  const audio = document.getElementById("audioPlayer");
  const vinylWrap = document.getElementById("vinylWrap");
  if (!btn || !audio) return;

  btn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().catch(() => {});
      btn.textContent = "⏸";
      vinylWrap.classList.add("playing");
    } else {
      audio.pause();
      btn.textContent = "▶";
      vinylWrap.classList.remove("playing");
    }
  });

  // Show filename from audio src
  const titleEl = document.querySelector(".music-title");
  if (titleEl && audio.src) {
    const parts = audio.src.split("/");
    titleEl.textContent = decodeURIComponent(parts[parts.length - 1]);
  }
}

// ===========================
// NAVBAR ACTIVE LINK & SCROLL
// ===========================
function initNav() {
  const links = document.querySelectorAll(".nav-link[href^='#']");
  const sections = document.querySelectorAll("section[id]");

  const onScroll = () => {
    let current = "";
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 100) current = s.id;
    });
    links.forEach(l => {
      l.classList.toggle("active", l.getAttribute("href") === "#" + current);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
}

// ===========================
// BURGER MENU
// ===========================
function initBurger() {
  const burger = document.getElementById("burger");
  const menu   = document.getElementById("mobileMenu");
  if (!burger || !menu) return;

  burger.addEventListener("click", () => {
    menu.classList.toggle("open");
  });

  document.querySelectorAll(".mob-link").forEach(l => {
    l.addEventListener("click", () => menu.classList.remove("open"));
  });
}

// ===========================
// REVEAL ON SCROLL
// ===========================
function initReveal() {
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    }),
    { threshold: 0.1 }
  );

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

// ===========================
// INIT
// ===========================
document.addEventListener("DOMContentLoaded", () => {
  renderSkills();
  renderProjects();
  typewriter();
  initMusic();
  initNav();
  initBurger();
  // Observe after DOM elements are added
  setTimeout(initReveal, 100);
});
