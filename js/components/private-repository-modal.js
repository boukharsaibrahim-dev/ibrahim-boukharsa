let modal;
let image;
let title;
let note;
let previousFocus;

export function initPrivateRepositoryModal(projects) {
  createPrivateRepositoryModal();

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-private-repository]");
    if (!button) return;

    const project = projects.find((item) => item.id === button.dataset.privateRepository);
    if (project?.github?.type === "private-preview") {
      openPrivateRepositoryModal(project, button);
    }
  });
}

function createPrivateRepositoryModal() {
  if (modal) return;

  document.body.insertAdjacentHTML("beforeend", `
    <dialog class="private-repo-modal" id="privateRepoModal" aria-labelledby="privateRepoTitle" aria-modal="true">
      <div class="private-repo-inner" role="document">
        <button class="private-repo-close" type="button" aria-label="Close private repository preview">
          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
        <div class="private-repo-heading">
          <i class="fa-brands fa-github" aria-hidden="true"></i>
          <div>
            <h3 id="privateRepoTitle"></h3>
            <p>This repository is private. A visual preview is available below.</p>
          </div>
        </div>
        <button class="private-repo-image-button" type="button" aria-label="Toggle larger repository screenshot preview">
          <img
            class="private-repo-image"
            alt="MoneyMaster private GitHub repository preview showing project files, commits, contributors and repository information"
          >
        </button>
        <p class="private-repo-note"></p>
      </div>
    </dialog>
  `);

  modal = document.getElementById("privateRepoModal");
  image = modal.querySelector(".private-repo-image");
  title = modal.querySelector("#privateRepoTitle");
  note = modal.querySelector(".private-repo-note");

  modal.querySelector(".private-repo-close").addEventListener("click", closePrivateRepositoryModal);
  modal.querySelector(".private-repo-image-button").addEventListener("click", () => {
    modal.classList.toggle("expanded");
  });
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closePrivateRepositoryModal();
  });
  modal.addEventListener("keydown", handleModalKeydown);
  modal.addEventListener("close", () => {
    document.body.classList.remove("private-repo-open");
    modal.classList.remove("expanded");
    previousFocus?.focus();
  });
}

function openPrivateRepositoryModal(project, trigger) {
  previousFocus = trigger || document.activeElement;
  title.textContent = `${project.name} - Private GitHub Repository`;
  image.src = project.github.previewImage;
  note.textContent = project.github.note || "Source code access can be provided upon request.";
  modal.showModal();
  document.body.classList.add("private-repo-open");
  modal.querySelector(".private-repo-close").focus();
}

function closePrivateRepositoryModal() {
  modal?.close();
}

function handleModalKeydown(event) {
  if (event.key === "Escape") {
    event.preventDefault();
    closePrivateRepositoryModal();
    return;
  }

  if (event.key !== "Tab") return;

  const focusable = [...modal.querySelectorAll("button")]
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
