<?php
/*
 * =========================================================
 *  ROUTEUR (point d'entrée unique du site)
 * =========================================================
 *  Toutes les pages passent par ce fichier.
 *  L'adresse indique la page voulue : index.php?page=projets
 *  Le routeur choisit le bon CONTRÔLEUR et appelle sa méthode.
 *
 *  Modèle MVC :
 *    M = models/      → les données (textes, projets, messages)
 *    V = views/       → l'affichage (HTML)
 *    C = controllers/ → le lien entre les deux
 */

// Fonction de sécurité : protège l'affichage contre le code HTML/JS malveillant (faille XSS)
function e($texte)
{
    return htmlspecialchars((string) $texte, ENT_QUOTES, 'UTF-8');
}

// On charge les fichiers dont on a besoin
require 'models/PortfolioModel.php';
require 'models/MessageModel.php';
require 'models/VeilleModel.php';
require 'controllers/Controller.php';
require 'controllers/AccueilController.php';
require 'controllers/ProfilController.php';
require 'controllers/ParcoursController.php';
require 'controllers/CompetencesController.php';
require 'controllers/ProjetsController.php';
require 'controllers/VeilleController.php';
require 'controllers/ContactController.php';

// Tableau des routes : nom de la page => [contrôleur, méthode]
$routes = [
    'accueil'     => ['AccueilController', 'index'],
    'profil'      => ['ProfilController', 'index'],
    'parcours'    => ['ParcoursController', 'index'],
    'competences' => ['CompetencesController', 'index'],
    'projets'     => ['ProjetsController', 'index'],
    'projet'      => ['ProjetsController', 'detail'],
    'veille'      => ['VeilleController', 'index'],
    'contact'     => ['ContactController', 'index'],
];

// On lit la page demandée dans l'URL (par défaut : l'accueil)
$page = $_GET['page'] ?? 'accueil';

if (isset($routes[$page])) {
    $nomControleur = $routes[$page][0];
    $methode = $routes[$page][1];
} else {
    // Page inconnue : on affiche la page 404
    $nomControleur = 'AccueilController';
    $methode = 'erreur404';
}

// On crée le contrôleur et on appelle la méthode
$controleur = new $nomControleur();
$controleur->$methode();
