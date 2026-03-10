// Script principal pour Ibrahim Boukharsa Portfolio


// Données des projets pour les modales
const projects = {
    1: {
        title: "Site Web Coffee Shop",
        category: "Application Web",
        status: "Complété",
        difficulty: "Intermédiaire",
        startDate: "Jan 2024",
        endDate: "Mar 2024",
        description: "Site web complet pour un café avec présentation des produits et système de réservation.",
        fullDescription: "Ce projet est un site web complet développé pour un café fictif. Il présente les différents produits, un menu détaillé et inclut un système de réservation en ligne. Le site est entièrement responsive et offre une expérience utilisateur optimale sur tous les appareils. J'ai développé ce projet en utilisant HTML, CSS, JavaScript pour le front-end, et PHP avec MySQL pour le back-end.",
        technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "Bootstrap"],
        images: [
            "https://via.placeholder.com/800x450/3498db/ffffff?text=Coffee+Shop+1",
            "https://via.placeholder.com/800x450/e74c3c/ffffff?text=Coffee+Shop+2",
            "https://via.placeholder.com/800x450/2ecc71/ffffff?text=Coffee+Shop+3"
        ],
        features: [
            "Design responsive et moderne",
            "Système de réservation en ligne",
            "Menu interactif avec filtres",
            "Interface d'administration",
            "Base de données pour stocker les réservations"
        ],
        results: [
            "✓ 5+ pages optimisées",
            "✓ Passage tous les tests responsive",
            "✓ Temps de chargement < 2s"
        ],
        liveLink: "#",
        githubLink: "#"
    },
    2: {
        title: "Système de Gestion Hôtelière",
        category: "Application Web",
        status: "Complété",
        difficulty: "Avancé",
        startDate: "Apr 2024",
        endDate: "Jun 2024",
        description: "Application web de gestion hôtelière avec réservations et facturation.",
        fullDescription: "Ce système de gestion hôtelière permet de gérer les réservations, les chambres, les clients et la facturation. Il inclut un tableau de bord administratif pour suivre les réservations en cours et l'occupation des chambres. L'interface est intuitive et conçue pour faciliter la gestion quotidienne d'un hôtel. J'ai utilisé Bootstrap pour créer une interface responsive et attrayante.",
        technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "Bootstrap"],
        images: [
            "https://via.placeholder.com/800x450/9b59b6/ffffff?text=Hotel+System+1",
            "https://via.placeholder.com/800x450/34495e/ffffff?text=Hotel+System+2",
            "https://via.placeholder.com/800x450/f39c12/ffffff?text=Hotel+System+3"
        ],
        features: [
            "Gestion des réservations et des chambres",
            "Tableau de bord administratif",
            "Système de facturation intégré",
            "Gestion des clients et historique",
            "Rapports d'occupation et de revenus",
            "Authentification et autorisation"
        ],
        results: [
            "✓ 50+ fonctionnalités implémentées",
            "✓ Performance optimisée",
            "✓ Base de données avec 10+ tables"
        ],
        liveLink: "#",
        githubLink: "#"
    },
    3: {
        title: "Portfolio Personnel",
        category: "Site  Personnel",
        status: "En cours",
        difficulty: "Intermédiaire",
        startDate: "Jul 2024",
        endDate: "Now",
        description: "Site portfolio responsive présentant mes compétences et projets.",
        fullDescription: "Ce portfolio personnel présente mes compétences en développement web et mobile ainsi que mes projets réalisés. J'ai conçu ce site avec un design moderne et responsive, en utilisant HTML, CSS, JavaScript et Bootstrap. Le site inclut des animations fluides, une navigation intuitive et une présentation claire de mes réalisations. C'est mon plateforme pour montrer mon expertise aux employeurs potentiels.",
        technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Font Awesome"],
        images: [
            "https://via.placeholder.com/800x450/1abc9c/ffffff?text=Portfolio+1",
            "https://via.placeholder.com/800x450/16a085/ffffff?text=Portfolio+2"
        ],
        features: [
            "Design responsive et moderne",
            "Animations fluides et interactives",
            "Présentation claire des compétences",
            "Galerie de projets avec descriptions",
            "Formulaire de contact fonctionnel",
            "SEO optimisé",
            "Performance < 3s"
        ],
        results: [
            "✓ 100/100 Lighthouse Performance",
            "✓ 8+ sections principales",
            "✓ Hundreds de visiteurs mensuels"
        ],
        liveLink: "#",
        githubLink: "#"
    },
    4: {
        title: "Application de Gestion de Stock",
        category: "Application Desktop",
        status: "Complété",
        difficulty: "Débutant",
        startDate: "Feb 2024",
        endDate: "Mar 2024",
        description: "Application desktop pour la gestion de stock avec interface graphique.",
        fullDescription: "Cette application desktop développée en Python avec Tkinter permet aux petites entreprises de gérer leur inventaire. Elle inclut des fonctionnalités d'ajout, de modification et de suppression de produits, ainsi que la génération de rapports. La base de données SQLite assure un stockage local efficace des données. L'interface est intuitive et conviviale.",
        technologies: ["Python", "Tkinter", "SQLite", "PDF Generation"],
        images: [
            "https://via.placeholder.com/800x450/e67e22/ffffff?text=Stock+App+1",
            "https://via.placeholder.com/800x450/d35400/ffffff?text=Stock+App+2"
        ],
        features: [
            "Gestion complète des produits",
            "Interface graphique intuitive",
            "Génération de rapports PDF",
            "Base de données locale SQLite",
            "Recherche et filtrage avancés",
            "Sauvegarde et restauration de données"
        ],
        results: [
            "✓ Réduit le temps de gestion de 50%",
            "✓ 100+ produits gérés par jour",
            "✓ Zéro perte de données"
        ],
        liveLink: "#",
        githubLink: "#"
    }
};

