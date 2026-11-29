<?php
/*
 * L'Octogone : mes compétences, présentées comme les stats d'un combattant.
 */
class CompetencesController extends Controller
{
    public function index()
    {
        $this->afficher('competences', [
            'titre'       => "L'Octogone · Compétences",
            'theme'       => 'competences',
            'competences' => $this->modele->getCompetences(),
        ]);
    }
}
