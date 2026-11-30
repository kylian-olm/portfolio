<?php
/*
 * Le Radar : ma veille technologique « L'IA et la cybersécurité ».
 * Les données viennent d'un modèle à part : models/VeilleModel.php
 */
class VeilleController extends Controller
{
    public function index()
    {
        $veille = new VeilleModel();

        $this->afficher('veille', [
            'titre'      => 'Le Radar · Veille technologique',
            'theme'      => 'veille',
            'sujet'      => $veille->getSujet(),
            'themes'     => $veille->getThemes(),
            'methode'    => $veille->getMethode(),
            'actualites' => $veille->getActualites(),
            'synthese'   => $veille->getSynthese(),
        ]);
    }
}
