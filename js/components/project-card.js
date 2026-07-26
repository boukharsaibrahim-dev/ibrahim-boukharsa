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

export function renderOtherProjectCard(project) {
  return `
    <article class="other-card">
      <p class="project-category">${escapeHtml(project.category)}</p>
      <h3>${escapeHtml(project.name)}</h3>
      <p>${escapeHtml(project.description)}</p>
      <div class="project-tags">${project.technologies.slice(0, 4).map(renderTag).join("")}</div>
      <p class="project-status">Status: ${escapeHtml(project.status)}</p>
    </article>
  `;
}

function renderTag(value) {
  return `<span class="project-tag">${escapeHtml(value)}</span>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
