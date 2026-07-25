let lightbox;
let image;
let title;
let issuer;
let credential;
let previousFocus;

export function initCertificateLightbox() {
  if (lightbox) return;

  document.body.insertAdjacentHTML("beforeend", `
    <dialog class="certificate-lightbox" id="certificateLightbox" aria-labelledby="certificateLightboxTitle">
      <div class="certificate-lightbox-inner">
        <button class="certificate-lightbox-close" type="button" aria-label="Close certificate">
          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
        <img class="certificate-lightbox-image" alt="">
        <div class="certificate-lightbox-content">
          <h3 id="certificateLightboxTitle"></h3>
          <p></p>
          <a class="credential-link" target="_blank" rel="noopener noreferrer" data-i18n="cert.viewCredential">View credential</a>
        </div>
      </div>
    </dialog>
  `);

  lightbox = document.getElementById("certificateLightbox");
  image = lightbox.querySelector(".certificate-lightbox-image");
  title = lightbox.querySelector("h3");
  issuer = lightbox.querySelector("p");
  credential = lightbox.querySelector(".credential-link");

  lightbox.querySelector(".certificate-lightbox-close").addEventListener("click", closeCertificateLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeCertificateLightbox();
  });
  lightbox.addEventListener("keydown", handleLightboxKeydown);
  lightbox.addEventListener("close", () => {
    document.body.classList.remove("lightbox-open");
    previousFocus?.focus();
  });
}

export function openCertificateLightbox(certificate, trigger) {
  initCertificateLightbox();
  previousFocus = trigger || document.activeElement;

  image.src = certificate.image;
  image.alt = `Certificate: ${certificate.title} by ${certificate.issuer}`;
  title.textContent = certificate.title;
  issuer.textContent = certificate.issuer;

  if (certificate.credentialUrl) {
    credential.hidden = false;
    credential.href = certificate.credentialUrl;
  } else {
    credential.hidden = true;
    credential.removeAttribute("href");
  }

  lightbox.showModal();
  document.body.classList.add("lightbox-open");
  lightbox.querySelector(".certificate-lightbox-close").focus();
}

function closeCertificateLightbox() {
  lightbox?.close();
}

function handleLightboxKeydown(event) {
  if (event.key === "Escape") {
    event.preventDefault();
    closeCertificateLightbox();
    return;
  }

  if (event.key !== "Tab") return;

  const focusable = [...lightbox.querySelectorAll("button, a[href]")]
    .filter((element) => !element.hidden && !element.disabled);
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
