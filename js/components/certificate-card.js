export function renderCertificateCard(certificate, { clone = false } = {}) {
  const credential = certificate.credentialUrl
    ? `<a class="credential-link" href="${escapeHtml(certificate.credentialUrl)}" target="_blank" rel="noopener noreferrer" data-i18n="cert.viewCredential">View credential</a>`
    : "";

  return `
    <article class="certificate-card" data-certificate-id="${escapeHtml(certificate.id)}"${clone ? ' tabindex="-1"' : ""}>
      <button class="certificate-image-button" type="button" data-certificate-action="${escapeHtml(certificate.id)}"${clone ? ' tabindex="-1"' : ""}>
        <img
          src="${escapeHtml(certificate.image)}"
          alt="Certificate: ${escapeHtml(certificate.title)} by ${escapeHtml(certificate.issuer)}"
          loading="lazy"
        >
        <span class="certificate-image-fallback">Certificate image pending</span>
      </button>

      <div class="certificate-content">
        <p class="certificate-category">${escapeHtml(certificate.category)}</p>
        <h3 class="certificate-title">${escapeHtml(certificate.title)}</h3>
        <p class="certificate-issuer">${escapeHtml(certificate.issuer)}</p>

        <div class="certificate-actions">
          <button class="view-certificate-button" type="button" data-certificate-action="${escapeHtml(certificate.id)}"${clone ? ' tabindex="-1"' : ""} data-i18n="cert.viewCertificate">View certificate</button>
          ${credential}
        </div>
      </div>
    </article>
  `;
}

export function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
