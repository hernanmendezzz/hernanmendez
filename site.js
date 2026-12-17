const projects = {
  projects: [
    {
      number: "001", title: "PASEO COMERCIAL — Mariano Roque Alonso",
      cover: "images/project-01.svg",
      images: ["images/project-01.svg", "images/project-02.svg", "images/project-03.svg"],
      plans: ["images/plan-01.svg"],
      description: "A commercial promenade conceived as an open, public landscape. The project brings together retail, gastronomy and collective spaces beneath a continuous green roof.",
      metadata: [["Year", "2026"], ["Location", "Mariano Roque Alonso, Paraguay"], ["Type", "Commercial / Public space"], ["Status", "Academic project"]]
    },
    {
      number: "002", title: "ARCHITECTURAL STUDY",
      cover: "images/project-02.svg",
      images: ["images/project-02.svg", "images/project-03.svg"],
      plans: [],
      description: "A selection of architectural studies and explorations.",
      metadata: [["Year", "2025"], ["Type", "Academic project"]]
    }
  ],
  renders: [
    { number: "001", title: "ATMOSPHERIC STUDY", cover: "images/project-03.svg", images: ["images/project-03.svg"], plans: [], description: "Architectural visualization and atmosphere studies.", metadata: [["Type", "Rendering"]] }
  ],
  "digital-art": [
    { number: "001", title: "DIGITAL COMPOSITIONS", cover: "images/project-02.svg", images: ["images/project-02.svg"], plans: [], description: "Digital experiments and visual compositions.", metadata: [["Type", "Digital art"]] }
  ],
  photography: [
    { number: "001", title: "PHOTOGRAPHIC ARCHIVE", cover: "images/project-01.svg", images: ["images/project-01.svg"], plans: [], description: "A photographic collection.", metadata: [["Type", "Photography"]] }
  ]
};

const home = document.querySelector("#home");
const menu = document.querySelector("#menu");
const archive = document.querySelector("#archive");
const detail = document.querySelector("#detail");
let activeCategory = "projects";
let activeProject = null;
let activeImage = 0;

function show(view) {
  [home, menu, archive, detail].forEach(el => {
    el.classList.remove("is-hidden", "is-active");
    el.setAttribute("aria-hidden", "true");
  });
  if (view === "home") home.classList.remove("is-hidden");
  if (view === "menu") menu.classList.add("is-active");
  if (view === "archive") archive.classList.add("is-active");
  if (view === "detail") detail.classList.add("is-active");
  if (view === "home") return;
  document.querySelector(`#${view}`).setAttribute("aria-hidden", "false");
}

function openMenu() { show("menu"); }
document.querySelector(".menu-toggle").addEventListener("click", openMenu);
document.querySelector(".close-menu").addEventListener("click", () => show("home"));
document.querySelector(".wordmark").addEventListener("click", e => { e.preventDefault(); show("home"); });
document.querySelector(".back-menu").addEventListener("click", openMenu);

document.querySelectorAll("[data-category]").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    activeCategory = link.dataset.category;
    renderArchive();
    show("archive");
  });
});

function renderArchive() {
  const names = { projects: "PROJECTS", renders: "RENDERS", "digital-art": "DIGITAL ART", photography: "PHOTOGRAPHY" };
  const items = projects[activeCategory] || [];
  document.querySelector("#archive-title").textContent = names[activeCategory] || activeCategory.toUpperCase();
  document.querySelector("#archive-count").textContent = items.length ? String(items.length).padStart(3, "0") : "0";
  const grid = document.querySelector("#project-grid");
  grid.innerHTML = "";
  items.forEach((project, index) => {
    const card = document.createElement("button");
    card.className = "project-card";
    card.innerHTML = `<span class="project-card__number">${project.number}</span><img class="project-card__image" src="${project.cover}" alt=""><span class="project-card__title">${project.title}</span>`;
    card.addEventListener("click", () => openProject(index));
    grid.appendChild(card);
  });
}

function openProject(index) {
  activeProject = (projects[activeCategory] || [])[index];
  activeImage = 0;
  if (!activeProject) return;
  document.querySelector("#detail-number").textContent = `OFFICE ${activeProject.number}`;
  document.querySelector("#detail-title").textContent = activeProject.title;
  document.querySelector("#detail-description").textContent = activeProject.description;
  const metadata = document.querySelector("#detail-metadata");
  metadata.innerHTML = "";
  (activeProject.metadata || []).forEach(([key, value]) => {
    metadata.insertAdjacentHTML("beforeend", `<dt>${key}</dt><dd>${value}</dd>`);
  });
  const plansList = document.querySelector("#plans-list");
  plansList.innerHTML = "";
  (activeProject.plans || []).forEach(src => {
    const img = document.createElement("img");
    img.src = src; img.className = "plan-image"; img.alt = "Project plan";
    plansList.appendChild(img);
  });
  document.querySelector("#plans-toggle").hidden = !(activeProject.plans || []).length;
  document.querySelector("#detail-info").hidden = true;
  document.querySelector("#detail-plans").hidden = true;
  document.querySelector("#info-toggle").setAttribute("aria-expanded", "false");
  document.querySelector("#plans-toggle").setAttribute("aria-expanded", "false");
  updateGallery();
  show("detail");
}

function updateGallery() {
  const images = activeProject.images || [activeProject.cover];
  document.querySelector("#detail-image").src = images[activeImage];
  document.querySelector("#detail-image").alt = activeProject.title;
  document.querySelector("#image-counter").textContent = `${activeImage + 1}/${images.length}`;
}
function stepImage(direction) {
  const count = (activeProject.images || []).length;
  activeImage = (activeImage + direction + count) % count;
  updateGallery();
}
document.querySelector(".gallery-arrow--prev").addEventListener("click", () => stepImage(-1));
document.querySelector(".gallery-arrow--next").addEventListener("click", () => stepImage(1));
document.querySelector(".close-detail").addEventListener("click", () => show("archive"));
document.querySelector("#info-toggle").addEventListener("click", e => {
  const panel = document.querySelector("#detail-info");
  panel.hidden = !panel.hidden;
  e.currentTarget.setAttribute("aria-expanded", String(!panel.hidden));
  e.currentTarget.textContent = panel.hidden ? "↓ Info" : "↑ Info";
});
document.querySelector("#plans-toggle").addEventListener("click", e => {
  const panel = document.querySelector("#detail-plans");
  panel.hidden = !panel.hidden;
  e.currentTarget.setAttribute("aria-expanded", String(!panel.hidden));
  if (!panel.hidden) panel.scrollIntoView({ behavior: "smooth", block: "start" });
});

// Basic swipe navigation for touch screens.
let touchStartX = 0;
const stage = document.querySelector(".detail-stage");
stage.addEventListener("touchstart", e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
stage.addEventListener("touchend", e => {
  const delta = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(delta) > 45) stepImage(delta < 0 ? 1 : -1);
}, { passive: true });

document.addEventListener("keydown", e => {
  if (!detail.classList.contains("is-active")) return;
  if (e.key === "ArrowRight") stepImage(1);
  if (e.key === "ArrowLeft") stepImage(-1);
  if (e.key === "Escape") show("archive");
});