// Animation au défilement
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

function handleScrollAnimation() {
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach(item => {
        if (isElementInViewport(item)) {
            item.classList.add('visible');
            const progressBar = item.querySelector('.skill-progress');
            const width = progressBar.getAttribute('data-width');
            progressBar.style.width = width + '%';
        }
    });
}

// Gestion des modales de projets
document.addEventListener('DOMContentLoaded', function() {
    const viewProjectButtons = document.querySelectorAll('.view-project');
    const projectModalTitle = document.getElementById('projectModalTitle');
    const projectModalBody = document.getElementById('projectModalBody');
    
    viewProjectButtons.forEach(button => {
        button.addEventListener('click', function() {
            const projectId = this.getAttribute('data-id');
            const project = projects[projectId];
            
            if (project) {
                const t = translations[currentLang] || translations.en;
                projectModalTitle.textContent = project.title;
                
                let modalContent = `
                    <div class="project-header mb-4">
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <div>
                                <span class="badge bg-secondary me-2">${project.category}</span>
                                <span class="badge ${project.status === 'Complété' || project.status === 'Completed' ? 'bg-success' : 'bg-info'} me-2">${project.status}</span>
                                <span class="badge bg-warning text-dark">${project.difficulty}</span>
                            </div>
                        </div>
                        <small class="text-muted"><i class="far fa-calendar me-1"></i>${project.startDate} - ${project.endDate}</small>
                    </div>

                    <img src="${project.images[0]}" alt="${project.title}" class="modal-project-img">
                    
                    <h5 class="mt-4">${t['modal.description']}</h5>
                    <p>${project.fullDescription}</p>
                    
                    <h5>${t['modal.results']}</h5>
                    <ul class="results-list">
                `;
                
                if (project.results) {
                    project.results.forEach(result => {
                        modalContent += `<li class="mb-2"><i class="fas fa-star text-warning me-2"></i>${result}</li>`;
                    });
                }
                
                modalContent += `</ul>`;
                
                modalContent += `
                    <h5 class="mt-4">${t['modal.features']}</h5>
                    <ul>
                `;
                
                project.features.forEach(feature => {
                    modalContent += `<li><i class="fas fa-check text-success me-2"></i>${feature}</li>`;
                });
                
                modalContent += `</ul>`;
                
                modalContent += `
                    <h5 class="mt-4">${t['modal.technologies']}</h5>
                    <div class="mb-4">
                `;
                
                project.technologies.forEach(tech => {
                    modalContent += `<span class="badge bg-primary me-2 mb-2">${tech}</span>`;
                });
                
                modalContent += `</div>`;
                
                if (project.images.length > 1) {
                    modalContent += `<h5>${t['modal.gallery']}</h5><div class="project-gallery">`;
                    
                    project.images.forEach((img, index) => {
                        if (index > 0) {
                            modalContent += `<img src="${img}" alt="Projet ${project.title} ${index}" class="gallery-thumb">`;
                        }
                    });
                    
                    modalContent += `</div>`;
                }
                
                if (project.liveLink || project.githubLink) {
                    modalContent += `<h5 class="mt-4">🔗 Accès</h5><div class="mb-3">`;
                    
                    if (project.liveLink && project.liveLink !== "#") {
                        modalContent += `<a href="${project.liveLink}" target="_blank" class="btn btn-sm btn-outline-primary me-2"><i class="fas fa-external-link-alt me-1"></i>Voir en Direct</a>`;
                    } else {
                        modalContent += `<button class="btn btn-sm btn-outline-secondary me-2" disabled><i class="fas fa-lock me-1"></i>Code Privé</button>`;
                    }
                    
                    if (project.githubLink && project.githubLink !== "#") {
                        modalContent += `<a href="${project.githubLink}" target="_blank" class="btn btn-sm btn-outline-dark"><i class="fab fa-github me-1"></i>Code Source</a>`;
                    }
                    
                    modalContent += `</div>`;
                }
                
                projectModalBody.innerHTML = modalContent;
            }
        });
    });
    
    // Animation des éléments au chargement
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('visible');
        }, index * 200);
    });
    
    // Animation des compteurs de stats
    function animateCounters() {
        const counters = document.querySelectorAll('.counter');
        const speed = 100; // Moins c'est rapide, plus ça compte vite
        
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const increment = target / speed;
                
                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(updateCount, 50);
                } else {
                    counter.innerText = target;
                }
            };
            
            updateCount();
        });
    }
    
    // Déclencher l'animation au scroll ou au load
    const statsSection = document.getElementById('stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                    entry.target.classList.add('counted');
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        observer.observe(statsSection);
    }
    
    // Gestion du formulaire de contact
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    if (contactForm) {
        // Le formulaire utilise FormSubmit.co qui gère l'envoi
        // Pas besoin de validation personnalisée supplémentaire
        // FormSubmit.co enverra automatiquement à boukharsaibrahim@gmail.com
    }
    
    // Écouteur de défilement pour les animations
    window.addEventListener('scroll', handleScrollAnimation);
    window.addEventListener('load', handleScrollAnimation);
    
    // Animation de la barre de navigation au défilement
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
    

});

