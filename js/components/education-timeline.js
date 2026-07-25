import { educationEntries } from "../data/education.js";

export function renderEducationTimeline() {
  const root = document.getElementById("educationTimeline");
  if (!root) return;

  root.innerHTML = educationEntries.map(renderTimelineItem).join("");
}

function renderTimelineItem(entry, index) {
  const side = index % 2 === 0 ? "right" : "left";
  const iconLabel = `${entry.label} education icon`;

  return `
    <li class="education-timeline-item education-timeline-item--${side} reveal">
      <div class="education-date" aria-label="Education period">${escapeHtml(entry.period)}</div>
      <div class="education-dot" aria-hidden="true"></div>
      <article class="education-timeline-card">
        <div class="education-card-topline">
          <span class="education-icon" aria-label="${escapeHtml(iconLabel)}">
            <i class="${escapeHtml(entry.icon)}" aria-hidden="true"></i>
          </span>
          <span class="education-label">${escapeHtml(entry.label)}</span>
        </div>
        <h3>${escapeHtml(entry.title)}</h3>
        <p class="education-institution">${escapeHtml(entry.institution)}</p>
        <p class="education-period">${escapeHtml(entry.period)}</p>
        ${entry.specialization ? `<p class="education-specialization"><strong>Specialization:</strong> ${escapeHtml(entry.specialization)}</p>` : ""}
        <p class="education-description">${escapeHtml(entry.description)}</p>
      </article>
    </li>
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
