<?php /* VUE : l'Octogone. Variable : $competences */ ?>
<h1 class="titre-page">🥊 L'Octogone <small>Compétences</small></h1>
<p class="discret">Mes compétences présentées comme les statistiques d'un combattant (niveaux sur 100).</p>

<div class="grille-3">
    <?php foreach ($competences as $categorie): ?>
        <?php
        // Calcul de la moyenne de la catégorie en PHP
        $total = 0;
        foreach ($categorie['items'] as $item) {
            $total += $item['niveau'];
        }
        $moyenne = round($total / count($categorie['items']));
        ?>
        <div class="carte stat">
            <div class="stat__entete">
                <span class="stat__code"><?= e($categorie['code']) ?></span>
                <div>
                    <strong><?= e($categorie['nom']) ?></strong>
                    <small><?= e($categorie['domaine']) ?></small>
                </div>
                <span class="stat__moyenne"><?= $moyenne ?></span>
            </div>
            <ul class="barres">
                <?php foreach ($categorie['items'] as $item): ?>
                    <li>
                        <span><?= e($item['nom']) ?> <small><?= (int) $item['niveau'] ?></small></span>
                        <div class="barre"><div class="barre__remplie" style="width: <?= (int) $item['niveau'] ?>%"></div></div>
                    </li>
                <?php endforeach; ?>
            </ul>
        </div>
    <?php endforeach; ?>
</div>
