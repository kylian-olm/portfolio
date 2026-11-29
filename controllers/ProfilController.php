<?php
/*
 * Le Vestiaire : qui je suis (profil, langues, centres d'intérêt).
 */
class ProfilController extends Controller
{
    public function index()
    {
        $this->afficher('profil', [
            'titre'    => 'Le Vestiaire · Profil',
            'theme'    => 'profil',
            'profil'   => $this->modele->getProfil(),
            'qualites' => $this->modele->getQualites(),
            'langues'  => $this->modele->getLangues(),
            'interets' => $this->modele->getInterets(),
            'favoris'  => $this->modele->getFavoris(),
        ]);
    }
}
