<?php
/*
 * L'Arcade : la liste de mes projets et la page détail d'un projet.
 */
class ProjetsController extends Controller
{
    // Liste de tous les projets
    public function index()
    {
        $this->afficher('projets', [
            'titre'   => "L'Arcade · Projets",
            'theme'   => 'projets',
            'projets' => $this->modele->getProjets(),
        ]);
    }

    // Détail d'un projet : index.php?page=projet&id=petsitter
    public function detail()
    {
        $id = $_GET['id'] ?? '';
        $projet = $this->modele->getProjet($id);

        // Si le projet n'existe pas, on affiche la page 404
        if ($projet === null) {
            (new AccueilController())->erreur404();
            return;
        }

        $this->afficher('projet', [
            'titre'  => $projet['titre'],
            'theme'  => 'projets',
            'projet' => $projet,
        ]);
    }
}
