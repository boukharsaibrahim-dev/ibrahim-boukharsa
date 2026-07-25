import { validateContactFields } from "../utils/validation.js";

const DEFAULT_FORMSPREE_ENDPOINT = "https://formspree.io/f/mwpwyway";
const FORMSPREE_ENDPOINT = import.meta.env?.VITE_FORMSPREE_ENDPOINT || DEFAULT_FORMSPREE_ENDPOINT;
const RECIPIENT_EMAIL = "boukharsaibrahim@gmail.com";
const SUBJECT_PREFIX = "New Portfolio Message";

export function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const submitButton = form.querySelector(".submit-button");
  const status = document.getElementById("formStatus");
  const fields = {
    fullName: document.getElementById("fullName"),
    email: document.getElementById("email"),
    subject: document.getElementById("subject"),
    message: document.getElementById("message"),
    botcheck: document.getElementById("botcheck")
  };

  let isSubmitting = false;
  let lastSuccessfulSignature = "";

  form.addEventListener("input", (event) => {
    if (!(event.target instanceof HTMLInputElement) && !(event.target instanceof HTMLTextAreaElement)) return;
    clearFieldError(event.target.id);
    setStatus(status, "", "");
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    const values = getFormValues(fields);
    const validation = validateContactFields(values);
    clearAllErrors(fields);

    if (values.botcheck) {
      setStatus(status, "Your message could not be sent. Please try again.", "error");
      return;
    }

    if (!validation.isValid) {
      renderErrors(validation.errors);
      setStatus(status, "Please complete the required fields before sending.", "error");
      focusFirstInvalidField(fields, validation.errors);
      return;
    }

    const signature = JSON.stringify(values);
    if (signature === lastSuccessfulSignature) {
      setStatus(status, "This message has already been sent.", "success");
      return;
    }

    try {
      isSubmitting = true;
      setButtonLoading(submitButton, true);
      setStatus(status, "Sending...", "loading");

      const response = await sendToFormspree(values);

      if (!response.success) {
        throw new Error(response.message || "Formspree rejected the message.");
      }

      lastSuccessfulSignature = signature;
      form.reset();
      setStatus(status, "Thank you. Your message was sent successfully.", "success");
    } catch (error) {
      setStatus(status, "Sorry, the message could not be sent. Please try again later.", "error");
    } finally {
      isSubmitting = false;
      setButtonLoading(submitButton, false);
    }
  });
}

async function sendToFormspree(values) {
  const payload = {
    name: values.name,
    email: values.email,
    _replyto: values.email,
    _subject: `${SUBJECT_PREFIX}: ${values.subject}`,
    subject: values.subject,
    message: values.message,
    destination: RECIPIENT_EMAIL,
    botcheck: values.botcheck
  };

  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  let data = {};
  try {
    data = await response.json();
  } catch {
    data = { ok: false, message: "Invalid response from Formspree." };
  }

  if (!response.ok) {
    return {
      success: false,
      message: getFormspreeError(data) || `Request failed with status ${response.status}.`
    };
  }

  return { success: true, data };
}

function getFormspreeError(data) {
  if (typeof data?.error === "string") return data.error;
  if (Array.isArray(data?.errors) && data.errors.length > 0) {
    return data.errors.map((error) => error.message || error.code).filter(Boolean).join(" ");
  }
  return data?.message || "";
}

function getFormValues(fields) {
  return {
    name: fields.fullName?.value.trim() || "",
    email: fields.email?.value.trim() || "",
    subject: fields.subject?.value.trim() || "",
    message: fields.message?.value.trim() || "",
    botcheck: fields.botcheck?.value.trim() || ""
  };
}

function renderErrors(errors) {
  Object.entries(errors).forEach(([fieldId, message]) => {
    const error = document.getElementById(`${fieldId}Error`);
    const field = document.getElementById(fieldId);
    if (error) error.textContent = message;
    field?.setAttribute("aria-invalid", "true");
  });
}

function clearAllErrors(fields) {
  Object.values(fields).forEach((field) => {
    if (!field?.id) return;
    clearFieldError(field.id);
  });
}

function clearFieldError(fieldId) {
  const error = document.getElementById(`${fieldId}Error`);
  const field = document.getElementById(fieldId);
  if (error) error.textContent = "";
  field?.removeAttribute("aria-invalid");
}

function focusFirstInvalidField(fields, errors) {
  const firstInvalidId = Object.keys(errors)[0];
  if (!firstInvalidId) return;
  fields[firstInvalidId]?.focus();
}

function setButtonLoading(button, isLoading) {
  if (!button) return;
  button.disabled = isLoading;
  button.textContent = isLoading ? "Sending..." : "Send message";
}

function setStatus(status, message, type) {
  if (!status) return;
  status.textContent = message;
  status.dataset.state = type;
}
