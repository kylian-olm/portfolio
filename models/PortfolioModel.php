<?php
/*
 * =========================================================
 *  MODÈLE : toutes les données du portfolio
 * =========================================================
 *  Pour modifier un texte du site, c'est ICI qu'il faut le faire.
 *  Les données sont rangées dans des tableaux PHP.
 *  (Dans un projet plus gros, elles viendraient d'une base MySQL.)
 */
class PortfolioModel
{
    // Mes informations personnelles
    public function getIdentite()
    {
        return [
            'prenom'        => 'Kylian',
            'nom'           => 'Oulmou',
            'initiales'     => 'KO',
            'titre'         => 'Étudiant en BTS SIO · option SLAM',
            'recherche'     => 'En recherche de stage alterné en développement informatique',
            'disponibilite' => 'Stage alterné du 30/12/2026 au 19/02/2027 · 3 jours en entreprise, 2 jours en cours',
            'ville'         => 'Châtillon (92)',
            'permis'        => 'Permis B',
            'email'         => 'kylianoulmou@gmail.com',
            'linkedin'      => 'https://www.linkedin.com/in/kylian-oulmou-09997327a/',
            'github'        => 'https://github.com/kylian-olm',
            // Photo facultative : mettez une image dans assets/img/ et écrivez son chemin ici
            'photo'         => '',
        ];
    }

    // Les 6 lieux du site (utilisés pour le menu et l'écran d'accueil)
    public function getLieux()
    {
        return [
            ['page' => 'profil',      'nom' => 'Le Vestiaire', 'sous' => 'Profil',      'icone' => '👕', 'texte' => 'Qui je suis, mes langues et mes passions.'],
            ['page' => 'parcours',    'nom' => 'Le Stade',     'sous' => 'Parcours',    'icone' => '🏟️', 'texte' => 'Mes formations et mes expériences.'],
            ['page' => 'competences', 'nom' => "L'Octogone",   'sous' => 'Compétences', 'icone' => '🥊', 'texte' => 'Mes compétences, comme les stats d\'un combattant.'],
            ['page' => 'projets',     'nom' => "L'Arcade",     'sous' => 'Projets',     'icone' => '🕹️', 'texte' => 'Mes projets, présentés comme des niveaux.'],
            ['page' => 'veille',      'nom' => 'Le Radar',     'sous' => 'Veille',      'icone' => '📡', 'texte' => 'Ma veille technologique : l\'IA et la cybersécurité.'],
            ['page' => 'contact',     'nom' => 'Le Mercato',   'sous' => 'Contact',     'icone' => '📝', 'texte' => 'Me contacter pour un stage.'],
        ];
    }

    public function getProfil()
    {
        return "Étudiant en BTS SIO à H3 Hitema, je recherche un stage pour mettre en pratique "
            . "mes compétences en développement web et en informatique. Dynamique, sérieux et motivé, "
            . "je suis à l'aise avec le contact humain, j'ai un bon esprit d'équipe et je m'adapte vite. "
            . "Comme sur un terrain ou dans une cage : je donne tout à chaque mission.";
    }

    public function getQualites()
    {
        return ['Dynamique', 'Sérieux', "Esprit d'équipe", 'Adaptable', 'Autonome', 'Ponctuel', 'Permis B'];
    }

    public function getFavoris()
    {
        return [
            ['icone' => '⚽', 'label' => 'Joueur préféré',     'nom' => 'Karim Benzema'],
            ['icone' => '🥊', 'label' => 'Combattant préféré', 'nom' => 'Charles « do Bronx » Oliveira'],
            ['icone' => '🎮', 'label' => 'Jeu préféré',        'nom' => 'GTA V'],
        ];
    }

    public function getLangues()
    {
        return [
            ['nom' => 'Français', 'niveau' => 'Langue maternelle', 'valeur' => 100],
            ['nom' => 'Anglais',  'niveau' => 'Opérationnel',      'valeur' => 65],
            ['nom' => 'Espagnol', 'niveau' => 'Intermédiaire',     'valeur' => 50],
            ['nom' => 'Arabe',    'niveau' => 'Débutant',          'valeur' => 20],
        ];
    }

    public function getInterets()
    {
        return [
            ['icone' => '⚽', 'titre' => 'Football',    'texte' => '5 ans de pratique. Le collectif avant tout.'],
            ['icone' => '🥊', 'titre' => 'Boxe & MMA',  'texte' => 'Discipline, cardio et mental d\'acier.'],
            ['icone' => '🏋️', 'titre' => 'Musculation', 'texte' => 'La régularité paie, à la salle comme en code.'],
            ['icone' => '🎮', 'titre' => 'Jeux vidéo',  'texte' => 'La passion qui a inspiré ce portfolio.'],
            ['icone' => '✈️', 'titre' => 'Voyages',     'texte' => 'Albanie, Grèce, Italie, Turquie, Espagne, Maroc, Algérie…'],
            ['icone' => '🏎️', 'titre' => 'Automobile',  'texte' => 'Passionné de voitures.'],
        ];
    }

