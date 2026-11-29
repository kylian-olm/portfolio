<?php /* VUE : accueil (écran « sélection du niveau »). Variables : $identite, $lieux */ ?>
<section class="hero">
    <p class="surtitre">PORTFOLIO · LEVEL SELECT</p>
    <h1 class="hero__nom"><?= e(strtoupper($identite['prenom'] . ' ' . $identite['nom'])) ?></h1>
    <p class="hero__titre"><?= e($identite['titre']) ?></p>
    <p class="hero__recherche"><?= e($identite['recherche']) ?></p>
    <p class="badge-dispo"><span class="point"></span> <?= e($identite['disponibilite']) ?></p>
</section>

<h2 class="titre-section">▶ Choisissez un niveau</h2>

<!-- Une carte par lieu : boucle foreach sur les données du modèle -->
<div class="niveaux">
    <?php foreach ($lieux as $numero => $lieu): ?>
        <a class="niveau niveau--<?= e($lieu['page']) ?>" href="index.php?page=<?= e($lieu['page']) ?>">
            <span class="niveau__num">NIVEAU <?= $numero + 1 ?></span>
            <span class="niveau__icone"><?= $lieu['icone'] ?></span>
            <span class="niveau__nom"><?= e($lieu['nom']) ?></span>
            <span class="niveau__sous"><?= e($lieu['sous']) ?></span>
            <span class="niveau__texte"><?= e($lieu['texte']) ?></span>
            <span class="niveau__jouer">▶ JOUER</span>
        </a>
    <?php endforeach; ?>
</div>
