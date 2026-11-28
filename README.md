# 🎮 Portfolio « Level Select » — Kylian Oulmou

Un portfolio qui se joue comme un jeu vidéo. Le visiteur se déplace dans un petit monde en 2D et chaque bâtiment ouvre une partie du portfolio :

| Lieu | Contenu |
|---|---|
| 🏟️ **Le Stade** | Parcours : formations (« saisons ») et expériences (« matchs ») |
| 🥊 **L'Octogone** | Compétences présentées comme les stats d'un combattant |
| 🕹️ **L'Arcade** | Projets : chaque borne est un niveau |
| 👕 **Le Vestiaire** | Profil, carte du joueur, langues, centres d'intérêt |
| 📝 **Le Mercato** | Contact et formulaire « Faire une offre » |

Bonus : 11 succès à débloquer, une mini-carte, un voyage rapide (touches 1 à 5), un terrain d'entraînement pour marquer un but, un code secret… et une **version classique** qui affiche tout le portfolio sur une seule page (pratique pour un jury pressé).

**Site en ligne :** https://kylian-olm.github.io/portfolio/

---

## ▶️ Lancer le site sur son ordinateur

Aucune installation n'est nécessaire : c'est du HTML, du CSS et du JavaScript pur.

**Méthode la plus simple :** double-cliquez sur `index.html`.

**Avec VS Code (recommandé) :**
1. Ouvrez le dossier `portfolio` dans VS Code.
2. Installez l'extension **Live Server** (Ritwick Dey).
3. Clic droit sur `index.html` → **Open with Live Server**.
   La page se recharge toute seule à chaque modification.

---

## ✏️ Modifier le contenu

**Tous les textes sont dans un seul fichier : [`js/data.js`](js/data.js).** Pas besoin de toucher au reste du code.

- **Infos personnelles** : bloc `identite` (titre, recherche, dates de stage, email, LinkedIn, GitHub).
- **Photo** : mettez une image dans `assets/` (ex. `assets/photo.jpg`) puis écrivez `photo: "assets/photo.jpg"`. Si `photo` est vide, vos initiales s'affichent.
- **Formations / expériences** : listes `formations` et `experiences`.
- **Compétences** : liste `competences` (niveaux de 0 à 100). La note globale et la carte du joueur se calculent toutes seules.
- **Projets** : liste `projets`. Pour ajouter un projet, copiez un bloc `{ ... }` existant et changez les textes. Le bloc avec `verrouille: true` affiche un niveau « 🔒 » : supprimez-le ou remplacez-le quand vous avez un nouveau projet.
- **Images d'un projet** : mettez-les dans `assets/` et indiquez le chemin dans `images`.

Règles à respecter dans `data.js` : gardez les guillemets `"..."` autour des textes et une virgule entre les éléments d'une liste. Si la page devient blanche après une modification, il manque probablement une virgule ou un guillemet (appuyez sur `F12` → onglet *Console* pour voir la ligne fautive).

---

## 🚀 Mettre en ligne (GitHub Pages)

Le site est publié automatiquement : à chaque `git push` sur `main`, l'action GitHub [`deploy.yml`](.github/workflows/deploy.yml) copie le site sur la branche `gh-pages`, que GitHub Pages affiche à l'adresse https://kylian-olm.github.io/portfolio/.

Si la page n'apparaît pas (première fois uniquement) : dépôt GitHub → **Settings** → **Pages** → *Source* : **Deploy from a branch** → branche **gh-pages**, dossier **/ (root)** → **Save**. Le site est en ligne 1 à 2 minutes après.

Pour publier vos modifications depuis VS Code :
```bash
git add .
git commit -m "Mise à jour du contenu"
git push
```

---

## 🎮 Commandes

| Action | Clavier | Souris / mobile |
|---|---|---|
| Se déplacer | `Z Q S D`, `W A S D` ou les flèches | Cliquer / toucher un endroit |
| Courir | `Maj` | — |
| Entrer dans un bâtiment | `E`, `Entrée` ou marcher sur la porte | Cliquer sur le bâtiment |
| Voyage rapide | `1` à `5` | Barre en bas de l'écran |
| Fermer | `Échap` | Bouton ✕ |

---

## 🗂️ Organisation du code

```
portfolio/
├── index.html          Structure de la page (écran titre, HUD, panneaux)
├── css/style.css       Tout le style (thème de chaque bâtiment, responsive)
├── js/data.js          ← LE CONTENU (à modifier)
├── js/world.js         La carte : position des bâtiments, chemins, arbres, dessin du décor
├── js/ui.js            Les panneaux, les succès, le son, la version classique
├── js/game.js          Le moteur : déplacements, collisions, caméra, ballon, mini-carte
└── assets/             Vos images (photo, captures de projets)
```

Points techniques à présenter à l'oral :
- **Moteur de jeu fait main** en Canvas 2D, sans bibliothèque : boucle `requestAnimationFrame`, collisions cercle/rectangle, caméra qui suit le joueur, recherche de chemin simple par points de passage.
- **Décor pré-rendu** une seule fois dans un canvas hors écran pour de bonnes performances.
- **Séparation contenu / code** : tout le texte vient de `data.js`, le HTML est généré par JavaScript.
- **Accessibilité** : version classique lisible sans jouer, navigation clavier, respect du réglage « réduire les animations ».
- **Succès sauvegardés** dans le navigateur (`localStorage`).
- **Sons 8-bit générés** avec la Web Audio API (aucun fichier audio).
