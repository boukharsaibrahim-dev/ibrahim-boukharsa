import { initContactForm } from "./components/contact-form.js";
import { renderEducationTimeline } from "./components/education-timeline.js";
import { initSectionHeaders } from "./components/section-header.js";

const contact = {
  email: "boukharsaibrahim@gmail.com",
  phone: "+212 605 328 081",
  github: "https://github.com/boukharsaibrahim-dev",
  linkedin: "https://www.linkedin.com/in/ibrahim-boukharsa-19500a2a7?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
  whatsapp: "https://wa.me/qr/A6IXHN5WWONQN1",
  cv: "assets/pdf/cv de ibrahim boukharsa.pdf"
};

const projects = [
  {
    id: "smart-marketing-hub",
    featured: true,
    name: "Smart Marketing Hub",
    category: "Final Year Project - Mobile and Web Marketing Management Application",
    target: "Small and medium-sized businesses",
    status: "Academic project",
    cover: "Marketing platform",
    description: "Cross-platform mobile and web application designed to manage marketing services for small and medium-sized businesses.",
    details: "Smart Marketing Hub follows Clean Architecture principles and uses Provider for state management. It includes role-based access control for Administrator, Employee and Client profiles.",
    technologies: ["Flutter", "Firebase", "Provider", "GoRouter", "REST API", "Firebase Authentication", "Cloud Firestore", "Firebase Cloud Messaging", "Clean Architecture"],
    features: [
      "Secure account management with Firebase Authentication",
      "Real-time synchronization using Cloud Firestore",
      "Push notifications using Firebase Cloud Messaging",
      "Role-based access control",
      "Marketing service management",
      "Dashboard and reporting",
      "Analytical interfaces",
      "Responsive mobile and web interface",
      "Navigation using GoRouter",
      "REST API integration"
    ]
  },
  {
    id: "moneymaster",
    featured: true,
    name: "MoneyMaster",
    category: "Mobile Financial Management Application",
    status: "Academic project",
    cover: "Finance app",
    description: "Mobile budget-management application designed to help users monitor expenses and manage personal finances.",
    details: "MoneyMaster uses a client-server architecture with REST API communication and a MySQL database. The user experience is optimized for Android and iOS.",
    technologies: ["Flutter", "PHP", "MySQL", "REST API"],
    features: [
      "Budget tracking",
      "Interactive data visualizations",
      "Expense categorization",
      "Intelligent real-time alerts",
      "Client-server architecture",
      "REST API communication",
      "MySQL database",
      "User experience optimized for Android and iOS"
    ]
  },
  {
    id: "coffee-shop",
    featured: false,
    name: "Coffee Shop",
    category: "Web project",
    status: "Existing portfolio project",
    description: "Responsive web project for presenting cafe products and reservation-oriented content.",
    technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"]
  },
  {
    id: "hotel-management",
    featured: false,
    name: "Hotel Management",
    category: "Web project",
    status: "Existing portfolio project",
    description: "Hotel management web application concept with reservations, rooms, clients and billing workflows.",
    technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"]
  },
  {
    id: "stock-management",
    featured: false,
    name: "Stock Management Application",
    category: "Desktop project",
    status: "Existing portfolio project",
    description: "Desktop stock management application with a graphical interface and local data storage.",
    technologies: ["Python", "SQLite"]
  },
  {
    id: "personal-portfolio",
    featured: false,
    name: "Personal Portfolio",
    category: "Portfolio website",
    status: "Current website",
    description: "Responsive personal portfolio presenting professional profile, projects and contact options.",
    technologies: ["HTML5", "CSS3", "JavaScript"]
  }
];

const technologies = [
  ["Flutter", "devicon-flutter-plain colored"],
  ["Dart", "devicon-dart-plain colored"],
  ["Kotlin", "devicon-kotlin-plain colored"],
  ["Java", "devicon-java-plain colored"],
  ["Firebase", "devicon-firebase-plain colored"],
  ["PHP", "devicon-php-plain colored"],
  ["HTML5", "devicon-html5-plain colored"],
  ["CSS3", "devicon-css3-plain colored"],
  ["JavaScript", "devicon-javascript-plain colored"],
  ["MySQL", "devicon-mysql-plain colored"],
  ["SQLite", "devicon-sqlite-plain colored"],
  ["Python", "devicon-python-plain colored"],
  ["C++", "devicon-cplusplus-plain colored"],
  ["Git", "devicon-git-plain colored"],
  ["GitHub", "devicon-github-original colored"],
  ["Figma", "devicon-figma-plain colored"],
  ["Postman", "devicon-postman-plain colored"],
  ["Jira", "devicon-jira-plain colored"],
  ["Android Studio", "devicon-androidstudio-plain colored"],
  ["VS Code", "devicon-vscode-plain colored"]
];

