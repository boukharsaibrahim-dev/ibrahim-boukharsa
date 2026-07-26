let previousFocus;

export function initProjectCaseStudies(projects) {
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-case-study]");
    if (!button) return;

    const project = projects.find((item) => item.id === button.dataset.caseStudy);
    if (project) openProjectCaseStudy(project, button);
  });

  document.getElementById("dialogClose")?.addEventListener("click", () => {
    document.getElementById("projectDialog")?.close();
  });

  const dialog = document.getElementById("projectDialog");
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog?.addEventListener("keydown", trapDialogFocus);
  dialog?.addEventListener("close", () => {
    document.body.classList.remove("case-study-open");
    previousFocus?.focus();
  });
}

export function openProjectCaseStudy(project, trigger = document.activeElement) {
  const dialog = document.getElementById("projectDialog");
  const content = document.getElementById("projectDialogContent");
  if (!dialog || !content) return;
  previousFocus = trigger;

  content.innerHTML = `
    <p class="project-category">${escapeHtml(project.category)}</p>
    <h2 id="projectDialogTitle">${escapeHtml(project.name)} Case Study</h2>
    <div class="project-media dialog-cover" data-cover="${escapeHtml(project.cover)}" role="img" aria-label="${escapeHtml(project.name)} cover visual"></div>
    ${caseStudySection("Project overview", [project.details || project.description])}
    ${project.target ? caseStudySection("Target users", [project.target]) : ""}
    ${project.role ? caseStudySection("My role", [project.role]) : ""}
    ${caseStudySection("Main features", project.features)}
    ${caseStudySection("Technology stack", project.technologies)}
    ${project.architecture ? caseStudySection("Architecture", [project.architecture]) : ""}
    ${caseStudySection("Main development challenges", project.challenges)}
    ${caseStudySection("Solutions implemented", project.solutions)}
    ${caseStudySection("Lessons learned", project.lessons)}
    ${project.screenshots?.length ? caseStudySection("Screenshots", project.screenshots.map((_, index) => `Screenshot ${index + 1}`)) : ""}
    ${project.github?.type === "public" && project.github.url ? `<div class="dialog-section"><a class="project-action project-action-secondary" href="${escapeHtml(project.github.url)}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github" aria-hidden="true"></i><span>GitHub repository</span></a></div>` : ""}
  `;

  dialog.showModal();
  document.body.classList.add("case-study-open");
  document.getElementById("dialogClose")?.focus();
}

function caseStudySection(title, values = []) {
  const items = values.filter(Boolean);
  if (!items.length) return "";

  return `
    <div class="dialog-section">
      <h4>${escapeHtml(title)}</h4>
      ${items.length === 1
        ? `<p>${escapeHtml(items[0])}</p>`
        : `<ul class="check-list">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`}
    </div>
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

function trapDialogFocus(event) {
  if (event.key !== "Tab") return;

  const dialog = document.getElementById("projectDialog");
  const focusable = [...dialog.querySelectorAll("button, a[href]")]
    .filter((element) => !element.disabled && !element.hidden);
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (!first || !last) return;

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}
