import { renderProjectGitHubAction } from "./project-github-action.js";

export function renderProjectActions(project) {
  const actions = [
    renderProjectGitHubAction(project),
    renderCaseStudyAction(project),
    renderScreenshotsAction(project)
  ].filter(Boolean);

  if (!actions.length) return "";

  return `<div class="project-actions">${actions.join("")}</div>`;
}

function renderCaseStudyAction(project) {
  if (!project.featured || !project.details || !project.features?.length) return "";

  return `
    <button
      class="project-action project-action-primary"
      type="button"
      data-case-study="${escapeHtml(project.id)}"
      aria-label="View ${escapeHtml(project.name)} case study"
    >
      <i class="fa-solid fa-file-lines" aria-hidden="true"></i>
      <span data-i18n="project.caseStudy">Case Study</span>
    </button>
  `;
}

function renderScreenshotsAction(project) {
  const count = project.screenshots?.length || 0;
  if (!count) return "";

  return `
    <button
      class="project-action project-action-tertiary"
      type="button"
      data-project-gallery="${escapeHtml(project.id)}"
      aria-label="View ${count} screenshots of ${escapeHtml(project.name)}"
    >
      <i class="fa-solid fa-images" aria-hidden="true"></i>
      <span data-screenshot-count="${count}">Screenshots (${count})</span>
    </button>
  `;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