    public function getFormations()
    {
        return [
            ['diplome' => 'BTS SIO — Services Informatiques aux Organisations (option SLAM)', 'ecole' => 'H3 Hitema', 'lieu' => 'Paris 15', 'periode' => '09/2025 — en cours', 'enCours' => true],
            ['diplome' => 'Baccalauréat STMG', 'ecole' => 'Lycée Emmanuel Mounier', 'lieu' => 'Châtenay-Malabry', 'periode' => '09/2021 — 07/2024', 'enCours' => false],
        ];
    }

    public function getExperiences()
    {
        return [
            [
                'poste' => 'Technicien support informatique', 'entreprise' => 'Algonis', 'lieu' => 'Ivry-sur-Seine',
                'type' => 'Stage', 'periode' => '03/2026 — 04/2026',
                'missions' => [
                    "Suivi régulier des tickets d'incidents pour un service client efficace et rapide",
                    'Assistance aux utilisateurs sur les problèmes matériels et logiciels',
                    'Installation, configuration et mise à jour du matériel, des périphériques et des logiciels',
                    'Préparation et vérification des postes avant livraison',
                ],
            ],
            [
                'poste' => 'Vendeur électroménager / high-tech', 'entreprise' => 'Darty', 'lieu' => 'Châtillon',
                'type' => 'CDD', 'periode' => '07/2025 — 09/2025',
                'missions' => [
                    'Conseil personnalisé et accompagnement des clients dans leurs achats',
                    'Mise en place de promotions pour dynamiser les ventes',
                    'Mise en rayon selon les techniques de merchandising, étiquetage',
                    'Participation aux inventaires',
                ],
            ],
            [
                'poste' => 'Magasinier', 'entreprise' => 'Hôpital Gustave Roussy', 'lieu' => 'Villejuif',
                'type' => 'CDD', 'periode' => '05/2025 — 06/2025',
                'missions' => [
                    'Réception des marchandises et contrôle de conformité (bons de commande / livraison)',
                    'Préparation des commandes en respectant délais et exigences',
                    'Rangement des zones de stockage',
                    'Coordination avec les acteurs de la chaîne logistique',
                ],
            ],
        ];
    }

    // Compétences : niveau de 0 à 100 (à ajuster selon votre ressenti)
    public function getCompetences()
    {
        return [
            ['code' => 'FRP', 'nom' => 'Frappe', 'domaine' => 'Front-end & design', 'items' => [
                ['nom' => 'HTML5', 'niveau' => 80], ['nom' => 'CSS3', 'niveau' => 75],
                ['nom' => 'Bootstrap', 'niveau' => 60], ['nom' => 'Maquettes Figma', 'niveau' => 65],
            ]],
            ['code' => 'GRP', 'nom' => 'Grappling', 'domaine' => 'Back-end & données', 'items' => [
                ['nom' => 'PHP (POO, MVC)', 'niveau' => 55], ['nom' => 'SQL / MySQL', 'niveau' => 60],
                ['nom' => 'JavaScript', 'niveau' => 40],
            ]],
            ['code' => 'CRD', 'nom' => 'Cardio', 'domaine' => 'Réseau & support', 'items' => [
                ['nom' => 'Réseaux TCP/IP', 'niveau' => 55], ['nom' => 'Support utilisateurs', 'niveau' => 80],
                ['nom' => 'Installation matériel', 'niveau' => 80],
            ]],
            ['code' => 'TEC', 'nom' => 'Technique', 'domaine' => 'Outils', 'items' => [
                ['nom' => 'Git & GitHub', 'niveau' => 60], ['nom' => 'Office 365', 'niveau' => 75],
                ['nom' => 'Canva', 'niveau' => 70],
            ]],
            ['code' => 'MEN', 'nom' => 'Mental', 'domaine' => 'Savoir-être', 'items' => [
                ['nom' => 'Travail en équipe', 'niveau' => 85], ['nom' => 'Autonomie', 'niveau' => 80],
                ['nom' => 'Ponctualité', 'niveau' => 90],
            ]],
        ];
    }

