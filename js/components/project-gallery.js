let galleryDialog;
let galleryImage;
let galleryTitle;
let galleryCounter;
let galleryPreviousButton;
let galleryNextButton;
let previousFocus;
let activeProject;
let activeIndex = 0;

export function initProjectGallery(projects) {
  createGalleryDialog();

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-project-gallery]");
    if (!button) return;

    const project = projects.find((item) => item.id === button.dataset.projectGallery);
    if (project?.screenshots?.length) openProjectGallery(project, button);
  });
}

function createGalleryDialog() {
  if (galleryDialog) return;

  document.body.insertAdjacentHTML("beforeend", `
    <dialog class="project-gallery-dialog" id="projectGalleryDialog" aria-labelledby="projectGalleryTitle">
      <div class="project-gallery-inner">
        <button class="project-gallery-close" type="button" aria-label="Close screenshots gallery">
          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
        <h3 id="projectGalleryTitle"></h3>
        <div class="project-gallery-stage">
          <button class="project-gallery-nav previous" type="button" aria-label="Previous screenshot">
            <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
          </button>
          <img class="project-gallery-image" alt="">
          <button class="project-gallery-nav next" type="button" aria-label="Next screenshot">
            <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
          </button>
        </div>
        <p class="project-gallery-counter" aria-live="polite"></p>
      </div>
    </dialog>
  `);

  galleryDialog = document.getElementById("projectGalleryDialog");
  galleryImage = galleryDialog.querySelector(".project-gallery-image");
  galleryTitle = galleryDialog.querySelector("#projectGalleryTitle");
  galleryCounter = galleryDialog.querySelector(".project-gallery-counter");
  galleryPreviousButton = galleryDialog.querySelector(".project-gallery-nav.previous");
  galleryNextButton = galleryDialog.querySelector(".project-gallery-nav.next");

  galleryDialog.querySelector(".project-gallery-close").addEventListener("click", closeProjectGallery);
  galleryPreviousButton.addEventListener("click", showPreviousScreenshot);
  galleryNextButton.addEventListener("click", showNextScreenshot);
  galleryDialog.addEventListener("click", (event) => {
    if (event.target === galleryDialog) closeProjectGallery();
  });
  galleryDialog.addEventListener("keydown", handleGalleryKeydown);
  galleryDialog.addEventListener("close", () => {
    document.body.classList.remove("gallery-open");
    previousFocus?.focus();
  });
}

function openProjectGallery(project, trigger) {
  activeProject = project;
  activeIndex = 0;
  previousFocus = trigger || document.activeElement;
  galleryTitle.textContent = `${project.name} Screenshots`;
  renderActiveScreenshot();
  galleryDialog.showModal();
  document.body.classList.add("gallery-open");
  galleryDialog.querySelector(".project-gallery-close").focus();
}

function closeProjectGallery() {
  galleryDialog?.close();
}

function showPreviousScreenshot() {
  activeIndex = (activeIndex - 1 + activeProject.screenshots.length) % activeProject.screenshots.length;
  renderActiveScreenshot();
}

function showNextScreenshot() {
  activeIndex = (activeIndex + 1) % activeProject.screenshots.length;
  renderActiveScreenshot();
}

function renderActiveScreenshot() {
  const screenshot = activeProject.screenshots[activeIndex];
  const src = typeof screenshot === "string" ? screenshot : screenshot.src;
  const alt = typeof screenshot === "string"
    ? `${activeProject.name} screenshot ${activeIndex + 1}`
    : screenshot.alt || `${activeProject.name} screenshot ${activeIndex + 1}`;

  galleryImage.src = src;
  galleryImage.alt = alt;
  galleryCounter.textContent = `${activeIndex + 1} / ${activeProject.screenshots.length}`;
}

function handleGalleryKeydown(event) {
  if (event.key === "Escape") {
    event.preventDefault();
    closeProjectGallery();
    return;
  }

  if (event.key === "ArrowLeft") {
    event.preventDefault();
    showPreviousScreenshot();
    return;
  }

  if (event.key === "ArrowRight") {
    event.preventDefault();
    showNextScreenshot();
    return;
  }

  if (event.key !== "Tab") return;

  const focusable = [...galleryDialog.querySelectorAll("button")]
    .filter((element) => !element.disabled);
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}
