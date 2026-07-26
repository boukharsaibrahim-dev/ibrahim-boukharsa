export function renderProjectGitHubAction(project) {
  const github = project.github || { type: project.githubUrl ? "public" : "hidden", url: project.githubUrl };

  if (github.type === "public" && isValidUrl(github.url)) {
    return `
      <a
        class="project-action project-action-secondary"
        href="${escapeHtml(github.url)}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open ${escapeHtml(project.name)} GitHub repository"
      >
        <i class="fa-brands fa-github" aria-hidden="true"></i>
        <span data-i18n="project.github">GitHub</span>
        <i class="fa-solid fa-arrow-up-right-from-square external-indicator" aria-hidden="true"></i>
      </a>
    `;
  }

  if (github.type === "private-preview" && github.previewImage) {
    return `
      <button
        class="project-action project-action-secondary project-action-private"
        type="button"
        data-private-repository="${escapeHtml(project.id)}"
        aria-label="View ${escapeHtml(project.name)} private GitHub repository preview"
      >
        <i class="fa-brands fa-github" aria-hidden="true"></i>
        <span data-i18n="project.github">GitHub</span>
        <span class="private-badge"><i class="fa-solid fa-lock" aria-hidden="true"></i> Private</span>
      </button>
    `;
  }

  return "";
}

function isValidUrl(value) {
  if (!value) return false;

  try {
    const url = new URL(value);
    return url.protocol === "https:";
  } catch {
    return false;
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