    // Mes projets (l'id sert dans l'adresse : index.php?page=projet&id=...)
    public function getProjets()
    {
        return [
            [
                'id' => 'petsitter', 'titre' => 'PetSitter Local', 'annee' => '2026', 'couleur' => '#ff5d8f',
                'resume' => "Mise en relation entre propriétaires d'animaux et gardiens bénévoles du quartier.",
                'contexte' => "Projet BTS SIO SLAM · équipe de 3 · contribution sur l'ensemble des modules",
                'description' => "Application web : les propriétaires publient une demande de garde, les gardiens postulent, "
                    . "le propriétaire valide un gardien, puis chacun note l'autre une fois la garde terminée.",
                'fonctionnalites' => [
                    "Annonces filtrables par ville et par type d'animal",
                    'Candidatures avec statuts En attente / Acceptée / Refusée',
                    "Validation d'un gardien avec refus automatique des autres",
                    'Avis notés de 1 à 5 après la garde',
                    'Espace admin : statistiques et modération des avis',
                    'Sécurité : mots de passe hachés, requêtes préparées, protection CSRF',
                ],
                'technos' => ['PHP 8.1', 'POO / MVC', 'MySQL / PDO', 'HTML5', 'CSS3'],
                'images' => [
                    ['src' => 'https://raw.githubusercontent.com/kylian-olm/Petsitter/main/docs/maquette.png', 'legende' => 'Maquette'],
                    ['src' => 'https://raw.githubusercontent.com/kylian-olm/Petsitter/main/docs/mcd.png', 'legende' => 'MCD (base de données)'],
                    ['src' => 'https://raw.githubusercontent.com/kylian-olm/Petsitter/main/docs/diag_classes.png', 'legende' => 'Diagramme de classes'],
                ],
                'liens' => [['label' => 'Code sur GitHub', 'url' => 'https://github.com/kylian-olm/Petsitter']],
            ],
            [
                'id' => 'kln-car', 'titre' => 'KLN Car', 'annee' => '2026', 'couleur' => '#a855f7',
                'resume' => 'Site vitrine de location de voitures de luxe.',
                'contexte' => 'Projet personnel · réalisé seul',
                'description' => "Site d'une agence fictive de location de voitures haut de gamme. Le visiteur parcourt la flotte, "
                    . 'filtre les véhicules, consulte une fiche détaillée puis contacte l\'agence ou crée son compte.',
                'fonctionnalites' => [
                    "Page d'accueil avec carrousel des véhicules phares",
                    'Catalogue filtrable en JavaScript (marque, catégorie, prix maximum)',
                    'Fiches véhicules : galerie, prix par jour, caractéristiques',
                    'Pages contact, connexion et inscription',
                    'Design responsive (ordinateur, tablette, mobile)',
                ],
                'technos' => ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript'],
                'images' => [
                    ['src' => 'assets/img/kln-car/accueil.jpg', 'legende' => 'Accueil'],
                    ['src' => 'assets/img/kln-car/accueil-vehicules.jpg', 'legende' => 'Carrousel des véhicules'],
                    ['src' => 'assets/img/kln-car/voitures.jpg', 'legende' => 'Catalogue et filtres'],
                    ['src' => 'assets/img/kln-car/detail.jpg', 'legende' => 'Fiche véhicule'],
                    ['src' => 'assets/img/kln-car/connexion.jpg', 'legende' => 'Connexion'],
                ],
                'liens' => [
                    ['label' => 'Voir le site en ligne', 'url' => 'https://kylian-olm.github.io/klnforreal/'],
                    ['label' => 'Code sur GitHub', 'url' => 'https://github.com/kylian-olm/klnforreal'],
                ],
            ],
            [
                'id' => 'portfolio', 'titre' => 'Ce portfolio', 'annee' => '2026', 'couleur' => '#ffd23f',
                'resume' => 'Portfolio en PHP avec une architecture MVC, sur le thème du jeu vidéo et du sport.',
                'contexte' => 'Projet personnel · réalisé seul',
                'description' => "Le site que vous visitez. Un routeur unique (index.php) appelle le bon contrôleur, "
                    . 'qui récupère les données dans le modèle puis les envoie à la vue.',
                'fonctionnalites' => [
                    'Architecture MVC : routeur, contrôleurs, modèles, vues',
                    'Formulaire de contact vérifié en PHP, messages enregistrés dans un fichier',
                    'Protection de l\'affichage contre les failles XSS (htmlspecialchars)',
                    'Un peu de JavaScript : menu mobile et compteur des lieux visités',
                    'Design responsive en CSS',
                ],
                'technos' => ['PHP', 'MVC', 'HTML5', 'CSS3', 'JavaScript'],
                'images' => [],
                'liens' => [['label' => 'Code sur GitHub', 'url' => 'https://github.com/kylian-olm/portfolio']],
            ],
        ];
    }

    // Cherche un projet par son id. Renvoie null s'il n'existe pas.
    public function getProjet($id)
    {
        foreach ($this->getProjets() as $projet) {
            if ($projet['id'] === $id) {
                return $projet;
            }
        }
        return null;
    }
}
