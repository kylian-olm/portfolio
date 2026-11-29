<?php
/*
 * Page d'accueil : l'écran « sélection du niveau ».
 */
class AccueilController extends Controller
{
    public function index()
    {
        $this->afficher('accueil', [
            'titre' => 'Accueil',
            'theme' => 'accueil',
            'lieux' => $this->modele->getLieux(),
        ]);
    }

    // Page affichée quand l'adresse n'existe pas
    public function erreur404()
    {
        http_response_code(404);
        $this->afficher('404', [
            'titre' => 'Page introuvable',
            'theme' => 'accueil',
        ]);
    }
}
