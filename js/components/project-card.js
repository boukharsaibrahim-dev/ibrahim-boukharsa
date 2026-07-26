import { renderProjectActions } from "./project-actions.js";

export function renderFeaturedProjectCard(project) {
  return `
    <article class="project-card reveal">
      ${renderProjectMedia(project)}
      <div class="project-body">
        <p class="project-category">${escapeHtml(project.category)}</p>
        <h3>${escapeHtml(project.name)}</h3>
        <p>${escapeHtml(project.description)}</p>
        <div class="project-tags">${project.technologies.slice(0, 4).map(renderTag).join("")}</div>
        <p class="project-status">Status: ${escapeHtml(project.status)}</p>
        ${renderPrivateRepositoryHint(project)}
        ${renderProjectActions(project)}
      </div>
    </article>
  `;
}

function renderProjectMedia(project) {
  if (!project.image) {
    return `<div class="project-media" data-cover="${escapeHtml(project.cover)}" role="img" aria-label="${escapeHtml(project.name)} cover visual"></div>`;
  }

  return `
    <div class="project-media project-media-image" data-cover="${escapeHtml(project.cover)}">
      <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.name)} app screens" loading="lazy">
    </div>
  `;
}

function renderPrivateRepositoryHint(project) {
  if (project.github?.type !== "private-preview") return "";

  return `<p class="project-private-note">Private repository - preview available</p>`;
}

function renderTag(value) {
  const icon = technologyIcons[value] || "fa-solid fa-code";
  return `
    <span class="project-tag technology-icon-badge" role="img" aria-label="${escapeHtml(value)}" title="${escapeHtml(value)}">
      <i class="${escapeHtml(icon)}" aria-hidden="true"></i>
    </span>
  `;
}

const technologyIcons = {
  Flutter: "devicon-flutter-plain colored",
  Firebase: "devicon-firebase-plain colored",
  Provider: "fa-solid fa-layer-group",
  GoRouter: "fa-solid fa-route",
  PHP: "devicon-php-plain colored",
  MySQL: "devicon-mysql-plain colored",
  "REST API": "fa-solid fa-plug",
  Git: "devicon-git-plain colored",
  "Clean Architecture": "fa-solid fa-diagram-project",
  "Firebase Authentication": "fa-solid fa-shield-halved",
  "Cloud Firestore": "fa-solid fa-database",
  "Firebase Cloud Messaging": "fa-solid fa-bell"
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
