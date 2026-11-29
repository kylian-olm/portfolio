<?php
/*
 * En-tête commun à toutes les pages (début du HTML + menu).
 * Variables reçues : $titre, $theme, $identite, $menu
 */
$pageActuelle = $_GET['page'] ?? 'accueil';
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= e($titre) ?> · <?= e($identite['prenom'] . ' ' . $identite['nom']) ?></title>
    <meta name="description" content="Portfolio de Kylian Oulmou, étudiant en BTS SIO SLAM en recherche de stage.">
    <!-- Polices Google : une police « pixel » pour les titres, une police lisible pour le texte -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Rubik:wght@400;600;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<!-- La classe du body change la couleur principale selon la page -->
<body class="theme-<?= e($theme) ?>" data-page="<?= e($pageActuelle) ?>">

<header class="entete">
    <div class="conteneur entete__contenu">
        <a href="index.php" class="logo">
            <span class="logo__carre"><?= e($identite['initiales']) ?></span>
            <span class="logo__nom"><?= e($identite['prenom'] . ' ' . $identite['nom']) ?></span>
        </a>

        <!-- Bouton visible seulement sur mobile (géré en JavaScript) -->
        <button class="burger" id="burger" aria-label="Ouvrir le menu" aria-expanded="false">☰</button>

        <nav class="menu" id="menu">
            <?php foreach ($menu as $lieu): ?>
                <a href="index.php?page=<?= e($lieu['page']) ?>"
                   class="<?= ($pageActuelle === $lieu['page'] || ($pageActuelle === 'projet' && $lieu['page'] === 'projets')) ? 'actif' : '' ?>">
                    <?= $lieu['icone'] ?> <?= e($lieu['sous']) ?>
                </a>
            <?php endforeach; ?>
        </nav>
    </div>
</header>

<main class="conteneur">
