<?php
/*
 * Contrôleur de base : tous les autres contrôleurs en héritent (extends).
 * Il contient le code commun : le modèle et l'affichage d'une vue.
 */
class Controller
{
    protected $modele;

    public function __construct()
    {
        // Chaque contrôleur a accès aux données du portfolio
        $this->modele = new PortfolioModel();
    }

    /*
     * Affiche une vue entourée de l'en-tête et du pied de page.
     *  $vue     : nom du fichier dans views/ (sans .php)
     *  $donnees : tableau de variables envoyées à la vue
     */
    protected function afficher($vue, $donnees = [])
    {
        // extract() transforme ['projets' => ...] en variable $projets
        extract($donnees);

        // Infos utilisées dans toutes les pages (menu, pied de page)
        $identite = $this->modele->getIdentite();
        $menu = $this->modele->getLieux();

        require 'views/layout/header.php';
        require 'views/' . $vue . '.php';
        require 'views/layout/footer.php';
    }
}
