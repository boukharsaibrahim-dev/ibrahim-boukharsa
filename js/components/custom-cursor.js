export function initCustomCursor() {
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!finePointer || reduceMotion) return;

  const cursor = document.createElement("div");
  cursor.className = "custom-cursor";
  cursor.setAttribute("aria-hidden", "true");
  cursor.innerHTML = `
    <span class="custom-cursor-ring"></span>
    <span class="custom-cursor-dot"></span>
  `;
  document.body.append(cursor);
  document.body.classList.add("custom-cursor-enabled");

  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  let ringX = x;
  let ringY = y;

  const moveCursor = () => {
    ringX += (x - ringX) * 0.18;
    ringY += (y - ringY) * 0.18;
    cursor.style.setProperty("--cursor-x", `${x}px`);
    cursor.style.setProperty("--cursor-y", `${y}px`);
    cursor.style.setProperty("--cursor-ring-x", `${ringX}px`);
    cursor.style.setProperty("--cursor-ring-y", `${ringY}px`);
    window.requestAnimationFrame(moveCursor);
  };

  window.requestAnimationFrame(moveCursor);

  window.addEventListener("pointermove", (event) => {
    x = event.clientX;
    y = event.clientY;
    cursor.classList.remove("is-hidden");
  }, { passive: true });

  document.addEventListener("pointerover", (event) => {
    const target = event.target;
    cursor.classList.toggle("is-active", Boolean(target.closest(interactiveSelector)));
    cursor.classList.toggle("is-text", Boolean(target.closest(textSelector)));
  });

  document.addEventListener("pointerdown", () => cursor.classList.add("is-pressed"));
  document.addEventListener("pointerup", () => cursor.classList.remove("is-pressed"));
  document.addEventListener("pointerleave", () => cursor.classList.add("is-hidden"));
  window.addEventListener("blur", () => cursor.classList.add("is-hidden"));
}

const interactiveSelector = [
  "a",
  "button",
  "summary",
  "select",
  "[role='button']",
  ".project-card",
  ".tech-card",
  ".certificate-card",
  ".education-timeline-card",
  ".social-links a"
].join(",");

const textSelector = [
  "input",
  "textarea",
  "select",
  "[contenteditable='true']"
].join(",");
