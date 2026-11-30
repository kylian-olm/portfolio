<?php
/* VUE : le Radar (veille technologique).
   Variables : $sujet, $themes, $methode, $actualites, $synthese */

// Noms des mois en français, pour regrouper les actualités par mois
$mois = ['01' => 'Janvier', '02' => 'Février', '03' => 'Mars', '04' => 'Avril', '05' => 'Mai', '06' => 'Juin',
         '07' => 'Juillet', '08' => 'Août', '09' => 'Septembre', '10' => 'Octobre', '11' => 'Novembre', '12' => 'Décembre'];

// On compte les actualités de chaque thème
$compteurs = array_count_values(array_column($actualites, 'theme'));
?>
<h1 class="titre-page">📡 Le Radar <small>Veille technologique</small></h1>

<div class="score">
    <div><small>SUJET</small><b>IA × CYBER</b></div>
    <div><small>ACTUALITÉS</small><b><?= count($actualites) ?></b></div>
    <div><small>DEPUIS</small><b><?= e(strtoupper($sujet['debut'])) ?></b></div>
</div>

<!-- 1. Présentation du sujet -->
<h2>Le sujet</h2>
<div class="carte veille-sujet">
    <p class="veille-sujet__titre"><?= e($sujet['titre']) ?></p>
    <p class="veille-sujet__question">« <?= e($sujet['problematique']) ?> »</p>
    <?php foreach ($sujet['intro'] as $paragraphe): ?>
        <p><?= e($paragraphe) ?></p>
    <?php endforeach; ?>
</div>

<!-- 2. Méthode et outils -->
<h2>Ma méthode de veille</h2>
<div class="etapes">
    <?php foreach ($methode['etapes'] as $numero => $etape): ?>
        <div class="carte">
            <span class="etape__num">ÉTAPE <?= $numero + 1 ?></span>
            <span class="carte__icone"><?= $etape['icone'] ?></span>
            <strong><?= e($etape['nom']) ?></strong>
            <small><?= e($etape['texte']) ?></small>
        </div>
    <?php endforeach; ?>
</div>

<h2>Mes outils</h2>
<div class="grille-3">
    <?php foreach ($methode['outils'] as $outil): ?>
        <div class="carte">
            <span class="carte__icone"><?= $outil['icone'] ?></span>
            <strong><?= e($outil['nom']) ?></strong>
            <small><?= e($outil['texte']) ?></small>
        </div>
    <?php endforeach; ?>
</div>

<h2>Mes sources</h2>
<p class="discret">Je privilégie les sources officielles et je recoupe toujours une information avec au moins deux médias.</p>
<?php foreach ($methode['sources'] as $categorie => $sources): ?>
    <h3 class="sources__categorie"><?= e($categorie) ?> <small>(<?= count($sources) ?>)</small></h3>
    <div class="sources">
        <?php foreach ($sources as $source): ?>
            <a class="source" href="<?= e($source['url']) ?>" target="_blank" rel="noopener">
                <strong><?= e($source['nom']) ?></strong>
                <small><?= e($source['type']) ?></small>
            </a>
        <?php endforeach; ?>
    </div>
<?php endforeach; ?>

<!-- 3. Les actualités, du plus récent au plus ancien -->
<h2>Les actualités</h2>
<p class="discret">Chaque actualité est datée et renvoie vers sa source. Filtrez par thème :</p>

<!-- Boutons de filtre (gérés en JavaScript) -->
<div class="filtres" id="filtres">
    <button class="bouton bouton--plein" data-filtre="tous">Tout (<?= count($actualites) ?>)</button>
    <?php foreach ($themes as $cle => $themeInfo): ?>
        <button class="bouton" data-filtre="<?= e($cle) ?>">
            <?= $themeInfo['icone'] ?> <?= e($themeInfo['nom']) ?> (<?= $compteurs[$cle] ?? 0 ?>)
        </button>
    <?php endforeach; ?>
</div>

<div class="actus">
    <?php $moisPrecedent = ''; ?>
    <?php foreach ($actualites as $actu): ?>
        <?php
        // La date est au format AAAA-MM-JJ : on la découpe
        [$annee, $m, $jour] = explode('-', $actu['date']);
        $moisActuel = $mois[$m] . ' ' . $annee;
        ?>
        <?php if ($moisActuel !== $moisPrecedent): ?>
            <p class="actus__mois"><?= e($moisActuel) ?></p>
            <?php $moisPrecedent = $moisActuel; ?>
        <?php endif; ?>

        <article class="actu actu--<?= e($actu['theme']) ?>" data-theme="<?= e($actu['theme']) ?>">
            <div class="actu__date">
                <b><?= e($jour) ?></b>
                <small><?= e($m . '/' . $annee) ?></small>
            </div>
            <div class="actu__corps">
                <span class="actu__theme">
                    <?= $themes[$actu['theme']]['icone'] ?> <?= e($themes[$actu['theme']]['nom']) ?>
                </span>
                <h3><?= e($actu['titre']) ?></h3>
                <p><?= e($actu['resume']) ?></p>
                <a href="<?= e($actu['url']) ?>" target="_blank" rel="noopener">
                    Source : <?= e($actu['source']) ?> ↗
                </a>
                <?php if (!empty($actu['autres'])): ?>
                    <!-- Autres sources qui confirment l'information (recoupement) -->
                    <p class="actu__autres">
                        Voir aussi :
                        <?php foreach ($actu['autres'] as $i => $autre): ?>
                            <?= $i > 0 ? '·' : '' ?>
                            <a href="<?= e($autre['url']) ?>" target="_blank" rel="noopener"><?= e($autre['nom']) ?> ↗</a>
                        <?php endforeach; ?>
                    </p>
                <?php endif; ?>
            </div>
        </article>
    <?php endforeach; ?>
</div>

<!-- 4. Synthèse -->
<h2>Ma synthèse</h2>
<div class="grille-3">
    <?php foreach ($synthese['points'] as $point): ?>
        <div class="carte">
            <span class="carte__icone"><?= $point['icone'] ?></span>
            <strong><?= e($point['titre']) ?></strong>
            <small><?= e($point['texte']) ?></small>
        </div>
    <?php endforeach; ?>
</div>

<div class="bandeau"><?= e($synthese['conclusion']) ?></div>

<h2>Ce que ça change pour moi, futur développeur</h2>
<ul class="liste">
    <?php foreach ($synthese['pourMoi'] as $conseil): ?>
        <li><?= e($conseil) ?></li>
    <?php endforeach; ?>
</ul>
