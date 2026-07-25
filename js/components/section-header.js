export function initSectionHeaders() {
  document.querySelectorAll("[data-section-header]").forEach((header) => {
    if (header.classList.contains("section-header")) return;

    const eyebrow = header.querySelector("span");
    const title = header.querySelector("h2");
    const description = header.querySelector("p");

    if (!title) return;

    const centered = header.classList.contains("centered");
    const compact = header.classList.contains("compact");
    const reveal = header.classList.contains("reveal");
    const titleMarkup = title.outerHTML.replace("<h2", "<h2 class=\"section-title\"");
    const descriptionMarkup = description
      ? description.outerHTML.replace("<p", "<p class=\"section-description\"")
      : "";

    header.className = [
      "section-header",
      centered ? "centered" : "",
      compact ? "compact" : "",
      reveal ? "reveal" : ""
    ].filter(Boolean).join(" ");
    header.dataset.sectionHeader = "";

    header.innerHTML = createSectionHeader({
      eyebrow: eyebrow?.outerHTML || "",
      title: titleMarkup,
      description: descriptionMarkup
    });
  });
}

export function createSectionHeader({ eyebrow, title, description, showMouseIndicator = true, showTitleDecoration = true }) {
  return `
    ${eyebrow}
    ${showMouseIndicator ? `
      <div class="scroll-indicator" aria-hidden="true">
        <div class="mouse">
          <span class="mouse-wheel"></span>
        </div>
        <div class="scroll-path">
          <span class="scroll-dash"></span>
          <span class="scroll-particle"></span>
          <span class="scroll-end"></span>
        </div>
      </div>
    ` : ""}
    ${title}
    ${showTitleDecoration ? `
      <div class="title-decoration" aria-hidden="true">
        <span class="title-dot"></span>
        <span class="title-line"></span>
        <span class="title-dot"></span>
      </div>
    ` : ""}
    ${description}
  `;
}
