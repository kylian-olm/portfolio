<?php /* VUE : le Vestiaire. Variables : $identite, $profil, $qualites, $langues, $interets, $favoris */ ?>
<h1 class="titre-page">👕 Le Vestiaire <small>Profil</small></h1>

<div class="grille-2">
    <!-- Carte du joueur -->
    <div class="carte-joueur">
        <?php if ($identite['photo'] !== ''): ?>
            <img class="carte-joueur__photo" src="<?= e($identite['photo']) ?>" alt="Photo de <?= e($identite['prenom']) ?>">
        <?php else: ?>
            <div class="carte-joueur__photo carte-joueur__initiales"><?= e($identite['initiales']) ?></div>
        <?php endif; ?>
        <p class="carte-joueur__nom"><?= e(strtoupper($identite['nom'])) ?></p>
        <p><?= e($identite['titre']) ?></p>
        <p>#10 · <?= e($identite['ville']) ?></p>
    </div>

    <div>
        <h2>Profil</h2>
        <p><?= e($profil) ?></p>
        <div class="etiquettes">
            <?php foreach ($qualites as $qualite): ?>
                <span class="etiquette"><?= e($qualite) ?></span>
            <?php endforeach; ?>
        </div>

        <h2>Langues</h2>
        <ul class="barres">
            <?php foreach ($langues as $langue): ?>
                <li>
                    <span><?= e($langue['nom']) ?> <small>· <?= e($langue['niveau']) ?></small></span>
                    <div class="barre"><div class="barre__remplie" style="width: <?= (int) $langue['valeur'] ?>%"></div></div>
                </li>
            <?php endforeach; ?>
        </ul>
    </div>
</div>

<h2>Mes modèles</h2>
<div class="grille-3">
    <?php foreach ($favoris as $favori): ?>
        <div class="carte">
            <span class="carte__icone"><?= $favori['icone'] ?></span>
            <small><?= e($favori['label']) ?></small>
            <strong><?= e($favori['nom']) ?></strong>
        </div>
    <?php endforeach; ?>
</div>

<h2>Hors du terrain · Centres d'intérêt</h2>
<div class="grille-3">
    <?php foreach ($interets as $interet): ?>
        <div class="carte">
            <span class="carte__icone"><?= $interet['icone'] ?></span>
            <strong><?= e($interet['titre']) ?></strong>
            <small><?= e($interet['texte']) ?></small>
        </div>
    <?php endforeach; ?>
</div>