// Theme & Language Handling
(function() {
    const themeToggle = document.getElementById('themeToggle');
    const langSelect = document.getElementById('langSelect');
    let currentLang = 'en'; // track current language for dynamic content

    const translations = {
        fr: {
            "nav.home": "Accueil",
            "nav.about": "À propos",
            "nav.portfolio": "Portfolio",
            "nav.skills": "Compétences",
            "nav.stats": "Stats",
            "nav.contact": "Contact",
            "section.about.title": "À propos de moi",
            "hero.tagline": "Développeur Web & Mobile passionné, créant des solutions innovantes avec les technologies modernes",
            "hero.projects": "Voir mes projets",
            "cta.downloadCv": "Télécharger mon CV",
            "section.stats.title": "Mon Impact & Réalisations",
            "stats.subtitle": "Des chiffres qui parlent de mon expertise",
            "stats.card1.title": "Projets Complétés",
            "stats.card1.desc": "Applications web, desktop et sites responsives",
            "stats.card2.title": "Technologies Maîtrisées",
            "stats.card2.desc": "Front-end, back-end et outils modernes",
            "stats.card3.title": "Performance Code",
            "stats.card3.desc": "Optimisation et bonnes pratiques",
            "stats.card4.title": "Support & Disponibilité",
            "stats.card4.desc": "Toujours prêt pour de nouveaux défis",
            "about.whoami": "Qui suis-je ?",
            "about.p1": "Je suis Ibrahim Boukharsa, un développeur web et mobile passionné par la création d'applications et de sites web performants. Bien que je n'aie pas encore d'expérience professionnelle, j'ai développé plusieurs projets personnels qui démontrent mes compétences et ma passion pour le développement.",
            "about.p2": "Je suis constamment à la recherche de nouveaux défis et d'opportunités d'apprentissage pour améliorer mes compétences et rester à jour avec les dernières tendances technologiques.",
            "contact.send": "Envoyez-moi un Message",
            "section.contact.title": "Commençons à Travailler Ensemble",
            "contact.name": "Votre nom",
            "contact.email": "Votre email",
            "contact.subject": "Sujet / Type d'opportunité",
            "contact.message": "Votre message...",
            "project.viewDetails": "Voir Détails",
            "modal.title": "Détails du Projet",
            "modal.description": "📝 Description",
            "modal.results": "✨ Résultats & Impact",
            "modal.features": "⚙️ Fonctionnalités",
            "modal.technologies": "🛠️ Technologies utilisées",
            "modal.gallery": "📸 Galerie du projet",
            "cta.cvHeading": "Télécharger mon CV",
            "cta.cvDesc": "Consulte mon CV complet pour une vue d'ensemble de mes compétences et expériences.",
            "cta.portfolioHeading": "Voir mes Projets",
            "cta.portfolioDesc": "Explore mon portefeuille de projets web et applications complètes.",
            "cta.goPortfolio": "Aller au Portfolio",
            "footer.text": "© 2026 Ibrahim Boukharsa. Tous droits réservés."
        },
        en: {
            "nav.home": "Home",
            "nav.about": "About",
            "nav.portfolio": "Portfolio",
            "nav.skills": "Skills",
            "nav.stats": "Stats",
            "nav.contact": "Contact",
            "section.about.title": "About Me",
            "hero.tagline": "Passionate Web & Mobile developer building innovative solutions with modern technologies",
            "hero.projects": "See my projects",
            "cta.downloadCv": "Download my CV",
            "section.stats.title": "My Impact & Achievements",
            "stats.subtitle": "Numbers that speak to my expertise",
            "stats.card1.title": "Projects Completed",
            "stats.card1.desc": "Web apps, desktop apps and responsive sites",
            "stats.card2.title": "Technologies Mastered",
            "stats.card2.desc": "Front‑end, back‑end and modern tools",
            "stats.card3.title": "Code Performance",
            "stats.card3.desc": "Optimization and best practices",
            "stats.card4.title": "Support & Availability",
            "stats.card4.desc": "Always ready for new challenges",
            "about.whoami": "Who am I?",
            "about.p1": "I'm Ibrahim Boukharsa, a passionate web and mobile developer building performant applications and websites. Although I don't yet have professional experience, I have developed several personal projects that demonstrate my skills and enthusiasm for development.",
            "about.p2": "I'm constantly seeking new challenges and learning opportunities to improve my skills and stay up to date with the latest tech trends.",
            "contact.send": "Send me a Message",
            "section.contact.title": "Let's Work Together",
            "contact.name": "Your name",
            "contact.email": "Your email",
            "contact.subject": "Subject / Opportunity type",
            "contact.message": "Your message...",
            "project.viewDetails": "View Details",
            "modal.title": "Project Details",
            "modal.description": "📝 Description",
            "modal.results": "✨ Results & Impact",
            "modal.features": "⚙️ Features",
            "modal.technologies": "🛠️ Technologies used",
            "modal.gallery": "📸 Project Gallery",
            "cta.cvHeading": "Download my CV",
            "cta.cvDesc": "Check my full CV for an overview of my skills and experience.",
            "cta.portfolioHeading": "See my Projects",
            "cta.portfolioDesc": "Explore my portfolio of web projects and complete applications.",
            "cta.goPortfolio": "Go to Portfolio",
            "footer.text": "© 2026 Ibrahim Boukharsa. All rights reserved."
        }
    };

    function applyLanguage(lang) {
        currentLang = lang;
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                // inputs and textareas should use placeholder
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = translations[lang][key];
                } else {
                    el.innerText = translations[lang][key];
                }
            }
        });
        localStorage.setItem('lang', lang);
    }

    function initLanguage() {
        const saved = localStorage.getItem('lang') || (navigator.language.startsWith('en') ? 'en' : 'fr');
        langSelect.value = saved;
        applyLanguage(saved);
    }

    function toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? '' : 'dark';
        if (next) document.documentElement.setAttribute('data-theme', next);
        else document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', next);
        if (themeToggle) themeToggle.innerHTML = next === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }

    function initTheme() {
        const saved = localStorage.getItem('theme');
        if (saved === 'dark') document.documentElement.setAttribute('data-theme','dark');
        if (themeToggle) themeToggle.innerHTML = saved === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    if (langSelect) {
        langSelect.addEventListener('change', e => applyLanguage(e.target.value));
    }

    initTheme();
    initLanguage();
})();

// Smooth scroll pour les liens de navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Fonction utilitaire pour vérifier la visibilité des éléments
function observeElements() {
    const observerOptions = {
        threshold: 0.12,
        rootMargin: '0px 0px -80px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Ne pas ajouter visible aux éléments des sections about et portfolio
                if (!entry.target.closest('#about') && !entry.target.closest('#portfolio')) {
                    entry.target.classList.add('visible');
                }
            }
        });
    }, observerOptions);

    // Observer skill items avec animations pour skills section uniquement
    const skillItems = document.querySelectorAll('#skills .skill-item');
    skillItems.forEach(element => {
        observer.observe(element);
    });
    
    // Observer autres éléments animés SAUF dans about et portfolio
    const animatedElements = document.querySelectorAll('.animate-on-scroll, .feature-icon, .hero-content, .profile-img, .section-title');
    animatedElements.forEach(element => {
        if (!element.closest('#about') && !element.closest('#portfolio')) {
            observer.observe(element);
        }
    });
}

// Initialiser l'observateur
if ('IntersectionObserver' in window) {
    observeElements();
}
