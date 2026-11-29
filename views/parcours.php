<?php /* VUE : le Stade. Variables : $formations, $experiences */ ?>
<h1 class="titre-page">🏟️ Le Stade <small>Parcours</small></h1>

<!-- Tableau des scores : count() compte les éléments d'un tableau -->
<div class="score">
    <div><small>SAISONS</small><b><?= count($formations) ?></b></div>
    <div><small>MATCHS PRO</small><b><?= count($experiences) ?></b></div>
    <div><small>OBJECTIF</small><b>STAGE</b></div>
</div>

<h2>Saisons · Formations</h2>
<ul class="frise">
    <?php foreach ($formations as $formation): ?>
        <li class="<?= $formation['enCours'] ? 'en-cours' : '' ?>">
            <strong><?= e($formation['diplome']) ?></strong>
            <span><?= e($formation['ecole']) ?> · <?= e($formation['lieu']) ?></span>
            <small><?= e($formation['periode']) ?> <?= $formation['enCours'] ? '<span class="direct">EN DIRECT</span>' : '' ?></small>
        </li>
    <?php endforeach; ?>
</ul>

<h2>Matchs joués · Expériences</h2>
<div class="matchs">
    <?php foreach ($experiences as $experience): ?>
        <article class="match">
            <div class="match__entete">
                <span>KYLIAN</span>
                <span class="match__vs">VS</span>
                <span><?= e(strtoupper($experience['entreprise'])) ?></span>
            </div>
            <div class="match__corps">
                <h3><?= e($experience['poste']) ?></h3>
                <p class="discret">
                    <span class="etiquette"><?= e($experience['type']) ?></span>
                    <?= e($experience['lieu']) ?> · <?= e($experience['periode']) ?>
                </p>
                <ul class="liste">
                    <?php foreach ($experience['missions'] as $mission): ?>
                        <li><?= e($mission) ?></li>
                    <?php endforeach; ?>
                </ul>
            </div>
        </article>
    <?php endforeach; ?>
</div>