const certifications = [
  ["Web Development", "Udemy", "Web development"],
  ["Algorithms - Level 1", "Programming Advices", "Algorithms"],
  ["Algorithms - Level 2", "Programming Advices", "Algorithms"],
  ["Algorithms - Level 3", "Programming Advices", "Algorithms"],
  ["C++ - Level 1", "Programming Advices", "Programming"],
  ["C++ - Level 2", "Programming Advices", "Programming"]
];

const translations = {
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.technologies": "Technologies",
    "nav.education": "Education",
    "nav.contact": "Contact",
    "nav.cv": "Download CV",
    "hero.badge": "Available for Junior Mobile & Web Developer opportunities",
    "hero.greeting": "Hello, I'm",
    "hero.role": "Mobile Application Developer",
    "hero.subrole": "Junior Mobile & Web Developer",
    "hero.description": "I build performant and user-friendly cross-platform applications using Flutter, Firebase, clean architecture and modern web technologies.",
    "hero.projects": "View My Projects",
    "hero.cv": "Download My CV",
    "hero.contact": "Contact Me",
    "hero.focus": "Main focus",
    "about.label": "ABOUT ME",
    "about.title": "Building useful and scalable digital experiences",
    "about.description": "A focused profile of my development approach, strengths and technical direction.",
    "about.p1": "I am a Junior Mobile & Web Developer with practical experience in developing performance-oriented cross-platform applications, clean architecture and user-centered interfaces.",
    "about.p2": "I have solid knowledge of mobile development using Flutter, Dart, Java and Kotlin, as well as real-time applications with multiple user roles.",
    "about.p3": "I am rigorous, autonomous, results-oriented and motivated to join a dynamic technical team where I can contribute to impactful digital products and continue improving my skills.",
    "experience.label": "EXPERIENCE",
    "experience.title": "Professional Experience",
    "experience.description": "Practical work in mobile development, teamwork and delivery inside a professional environment.",
    "experience.context": "Contributed to client mobile applications in a real professional environment, collaborating with a technical team using Agile methodology.",
    "projects.label": "PROJECTS",
    "projects.title": "Featured Projects",
    "projects.description": "Selected applications and digital products built with a focus on usability, structure and real workflows.",
    "projects.other": "Other Projects",
    "tech.label": "MY TECH STACK",
    "tech.title": "Technologies I Use",
    "tech.description": "Technologies, frameworks and tools I use to build modern mobile and web applications.",
    "education.label": "EDUCATION",
    "education.title": "Education and Training",
    "education.description": "My academic journey and professional training in digital development, mobile applications and entrepreneurship.",
    "cert.label": "CERTIFICATIONS",
    "cert.title": "Certifications and Continuous Learning",
    "cert.description": "Continuous learning milestones that strengthen my programming and web development foundation.",
    "contact.label": "CONTACT",
    "contact.title": "Let's build something useful together",
    "contact.description": "I am open to Junior Mobile Developer, Junior Web Developer, Flutter Developer and collaborative project opportunities.",
    "form.name": "Full name",
    "form.email": "Email Address",
    "form.subject": "Subject",
    "form.message": "Message",
    "form.submit": "Send message",
    "footer.top": "Back to top"
  },
  fr: {
    "nav.home": "Accueil",
    "nav.about": "A propos",
    "nav.experience": "Experience",
    "nav.projects": "Projets",
    "nav.technologies": "Technologies",
    "nav.education": "Formation",
    "nav.contact": "Contact",
    "nav.cv": "Telecharger CV",
    "hero.badge": "Disponible pour des opportunites Junior Mobile & Web Developer",
    "hero.greeting": "Bonjour, je suis",
    "hero.role": "Developpeur d'applications mobiles",
    "hero.subrole": "Junior Mobile & Web Developer",
    "hero.description": "Je cree des applications multiplateformes performantes et agreables a utiliser avec Flutter, Firebase, clean architecture et des technologies web modernes.",
    "hero.projects": "Voir mes projets",
    "hero.cv": "Telecharger mon CV",
    "hero.contact": "Me contacter",
    "hero.focus": "Objectif principal",
    "about.label": "A PROPOS",
    "about.title": "Construire des experiences digitales utiles et evolutives",
    "about.description": "Un apercu clair de mon approche de developpement, de mes points forts et de ma direction technique.",
    "about.p1": "Je suis Junior Mobile & Web Developer avec une experience pratique dans le developpement d'applications multiplateformes orientees performance, clean architecture et interfaces centrees utilisateur.",
    "about.p2": "J'ai de solides connaissances en developpement mobile avec Flutter, Dart, Java et Kotlin, ainsi qu'en applications temps reel avec plusieurs roles utilisateur.",
    "about.p3": "Je suis rigoureux, autonome, oriente resultats et motive a rejoindre une equipe technique dynamique ou je peux contribuer a des produits digitaux utiles et continuer a progresser.",
    "experience.label": "EXPERIENCE",
    "experience.title": "Experience professionnelle",
    "experience.description": "Experience pratique en developpement mobile, travail d'equipe et livraison dans un environnement professionnel.",
    "experience.context": "Contribution a des applications mobiles clients dans un environnement professionnel reel, en collaboration avec une equipe technique selon une methodologie Agile.",
    "projects.label": "PROJETS",
    "projects.title": "Projets principaux",
    "projects.description": "Applications et produits digitaux selectionnes, construits avec une attention particuliere a l'utilisabilite et aux vrais workflows.",
    "projects.other": "Autres projets",
    "tech.label": "STACK TECHNIQUE",
    "tech.title": "Technologies utilisees",
    "tech.description": "Technologies, frameworks et outils que j'utilise pour construire des applications mobiles et web modernes.",
    "education.label": "FORMATION",
    "education.title": "Education et formation",
    "education.description": "Mon parcours academique et ma formation professionnelle en developpement digital, applications mobiles et entrepreneuriat.",
    "cert.label": "CERTIFICATIONS",
    "cert.title": "Certifications et apprentissage continu",
    "cert.description": "Etapes d'apprentissage continu qui renforcent mes bases en programmation et developpement web.",
    "contact.label": "CONTACT",
    "contact.title": "Construisons quelque chose d'utile ensemble",
    "contact.description": "Je suis ouvert aux opportunites Junior Mobile Developer, Junior Web Developer, Flutter Developer et aux projets collaboratifs.",
    "form.name": "Nom complet",
    "form.email": "Adresse email",
    "form.subject": "Sujet",
    "form.message": "Message",
    "form.submit": "Envoyer le message",
    "footer.top": "Retour en haut"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initSplash();
  initTheme();
  initLanguage();
  initSectionHeaders();
  initNavigation();
  initReveal();
  renderProjects();
  renderTechnologies();
  renderEducationTimeline();
  initReveal();
  renderCertifications();
  initTechnologyDrag();
  initContactForm();
});

