<?php /* VUE : détail d'un projet. Variable : $projet */ ?>
<p><a class="retour" href="index.php?page=projets">← Retour aux niveaux</a></p>

<article class="projet" style="--couleur: <?= e($projet['couleur']) ?>">
    <p class="surtitre"><?= e($projet['annee']) ?> · <?= e($projet['contexte']) ?></p>
    <h1 class="titre-page"><?= e($projet['titre']) ?></h1>
    <p class="projet__resume"><?= e($projet['resume']) ?></p>
    <p><?= e($projet['description']) ?></p>

    <h2>Fonctionnalités</h2>
    <ul class="liste">
        <?php foreach ($projet['fonctionnalites'] as $fonctionnalite): ?>
            <li><?= e($fonctionnalite) ?></li>
        <?php endforeach; ?>
    </ul>

    <h2>Technologies</h2>
    <div class="etiquettes">
        <?php foreach ($projet['technos'] as $techno): ?>
            <span class="etiquette"><?= e($techno) ?></span>
        <?php endforeach; ?>
    </div>

    <?php if (!empty($projet['images'])): ?>
        <h2>Captures</h2>
        <div class="galerie">
            <?php foreach ($projet['images'] as $image): ?>
                <figure>
                    <a href="<?= e($image['src']) ?>" target="_blank" rel="noopener">
                        <img src="<?= e($image['src']) ?>" alt="<?= e($image['legende']) ?>" loading="lazy">
                    </a>
                    <figcaption><?= e($image['legende']) ?></figcaption>
                </figure>
            <?php endforeach; ?>
        </div>
    <?php endif; ?>

    <div class="boutons">
        <?php foreach ($projet['liens'] as $lien): ?>
            <a class="bouton" href="<?= e($lien['url']) ?>" target="_blank" rel="noopener"><?= e($lien['label']) ?> ↗</a>
        <?php endforeach; ?>
    </div>
</article>
