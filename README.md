# 🎮 Portfolio de Kylian Oulmou (PHP · MVC)

Portfolio sur le thème du jeu vidéo, du foot et du MMA. Le visiteur « choisit un niveau » et visite 6 lieux :

| Lieu | Page | Contenu |
|---|---|---|
| 👕 Le Vestiaire | `profil` | Profil, langues, modèles, centres d'intérêt |
| 🏟️ Le Stade | `parcours` | Formations et expériences |
| 🥊 L'Octogone | `competences` | Compétences façon statistiques de combattant |
| 🕹️ L'Arcade | `projets` | Projets (PetSitter Local, KLN Car, ce portfolio) |
| 📡 Le Radar | `veille` | Veille technologique : l'IA et la cybersécurité (`models/VeilleModel.php`) |
| 📝 Le Mercato | `contact` | Coordonnées et formulaire de contact |

Technologies : **PHP** (architecture MVC), **HTML**, **CSS** et un peu de **JavaScript**.

---

## ▶️ Lancer le site

Il faut PHP (inclus dans XAMPP ou WAMP).

**Option 1 : avec XAMPP**
1. Copiez le dossier `portfolio` dans `C:\xampp\htdocs\`.
2. Démarrez **Apache** dans le panneau XAMPP.
3. Ouvrez http://localhost/portfolio/

**Option 2 : avec le terminal de VS Code**
```bash
php -S localhost:8000
```
Puis ouvrez http://localhost:8000

**Aperçu en ligne :** https://kylian-olm.github.io/portfolio/

> GitHub Pages ne sait pas exécuter du PHP. À chaque `git push`, une action GitHub (`.github/workflows/apercu.yml`) lance le site, enregistre chaque page en HTML (`outils/export-statique.sh`) et publie cette copie. L'aperçu montre donc exactement le rendu du site, mais le formulaire de contact y ouvre simplement la messagerie. Pour la vraie version PHP (formulaire enregistré dans `data/messages.csv`), lancez le site en local, ou utilisez un hébergeur PHP (AlwaysData, InfinityFree…).

---

## 🧭 Comment fonctionne le MVC

**MVC** = **M**odèle · **V**ue · **C**ontrôleur. On sépare les données, l'affichage et la logique.

```
Visiteur → index.php?page=projets
              │
              ▼
        index.php (ROUTEUR)
   lit "page" et choisit le contrôleur
              │
              ▼
   controllers/ProjetsController.php (CONTRÔLEUR)
   demande les données au modèle
              │
              ▼
   models/PortfolioModel.php (MODÈLE)
   renvoie le tableau des projets
              │
              ▼
   views/projets.php (VUE)
   affiche les projets en HTML
   (entre views/layout/header.php et footer.php)
```

### Les fichiers

```
portfolio/
├── index.php                  Routeur : point d'entrée unique du site
├── controllers/
│   ├── Controller.php         Contrôleur de base (méthode afficher())
│   ├── AccueilController.php  Accueil + page 404
│   ├── ProfilController.php   Le Vestiaire
│   ├── ParcoursController.php Le Stade
│   ├── CompetencesController.php L'Octogone
│   ├── ProjetsController.php  L'Arcade (liste + détail)
│   └── ContactController.php  Le Mercato (formulaire en POST)
├── models/
│   ├── PortfolioModel.php     ← TOUS LES TEXTES DU SITE
│   └── MessageModel.php       Enregistre les messages du formulaire
├── views/
│   ├── layout/header.php      En-tête et menu (communs)
│   ├── layout/footer.php      Pied de page (commun)
│   └── *.php                  Une vue par page
├── assets/
│   ├── css/style.css          Le design
│   ├── js/script.js           Menu mobile, compteur de lieux, barres animées
│   └── img/                   Images
└── data/messages.csv          Messages reçus (créé au premier envoi)
```

---

## ✏️ Modifier le contenu

Tous les textes sont dans **`models/PortfolioModel.php`** : identité, formations, expériences, compétences (niveaux sur 100), projets…

- **Ajouter un projet** : dans `getProjets()`, copiez un bloc `[ ... ],` et changez les textes. L'`id` doit être unique : il sert dans l'adresse `index.php?page=projet&id=...`.
- **Ajouter une photo** : mettez l'image dans `assets/img/` puis écrivez `'photo' => 'assets/img/photo.jpg'` dans `getIdentite()`.

---

## 🎤 Points à présenter à l'oral

1. **Le routeur** (`index.php`) : toutes les pages passent par un seul fichier. Un tableau `$routes` associe chaque page à un contrôleur et une méthode.
2. **L'héritage** : chaque contrôleur hérite (`extends`) de `Controller`, qui contient la méthode commune `afficher()`.
3. **Le modèle** renvoie les données sous forme de tableaux. Dans un projet plus gros, elles viendraient d'une base MySQL avec PDO (comme dans PetSitter Local).
4. **Les vues** ne contiennent que du HTML et des boucles `foreach` pour afficher les données.
5. **Le formulaire de contact** :
   - envoyé en `POST`, vérifié **côté serveur** (`trim`, `filter_var` pour l'email, longueur du message) ;
   - enregistré dans `data/messages.csv` avec `fputcsv` ;
   - suivi d'une **redirection** (`header('Location: ...')`) pour éviter le double envoi si on actualise.
6. **La sécurité** : tout ce qui est affiché passe par la fonction `e()` (`htmlspecialchars`) pour éviter les failles **XSS**. Le dossier `data/` est protégé par un `.htaccess`.
7. **Le JavaScript** (léger) : menu mobile, compteur des lieux visités enregistré avec `localStorage`, animation des barres.
8. **Le CSS** : variables (`--accent`) pour changer la couleur selon la page, `grid` pour les cartes, `@media` pour le mobile.
