# 📘 Guide Complet d'Utilisation et Personnalisation

## 🎯 Démarrage Rapide

> **Note :** Les sections *Galerie* et *Certificats* ont été retirées dans cette version et ne figurent plus dans le site. Vous pouvez ignorer les références ultérieures à ces éléments.
>
### 1. Ouverture du Site
```
Double-cliquez sur: index.html
```
Votre navigateur ouvrira le portfolio complet avec tous les styles et animations.

---

## 📝 Comment Ajouter Vos Propres Images

### Étape 1: Préparer vos images
1. Préparez vos images en format JPG, PNG ou WEBP
2. Redimensionnez-les à des tailles appropriées:
   - **Photos de galerie** : 400x300px minimum
   - **Photos de certificats** : 300x150px minimum
   - **Photo de profil** : 200x200px minimum

### Étape 2: Placer les images
Mettez vos images dans ce dossier:
```
assets/images/
```

### Étape 3: Mettre à jour le HTML
Ouvrez `index.html` dans un éditeur de texte et trouvez la section galerie:

```html
<!-- Section Galerie -->
<div class="col-lg-4 col-md-6" data-aos="fade-up">
    <div class="gallery-item">
        <img src="assets/images/gallery-1.jpg" alt="Ma Photo" class="gallery-img">
        <div class="gallery-caption">Titre de la Photo</div>
    </div>
</div>
```

Remplacez:
- `assets/images/gallery-1.jpg` par le chemin de votre image
- `Ma Photo` par la description de votre photo
- `Titre de la Photo` par le titre que vous voulez afficher

---

## 📄 Comment Ajouter Vos Certificats et PDF

### Étape 1: Placer les PDF
Mettez vos fichiers PDF dans ce dossier:
```
assets/pdf/
```

### Étape 2: Ajouter un Certificat
Trouvez la section "Certificats et Réalisations" dans `index.html`:

```html
<div class="col-lg-4 col-md-6" data-aos="fade-up">
    <div class="cert-card">
        <div class="cert-icon">
            <i class="fas fa-certificate"></i>
        </div>
        <h4>Mon Certificat</h4>
        <img src="assets/images/cert-1.jpg" alt="Certificat" class="cert-image">
        <p class="text-muted small">Description du certificat</p>
        <a href="assets/pdf/mon-certificat.pdf" class="cert-pdf-btn" download>
            <i class="fas fa-file-pdf me-1"></i>Télécharger
        </a>
    </div>
</div>
```

Modifiez:
- `i class="fas fa-certificate"` : Choisissez une icône (plus de détails ci-dessous)
- `Mon Certificat` : Titre du certificat
- `assets/images/cert-1.jpg` : Chemin de l'image du certificat
- `Description du certificat` : Description
- `assets/pdf/mon-certificat.pdf` : Chemin du fichier PDF

---

## 🎨 Choix des Icônes

