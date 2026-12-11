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

function useLightMedia() {
  return matchMedia("(max-width: 700px)").matches || navigator.connection?.saveData;
}

function projectCard(project) {
  const card = document.createElement("a");
  card.className = "project border-glow-card border-glow-card--light";
  card.href = "#project/" + project.id;
  card.setAttribute("aria-haspopup", "dialog");

  const cover = document.createElement("span");
  cover.className = "project-cover";
  const image = document.createElement("img");
  image.src = useLightMedia() && project.mobileCover ? project.mobileCover : project.cover;
  image.alt = "";
  image.loading = "lazy";
  image.decoding = "async";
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

function clearDetailMedia() {
  const previous = detailMedia.querySelector("video");
  if (previous) {
    previous.pause();
    previous.removeAttribute("src");
    previous.load();
  }
  detailMedia.replaceChildren();
}

function detailLink(src, label) {
  const link = document.createElement("a");
  link.className = "detail-asset-link";
  link.href = src;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = label;
  return link;
}

function detailImage(src, width, height, alt) {
  const image = document.createElement("img");
  image.width = width;
  image.height = height;
  image.alt = alt;
  image.loading = "lazy";
  image.decoding = "async";
  image.src = src;
  return image;
}

function showProject(project, playNow) {
  if (currentProject === project.id && dialog.open) return;
  currentProject = project.id;
  document.querySelector("#detail-title").textContent = project.title;
  document.querySelector("#detail-category").textContent = project.category;
  clearDetailMedia();
  const lightMedia = useLightMedia();
  let video;

  if (project.video) {
    video = document.createElement("video");
    const videoSource = lightMedia && project.mobileVideo ? project.mobileVideo : project.video;
    video.controls = true;
    video.playsInline = true;
    video.preload = playNow ? "auto" : "metadata";
    video.poster = lightMedia && project.mobileCover ? project.mobileCover : project.cover;
    video.classList.toggle("portrait", project.portrait);
    video.setAttribute("aria-label", project.title + "视频");
    video.append(detailLink(project.video, "打开视频"));
    video.src = videoSource;
    detailMedia.append(video);
    if (videoSource !== project.video) detailMedia.append(detailLink(project.video, "打开高清版"));
  }
  project.images.forEach((asset, index) => {
    const alt = project.title + (project.images.length > 1 ? "，图 " + (index + 1) : "");
    const strip = lightMedia && asset.mobileStrip;
    if (!strip) {
      detailMedia.append(detailImage(asset.src, asset.width, asset.height, alt));
      return;
    }
    const panel = document.createElement("div");
    panel.className = "detail-image-strip";
    panel.style.width = strip.width + "px";
    panel.setAttribute("role", "img");
    panel.setAttribute("aria-label", alt);
    for (let offset = 0, number = 1; offset < strip.height; offset += strip.tileHeight, number++) {
      const src = strip.prefix + "-" + number + ".webp";
      panel.append(detailImage(src, strip.width, Math.min(strip.tileHeight, strip.height - offset), ""));
    }
    detailMedia.append(detailLink(asset.src, "查看完整大图"), panel);
  });
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  if (playNow && video) video.play().catch(() => {});
}

function syncProject(playNow = false) {
  const id = location.hash.startsWith("#project/") ? location.hash.slice(9) : "";
  const project = projects.find(item => item.id === id);
  if (project) {
    showProject(project, playNow);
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
  syncProject(true);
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
  clearDetailMedia();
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

window.addEventListener("hashchange", () => syncProject());
window.addEventListener("scroll", updateNav, { passive: true });
window.addEventListener("resize", updateNav);
renderProjects();
syncProject();
updateNav();
