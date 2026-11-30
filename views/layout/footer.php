<?php /* Pied de page commun à toutes les pages. */ ?>
</main>

<footer class="pied">
    <div class="conteneur pied__contenu">
        <p>© <?= date('Y') ?> <?= e($identite['prenom'] . ' ' . $identite['nom']) ?> · <?= e($identite['titre']) ?></p>
        <!-- Rempli par le JavaScript : nombre de lieux visités -->
        <p class="progression" id="progression">🏆 Lieux visités : 0 / <?= count($menu) ?></p>
        <p>
            <a href="<?= e($identite['linkedin']) ?>" target="_blank" rel="noopener">LinkedIn</a> ·
            <a href="<?= e($identite['github']) ?>" target="_blank" rel="noopener">GitHub</a> ·
            <a href="index.php?page=contact">Contact</a>
        </p>
    </div>
</footer>

<script src="assets/js/script.js"></script>
</body>
</html>
