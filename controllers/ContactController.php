<?php
/*
 * Le Mercato : page contact avec formulaire.
 *  - Méthode GET  : on affiche le formulaire
 *  - Méthode POST : on vérifie les champs puis on enregistre le message
 */
class ContactController extends Controller
{
    public function index()
    {
        $erreurs = [];
        $saisie = ['nom' => '', 'email' => '', 'type' => 'Stage', 'message' => ''];

        // Le formulaire a été envoyé
        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            // trim() enlève les espaces au début et à la fin
            $saisie['nom'] = trim($_POST['nom'] ?? '');
            $saisie['email'] = trim($_POST['email'] ?? '');
            $saisie['type'] = trim($_POST['type'] ?? 'Stage');
            $saisie['message'] = trim($_POST['message'] ?? '');

            // Vérifications côté serveur (on ne fait jamais confiance au navigateur)
            if ($saisie['nom'] === '') {
                $erreurs[] = 'Merci d\'indiquer votre nom ou votre entreprise.';
            }
            if (!filter_var($saisie['email'], FILTER_VALIDATE_EMAIL)) {
                $erreurs[] = 'L\'adresse email n\'est pas valide.';
            }
            if (strlen($saisie['message']) < 10) {
                $erreurs[] = 'Le message doit faire au moins 10 caractères.';
            }

            // Aucune erreur : on enregistre grâce au modèle puis on redirige
            if (empty($erreurs)) {
                $messages = new MessageModel();
                $messages->enregistrer($saisie['nom'], $saisie['email'], $saisie['type'], $saisie['message']);

                // Redirection (évite de renvoyer le formulaire si on actualise la page)
                header('Location: index.php?page=contact&envoye=1');
                exit;
            }
        }

        $this->afficher('contact', [
            'titre'   => 'Le Mercato · Contact',
            'theme'   => 'contact',
            'erreurs' => $erreurs,
            'saisie'  => $saisie,
            'envoye'  => isset($_GET['envoye']),
        ]);
    }
}
