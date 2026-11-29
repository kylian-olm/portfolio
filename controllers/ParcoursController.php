<?php
/*
 * Le Stade : mon parcours (formations et expériences).
 */
class ParcoursController extends Controller
{
    public function index()
    {
        $this->afficher('parcours', [
            'titre'       => 'Le Stade · Parcours',
            'theme'       => 'parcours',
            'formations'  => $this->modele->getFormations(),
            'experiences' => $this->modele->getExperiences(),
        ]);
    }
}