Pour modifier les icônes, utilisez [Font Awesome](https://fontawesome.com/icons):

Quelques exemples populaires:
```html
<!-- Certificat -->
<i class="fas fa-certificate"></i>

<!-- Award/Trophée -->
<i class="fas fa-award"></i>

<!-- Badge -->
<i class="fas fa-badge-check"></i>

<!-- Étoile -->
<i class="fas fa-star"></i>

<!-- Diplôme -->
<i class="fas fa-graduation-cap"></i>

<!-- Vérification -->
<i class="fas fa-check-circle"></i>

<!-- Médaille -->
<i class="fas fa-medal"></i>
```

---

## 🔧 Modification des Projets

### Ajouter un Nouveau Projet

1. Trouvez la section "Mes Projets" dans `index.html`
2. Ajoutez une nouvelle carte projet:

```html
<div class="col-lg-4 col-md-6 portfolio-item" data-category="web" data-aos="fade-up" data-aos-delay="500">
    <div class="portfolio-card">
        <div class="portfolio-content">
            <div class="feature-icon">
                <i class="fas fa-code"></i>
            </div>
            <h4>Mon Nouveau Projet</h4>
            <p>Description brève du projet...</p>
            <div class="project-tech">
                <span class="tech-badge">HTML</span>
                <span class="tech-badge">CSS</span>
                <span class="tech-badge">JavaScript</span>
            </div>
            <button class="btn btn-sm btn-outline-primary view-project mt-2" 
                    data-bs-toggle="modal" data-bs-target="#projectModal" data-id="5">
                <i class="fas fa-eye me-1"></i>Voir détails
            </button>
        </div>
    </div>
</div>
```

3. Ajoutez les détails du projet dans `js/script.js`:

```javascript
5: {
    title: "Mon Nouveau Projet",
    description: "Description courte du projet",
    fullDescription: "Description complète et détaillée du projet...",
    technologies: ["HTML5", "CSS3", "JavaScript", "PHP"],
    images: [
        "https://via.placeholder.com/800x450/3498db/ffffff?text=Projet+1",
        "https://via.placeholder.com/800x450/e74c3c/ffffff?text=Projet+2"
    ],
    features: [
        "Fonctionnalité 1",
        "Fonctionnalité 2",
        "Fonctionnalité 3"
    ],
    liveLink: "https://mon-projet.com",
    githubLink: "https://github.com/mon-projet"
}
```

---

## 🎨 Personnalisation des Couleurs

### Méthode 1: Modifier via CSS
Ouvrez `css/style.css` et modifiez les couleurs:

```css
/* Exemple : changer la couleur primaire */
:root {
    --primary-color: #2c3e50;      /* Bleu-gris */
    --secondary-color: #3498db;    /* Bleu clair */
    --accent-color: #e74c3c;       /* Rouge */
}
```

### Ou modifier directement dans `index.html`
Cherchez la section `<style>` au début du fichier.

---

## ✏️ Modification du Contenu Principal

### Changer le Nom
Trouvez et remplacez:
```html
<h1>Ibrahim Boukharsa</h1>
```
par votre nom.

### Changer la Description
```html
<p>Développeur Web & Mobile passionné, créant des solutions innovantes...</p>
```

### Mise à Jour Biographie
Dans la section "À propos", modifiez:
```html
<p>Je suis [VOTRE_NOM], un développeur web et mobile passionné...</p>
```

---

## 📞 Modification des Liens Sociaux

Trouvez la section "social-links" et mettez à jour les URL:

```html
<a href="https://www.linkedin.com/in/votre-profil" target="_blank" class="social-icon">
    <i class="fab fa-linkedin-in"></i>
</a>
<a href="https://github.com/votre-username" target="_blank" class="social-icon">
    <i class="fab fa-github"></i>
</a>
<a href="https://wa.me/VOTRE_NUMERO" target="_blank" class="social-icon">
    <i class="fab fa-whatsapp"></i>
</a>
```

---

## 🚀 Optimisation pour les Performances

### Compression d'Images
1. Utilisez [TinyPNG](https://tinypng.com/) pour compresser vos images
2. Visez une taille maximale de **200-300 KB** par image

### Optimisation des PDF
1. Les fichiers PDF ne doivent pas dépasser **5 MB**
2. Compressez-les avec des outils en ligne si nécessaire

### Réduire le JavaScript
- Le site utilise déjà du JavaScript minimal
- Les performances sont optimisées par défaut

---

## 🌐 Mise en Ligne (Déploiement)

### Option 1: GitHub Pages (Gratuit)
1. Créez un dépôt GitHub nommé `votre-username.github.io`
2. Téléchargez tous les fichiers
3. Le site sera accessible à `https://votre-username.github.io`

### Option 2: Hébergement Web
1. Choisissez un hébergeur (Bluehost, Hostinger, etc.)
2. Téléchargez tous les fichiers via FTP
3. Configurez le domaine

### Option 3: Netlify (Gratuit)
1. Allez sur [netlify.com](https://www.netlify.com)
2. Faites glisser-déposer le dossier
3. Votre site sera en ligne instantanément

---

## 🔍 Dépannage

### Les images ne s'affichent pas
- ✅ Vérifiez que le chemin est correct: `assets/images/nom-image.jpg`
- ✅ Vérifiez que l'image existe dans le dossier `assets/images/`
- ✅ Le site affiche une image de remplacement par défaut

### Le PDF ne se télécharge pas
- ✅ Vérifiez que le fichier est dans `assets/pdf/`
- ✅ Vérifiez le chemin dans le lien: `assets/pdf/document.pdf`
- ✅ Assurez-vous que `download` est présent dans le lien

### Les animations ne fonctionnent pas
- ✅ Assurez-vous que les CDN sont accessibles (Internet)
- ✅ Videz le cache du navigateur (Ctrl+Shift+Delete)
- ✅ Réessayez dans un autre navigateur

---

## 📚 Ressources Utiles

- **[Font Awesome Icons](https://fontawesome.com/icons)** : Choisir des icônes
- **[Google Fonts](https://fonts.google.com/)** : Changer les polices
- **[Bootstrap Documentation](https://getbootstrap.com/docs/)** : Apprendre Bootstrap
- **[AOS Library](https://michalsnik.github.io/aos/)** : Animations au scroll
- **[Color Picker](https://htmlcolorcodes.com/)** : Choisir des couleurs

---

## 💾 Sauvegarde

Avant de faire des modifications importantes:
1. Faites une copie de vos fichiers
2. Sauvegardez-la en sûrité
3. Vous pouvez toujours revenir à la version originale

---

**Bon développement! 🎉**

Pour toute question, consultez les commentaires dans le code ou cherchez de l'aide en ligne.