function initSplash() {
  const splash = document.getElementById("splashScreen");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!splash || reduceMotion || sessionStorage.getItem("ibSplashSeen") === "true") {
    document.body.classList.add("splash-done");
    splash?.classList.add("hidden");
    return;
  }

  document.body.classList.add("splash-active");
  sessionStorage.setItem("ibSplashSeen", "true");

  window.setTimeout(() => {
    splash.classList.add("hidden");
    document.body.classList.remove("splash-active");
    document.body.classList.add("splash-done");
  }, 1850);
}

function initTheme() {
  const toggle = document.getElementById("themeToggle");
  const saved = localStorage.getItem("theme") || "dark";
  applyTheme(saved);
  toggle?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("theme", next);
  });
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const toggle = document.getElementById("themeToggle");
  if (!toggle) return;
  const isDark = theme === "dark";
  toggle.innerHTML = `<i class="fa-solid ${isDark ? "fa-sun" : "fa-moon"}" aria-hidden="true"></i>`;
  toggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
}

function initLanguage() {
  const select = document.getElementById("languageSelect");
  const saved = localStorage.getItem("language") || "en";
  if (select) select.value = saved;
  applyLanguage(saved);
  select?.addEventListener("change", (event) => {
    applyLanguage(event.target.value);
    localStorage.setItem("language", event.target.value);
  });
}

function applyLanguage(language) {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    const value = translations[language]?.[key] || translations.en[key];
    if (value) element.textContent = value;
  });
}

function initNavigation() {
  const header = document.getElementById("siteHeader");
  const menuButton = document.getElementById("menuButton");
  const navPanel = document.getElementById("navPanel");
  const links = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("[data-section]")];

  const syncHeader = () => header?.classList.toggle("scrolled", window.scrollY > 12);
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    navPanel?.classList.toggle("open", !open);
    header?.classList.toggle("menu-active", !open);
    document.body.classList.toggle("menu-open", !open);
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      menuButton?.setAttribute("aria-expanded", "false");
      navPanel?.classList.remove("open");
      header?.classList.remove("menu-active");
      document.body.classList.remove("menu-open");
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 });

  sections.forEach((section) => observer.observe(section));
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -70px 0px" });

  items.forEach((item) => observer.observe(item));
}

