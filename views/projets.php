<?php /* VUE : l'Arcade (liste des projets). Variable : $projets */ ?>
<h1 class="titre-page">🕹️ L'Arcade <small>Projets</small></h1>
<p class="discret">Chaque borne est un projet. Choisissez un niveau pour voir le détail.</p>

<div class="grille-3">
    <?php foreach ($projets as $numero => $projet): ?>
        <!-- Le lien envoie l'id du projet au contrôleur : page=projet&id=... -->
        <a class="borne" href="index.php?page=projet&id=<?= e($projet['id']) ?>" style="--couleur: <?= e($projet['couleur']) ?>">
            <div class="borne__ecran">
                <?php if (!empty($projet['images'])): ?>
                    <img src="<?= e($projet['images'][0]['src']) ?>" alt="" loading="lazy">
                <?php endif; ?>
                <span><?= e($projet['titre']) ?></span>
            </div>
            <div class="borne__info">
                <small>NIVEAU <?= $numero + 1 ?> · <?= e($projet['annee']) ?></small>
                <strong><?= e($projet['titre']) ?></strong>
                <span><?= e($projet['resume']) ?></span>
                <span class="borne__jouer">▶ JOUER</span>
            </div>
        </a>
    <?php endforeach; ?>
</div>
