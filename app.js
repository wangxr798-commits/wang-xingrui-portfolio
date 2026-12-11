const grid = document.querySelector("#project-grid");
const count = document.querySelector("#project-count");
const filters = document.querySelector("#filters");
const showMore = document.querySelector("#show-more");
const dialog = document.querySelector("#project-dialog");
const detailMedia = document.querySelector("#detail-media");
const previewCount = 6;
const filterButtons = new Map([...filters.querySelectorAll("[data-group]")]
  .map(button => [button.dataset.group, button]));
const initialGroup = new URLSearchParams(location.search).get("category");
let group = filterButtons.has(initialGroup) ? initialGroup : "all";
let expanded = false;
let opener = null;
let currentProject = null;

function projectCard(project) {
  const card = document.createElement("a");
  card.className = "project border-glow-card border-glow-card--light";
  card.href = "#project/" + project.id;
  card.setAttribute("aria-haspopup", "dialog");

  const cover = document.createElement("span");
  cover.className = "project-cover";
  const image = document.createElement("img");
  image.src = project.cover;
  image.alt = "";
  image.loading = "lazy";
  image.width = 840;
  image.height = 600;
  cover.append(image);
  if (project.video) {
    const play = document.createElement("span");
    play.className = "play";
    play.setAttribute("aria-hidden", "true");
    cover.append(play);
  }

  const info = document.createElement("span");
  info.className = "project-info";
  const category = document.createElement("span");
  category.className = "project-category";
  const label = project.category;
  category.textContent = label + (project.video && !label.endsWith("视频") ? " · 视频" : "");
  const title = document.createElement("span");
  title.className = "project-title";
  title.textContent = project.title;
  info.append(category, title);
  const glow = document.createElement("span");
  glow.className = "edge-light";
  glow.setAttribute("aria-hidden", "true");
  const inner = document.createElement("span");
  inner.className = "border-glow-inner";
  inner.append(cover, info);
  card.append(glow, inner);
  return card;
}

grid.addEventListener("pointermove", event => {
  if (event.pointerType === "touch") return;
  const card = event.target.closest(".project");
  if (!card) return;

  const { left, top, width, height } = card.getBoundingClientRect();
  const dx = event.clientX - left - width / 2;
  const dy = event.clientY - top - height / 2;
  const proximity = Math.min(1, Math.max(Math.abs(dx) * 2 / width, Math.abs(dy) * 2 / height));
  const angle = (Math.atan2(dy, dx) * 180 / Math.PI + 450) % 360;
  card.style.setProperty("--edge-proximity", (proximity * 100).toFixed(3));
  card.style.setProperty("--cursor-angle", angle.toFixed(3) + "deg");
}, { passive: true });

function renderProjects() {
  const matches = group === "all" ? projects : projects.filter(project => project.group === group);
  const visible = group === "all" && !expanded ? matches.slice(0, previewCount) : matches;
  grid.classList.toggle("project-grid--featured", group === "all");
  grid.replaceChildren(...visible.map(projectCard));
  count.textContent = matches.length + " 个项目";
  showMore.hidden = visible.length === matches.length;
  for (const button of filterButtons.values()) {
    button.setAttribute("aria-pressed", String(button.dataset.group === group));
  }
}

function showProject(project) {
  if (currentProject === project.id && dialog.open) return;
  currentProject = project.id;
  document.querySelector("#detail-title").textContent = project.title;
  document.querySelector("#detail-category").textContent = project.category;
  detailMedia.replaceChildren();

  if (project.video) {
    const video = document.createElement("video");
    video.src = project.video;
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.poster = project.cover;
    video.classList.toggle("portrait", project.portrait);
    video.setAttribute("aria-label", project.title + "视频");
    const fallback = document.createElement("a");
    fallback.href = project.video;
    fallback.textContent = "打开视频";
    video.append(fallback);
    detailMedia.append(video);
  }
  project.images.forEach((asset, index) => {
    const image = document.createElement("img");
    image.src = asset.src;
    image.alt = project.title + (project.images.length > 1 ? "，图 " + (index + 1) : "");
    image.width = asset.width;
    image.height = asset.height;
    image.loading = "lazy";
    detailMedia.append(image);
  });
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

function syncProject() {
  const id = location.hash.startsWith("#project/") ? location.hash.slice(9) : "";
  const project = projects.find(item => item.id === id);
  if (project) {
    showProject(project);
  } else if (dialog.open) {
    dialog.close();
  }
}

filters.addEventListener("click", event => {
  const button = event.target.closest("[data-group]");
  if (!button) return;
  group = button.dataset.group;
  renderProjects();
});

showMore.addEventListener("click", () => {
  expanded = true;
  renderProjects();
  grid.children[previewCount]?.focus();
});

document.addEventListener("click", event => {
  const filterLink = event.target.closest("[data-filter-link]");
  if (filterLink) {
    group = filterLink.dataset.filterLink;
    renderProjects();
    location.hash = "work";
    filters.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
    return;
  }
  const link = event.target.closest('a[href^="#project/"]');
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  opener = link;
  history.pushState({ fromPortfolio: true }, "", link.hash);
  syncProject();
});

dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
    dialog.close();
  }
});

dialog.addEventListener("close", () => {
  if (dialog.open) return;
  detailMedia.querySelector("video")?.pause();
  detailMedia.replaceChildren();
  currentProject = null;
  if (location.hash.startsWith("#project/")) {
    if (history.state?.fromPortfolio) history.back();
    else history.replaceState(null, "", "#work");
  }
  if (opener) {
    opener.focus({ preventScroll: true });
    opener = null;
  }
});

const navLinks = [...document.querySelectorAll(".nav nav a")].reverse();
function updateNav() {
  const current = navLinks.find(link => {
    const section = document.querySelector(link.hash);
    return section.getBoundingClientRect().top <= window.innerHeight * 0.36;
  });
  for (const link of navLinks) {
    if (link === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

window.addEventListener("hashchange", syncProject);
window.addEventListener("scroll", updateNav, { passive: true });
window.addEventListener("resize", updateNav);
renderProjects();
syncProject();
updateNav();