function renderProjects() {
  const featuredRoot = document.getElementById("featuredProjects");
  const otherRoot = document.getElementById("otherProjects");
  if (!featuredRoot || !otherRoot) return;

  featuredRoot.innerHTML = projects.filter((project) => project.featured).map((project) => `
    <article class="project-card reveal">
      <div class="project-media" data-cover="${escapeHtml(project.cover)}" role="img" aria-label="${escapeHtml(project.name)} cover visual"></div>
      <div class="project-body">
        <p class="project-category">${escapeHtml(project.category)}</p>
        <h3>${escapeHtml(project.name)}</h3>
        <p>${escapeHtml(project.description)}</p>
        <div class="project-tags">${project.technologies.slice(0, 4).map(tag).join("")}</div>
        <p class="project-status">Status: ${escapeHtml(project.status)}</p>
        <div class="project-actions">
          <button class="button button-secondary" type="button" data-project="${project.id}">View details</button>
        </div>
      </div>
    </article>
  `).join("");

  otherRoot.innerHTML = projects.filter((project) => !project.featured).map((project) => `
    <article class="other-card">
      <p class="project-category">${escapeHtml(project.category)}</p>
      <h3>${escapeHtml(project.name)}</h3>
      <p>${escapeHtml(project.description)}</p>
      <div class="project-tags">${project.technologies.slice(0, 4).map(tag).join("")}</div>
      <p class="project-status">Status: ${escapeHtml(project.status)}</p>
    </article>
  `).join("");

  featuredRoot.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => openProjectDialog(button.dataset.project));
  });

  initReveal();
}

function openProjectDialog(projectId) {
  const project = projects.find((item) => item.id === projectId);
  const dialog = document.getElementById("projectDialog");
  const content = document.getElementById("projectDialogContent");
  if (!project || !dialog || !content) return;

  content.innerHTML = `
    <p class="project-category">${escapeHtml(project.category)}</p>
    <h2 id="projectDialogTitle">${escapeHtml(project.name)}</h2>
    <div class="project-media dialog-cover" data-cover="${escapeHtml(project.cover)}" role="img" aria-label="${escapeHtml(project.name)} cover visual"></div>
    <p>${escapeHtml(project.details || project.description)}</p>
    ${project.target ? `<p><strong>Target:</strong> ${escapeHtml(project.target)}</p>` : ""}
    <div class="dialog-section">
      <h4>Key features</h4>
      <ul class="check-list">${project.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join("")}</ul>
    </div>
    <div class="dialog-section">
      <h4>Technologies</h4>
      <div class="tag-row">${project.technologies.map(tag).join("")}</div>
    </div>
  `;

  dialog.showModal();
}

document.getElementById("dialogClose")?.addEventListener("click", () => {
  document.getElementById("projectDialog")?.close();
});

function renderTechnologies() {
  const root = document.getElementById("technologyTrack");
  if (!root) return;
  const cards = technologies.map(([name, icon]) => `
    <article class="tech-card" aria-label="${escapeHtml(name)}">
      <i class="${icon}" aria-hidden="true"></i>
      <span>${escapeHtml(name)}</span>
    </article>
  `).join("");
  root.innerHTML = cards + cards;
}

function initTechnologyDrag() {
  const shell = document.querySelector(".marquee-shell");
  const track = document.getElementById("technologyTrack");
  if (!shell || !track) return;

  let isDragging = false;
  let startX = 0;
  let startScrollLeft = 0;

  shell.addEventListener("pointerdown", (event) => {
    isDragging = true;
    startX = event.clientX;
    startScrollLeft = shell.scrollLeft;
    shell.classList.add("dragging");
    track.style.animationPlayState = "paused";
    shell.setPointerCapture?.(event.pointerId);
  });

  shell.addEventListener("pointermove", (event) => {
    if (!isDragging) return;
    event.preventDefault();
    shell.scrollLeft = startScrollLeft - (event.clientX - startX);
  });

  const stopDragging = () => {
    if (!isDragging) return;
    isDragging = false;
    shell.classList.remove("dragging");
    track.style.animationPlayState = "";
  };

  shell.addEventListener("pointerup", stopDragging);
  shell.addEventListener("pointercancel", stopDragging);
  shell.addEventListener("pointerleave", stopDragging);
}

function renderCertifications() {
  const root = document.getElementById("certificationGrid");
  if (!root) return;
  root.innerHTML = certifications.map(([name, issuer, category]) => `
    <article class="cert-card reveal">
      <p class="issuer">${escapeHtml(issuer)}</p>
      <h3>${escapeHtml(name)}</h3>
      <p>${escapeHtml(category)}</p>
    </article>
  `).join("");
  initReveal();
}

function tag(value) {
  return `<span class="project-tag">${escapeHtml(value)}</span>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
