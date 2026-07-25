import { certifications } from "../data/certifications.js";
import { renderCertificateCard } from "./certificate-card.js";
import { initCertificateLightbox, openCertificateLightbox } from "./certificate-lightbox.js";

export function initCertificationMarquee() {
  const shell = document.getElementById("certificateMarquee");
  const track = document.getElementById("certificationTrack");
  if (!shell || !track) return;

  const cards = certifications.map((certificate) => renderCertificateCard(certificate)).join("");
  const clones = certifications.map((certificate) => renderCertificateCard(certificate, { clone: true })).join("");
  track.innerHTML = `
    <div class="certificate-marquee-group">${cards}</div>
    <div class="certificate-marquee-group" aria-hidden="true">${clones}</div>
  `;

  initCertificateLightbox();
  initCertificateActions(track);
  initCertificateImageFallbacks(track);
  initCertificateDrag(shell, track);
}

function initCertificateActions(root) {
  root.addEventListener("click", (event) => {
    if (root.dataset.dragged === "true") {
      event.preventDefault();
      root.dataset.dragged = "false";
      return;
    }

    const button = event.target.closest("[data-certificate-action]");
    if (!button) return;

    const certificate = certifications.find((item) => item.id === button.dataset.certificateAction);
    if (certificate) openCertificateLightbox(certificate, button);
  });
}

function initCertificateImageFallbacks(root) {
  root.querySelectorAll(".certificate-image-button img").forEach((image) => {
    image.addEventListener("load", () => {
      image.closest(".certificate-image-button")?.classList.add("has-image");
    });

    image.addEventListener("error", () => {
      image.closest(".certificate-image-button")?.classList.add("image-missing");
      image.removeAttribute("src");
    });
  });
}

function initCertificateDrag(shell, track) {
  let isDragging = false;
  let didDrag = false;
  let startX = 0;
  let startScrollLeft = 0;

  shell.addEventListener("pointerdown", (event) => {
    isDragging = true;
    didDrag = false;
    startX = event.clientX;
    startScrollLeft = shell.scrollLeft;
    shell.classList.add("dragging");
    track.style.animationPlayState = "paused";
    shell.setPointerCapture?.(event.pointerId);
  });

  shell.addEventListener("pointermove", (event) => {
    if (!isDragging) return;
    if (Math.abs(event.clientX - startX) > 6) didDrag = true;
    event.preventDefault();
    shell.scrollLeft = startScrollLeft - (event.clientX - startX);
  });

  const stopDragging = () => {
    if (!isDragging) return;
    isDragging = false;
    if (didDrag) {
      track.dataset.dragged = "true";
      window.setTimeout(() => {
        track.dataset.dragged = "false";
      }, 0);
    }
    shell.classList.remove("dragging");
    track.style.animationPlayState = "";
  };

  shell.addEventListener("pointerup", stopDragging);
  shell.addEventListener("pointercancel", stopDragging);
  shell.addEventListener("pointerleave", stopDragging);
}
