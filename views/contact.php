<?php /* VUE : le Mercato. Variables : $identite, $erreurs, $saisie, $envoye */ ?>
<h1 class="titre-page">📝 Le Mercato <small>Contact</small></h1>

<div class="bandeau">⚡ OFFICIEL : KYLIAN OULMOU EST LIBRE DE TOUT CONTRAT · <?= e(strtoupper($identite['disponibilite'])) ?></div>

<div class="grille-2">
    <div>
        <p class="badge-dispo"><span class="point"></span> Statut : disponible pour un stage alterné</p>
        <p class="discret"><?= e($identite['recherche']) ?>.</p>
        <a class="contact" href="mailto:<?= e($identite['email']) ?>">✉️ <span><small>Email</small><?= e($identite['email']) ?></span></a>
        <a class="contact" href="<?= e($identite['linkedin']) ?>" target="_blank" rel="noopener">💼 <span><small>LinkedIn</small>Kylian Oulmou</span></a>
        <a class="contact" href="<?= e($identite['github']) ?>" target="_blank" rel="noopener">💻 <span><small>GitHub</small>@kylian-olm</span></a>
    </div>

    <!-- Formulaire envoyé en POST au même contrôleur -->
    <form class="formulaire" method="post" action="index.php?page=contact">
        <h2>📄 Faire une offre</h2>

        <?php if ($envoye): ?>
            <p class="message message--ok">✅ Merci, votre message a bien été envoyé !</p>
        <?php endif; ?>

        <?php if (!empty($erreurs)): ?>
            <div class="message message--erreur">
                <?php foreach ($erreurs as $erreur): ?>
                    <p>❌ <?= e($erreur) ?></p>
                <?php endforeach; ?>
            </div>
        <?php endif; ?>

        <label>Votre nom / entreprise
            <input type="text" name="nom" value="<?= e($saisie['nom']) ?>" required>
        </label>
        <label>Votre email
            <input type="email" name="email" value="<?= e($saisie['email']) ?>" required>
        </label>
        <label>Type d'offre
            <select name="type">
                <?php foreach (['Stage', 'Alternance', 'Projet', 'Autre'] as $type): ?>
                    <option <?= $saisie['type'] === $type ? 'selected' : '' ?>><?= $type ?></option>
                <?php endforeach; ?>
            </select>
        </label>
        <label>Message
            <textarea name="message" rows="5" required><?= e($saisie['message']) ?></textarea>
        </label>
        <button class="bouton bouton--plein" type="submit">Envoyer l'offre ✍️</button>
    </form>
</div>
