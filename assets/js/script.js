/* =========================================================
   UN PEU DE JAVASCRIPT
   ========================================================= */

// 1. Menu mobile : le bouton ☰ affiche ou cache le menu
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

burger.addEventListener('click', function () {
    menu.classList.toggle('ouvert');
    burger.setAttribute('aria-expanded', menu.classList.contains('ouvert'));
});

// 2. Compteur des lieux visités (comme des succès dans un jeu)
//    On garde la liste des pages visitées dans le navigateur (localStorage).
const lieux = ['profil', 'parcours', 'competences', 'projets', 'contact'];
let page = document.body.dataset.page;
if (page === 'projet') {
    page = 'projets'; // une page projet compte pour l'Arcade
}

let visites = [];
try {
    visites = JSON.parse(localStorage.getItem('lieuxVisites')) || [];
    if (lieux.includes(page) && !visites.includes(page)) {
        visites.push(page);
        localStorage.setItem('lieuxVisites', JSON.stringify(visites));
    }
} catch (erreur) {
    // localStorage peut être bloqué (navigation privée) : on ignore
}

const progression = document.getElementById('progression');
progression.textContent = '🏆 Lieux visités : ' + visites.length + ' / ' + lieux.length;
if (visites.length === lieux.length) {
    progression.textContent += ' · 100 % complété !';
}

// 3. Animation des barres de niveau : elles se remplissent au chargement
document.querySelectorAll('.barre__remplie').forEach(function (barre) {
    const largeur = barre.style.width;
    barre.style.width = '0';
    setTimeout(function () {
        barre.style.width = largeur;
    }, 100);
});
