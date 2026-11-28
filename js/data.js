/* =====================================================================
   CONTENU DU PORTFOLIO
   ---------------------------------------------------------------------
   C'est LE SEUL fichier à modifier pour changer les textes du site.
   - Gardez les guillemets "..." autour des textes.
   - Gardez une virgule entre chaque élément d'une liste.
   - Les niveaux de compétences vont de 0 à 100.
   Après modification : enregistrez, puis rechargez la page (F5).
   ===================================================================== */

window.PORTFOLIO = {
  identite: {
    prenom: "Kylian",
    nom: "Oulmou",
    initiales: "KO",
    titre: "Étudiant en BTS SIO · option SLAM",
    recherche: "En recherche de stage alterné en développement informatique",
    disponibilite: "Stage alterné du 30/12/2026 au 19/02/2027 · 3 jours en entreprise, 2 jours en cours",
    ville: "Châtillon (92)",
    permis: "Permis B",
    email: "kylianoulmou@gmail.com",
    linkedin: "https://www.linkedin.com/in/kylian-oulmou-09997327a/",
    github: "https://github.com/kylian-olm",
    // Photo facultative : déposez une image dans le dossier assets/ puis
    // écrivez par exemple "assets/photo.jpg". Laissez "" pour afficher les initiales.
    photo: "",
    numeroMaillot: 10
  },

  profil:
    "Étudiant en BTS SIO à H3 Hitema, je recherche un stage pour mettre en pratique " +
    "mes compétences en développement web et en informatique. Dynamique, sérieux et motivé, " +
    "je suis à l'aise avec le contact humain, j'ai un bon esprit d'équipe et je m'adapte vite. " +
    "Comme sur un terrain ou dans une cage : je donne tout à chaque mission.",

  // Mes modèles (affichés dans le Stade, l'Octogone et l'Arcade)
  favoris: {
    joueur: "Karim Benzema",
    combattant: "Charles « do Bronx » Oliveira",
    jeu: "GTA V"
  },

  qualites: ["Dynamique", "Sérieux", "Esprit d'équipe", "Adaptable", "Autonome", "Ponctuel"],

  /* ---------- LE STADE : le parcours ---------- */
  formations: [
    {
      diplome: "BTS SIO — Services Informatiques aux Organisations",
      ecole: "H3 Hitema",
      lieu: "Paris 15",
      periode: "09/2025 — en cours",
      enCours: true
    },
    {
      diplome: "Baccalauréat STMG",
      ecole: "Lycée Emmanuel Mounier",
      lieu: "Châtenay-Malabry",
      periode: "09/2021 — 07/2024",
      enCours: false
    }
  ],

  experiences: [
    {
      poste: "Technicien support informatique",
      entreprise: "Algonis",
      lieu: "Ivry-sur-Seine",
      type: "Stage",
      periode: "03/2026 — 04/2026",
      missions: [
        "Suivi régulier des tickets d'incidents pour un service client efficace et rapide",
        "Assistance aux utilisateurs sur les problèmes matériels et logiciels",
        "Installation, configuration et mise à jour du matériel, des périphériques et des logiciels",
        "Préparation et vérification des postes avant livraison"
      ]
    },
    {
      poste: "Vendeur électroménager / high-tech",
      entreprise: "Darty",
      lieu: "Châtillon",
      type: "CDD",
      periode: "07/2025 — 09/2025",
      missions: [
        "Conseil personnalisé et accompagnement des clients dans leurs achats",
        "Mise en place de promotions pour dynamiser les ventes",
        "Mise en rayon selon les techniques de merchandising, étiquetage",
        "Participation aux inventaires"
      ]
    },
    {
      poste: "Magasinier",
      entreprise: "Hôpital Gustave Roussy",
      lieu: "Villejuif",
      type: "CDD",
      periode: "05/2025 — 06/2025",
      missions: [
        "Réception des marchandises et contrôle de conformité (bons de commande / livraison)",
        "Préparation des commandes en respectant délais et exigences",
        "Rangement des zones de stockage",
        "Coordination avec les acteurs de la chaîne logistique"
      ]
    }
  ],

  /* ---------- L'OCTOGONE : les compétences (stats de combattant) ---------- */
  competences: [
    {
      code: "FRP", nom: "Frappe", domaine: "Front-end & design",
      items: [
        { nom: "HTML5", niveau: 80 },
        { nom: "CSS3", niveau: 75 },
        { nom: "Bootstrap", niveau: 60 },
        { nom: "Maquettes Figma", niveau: 65 }
      ]
    },
    {
      code: "GRP", nom: "Grappling", domaine: "Back-end & données",
      items: [
        { nom: "PHP (POO, MVC)", niveau: 55 },
        { nom: "SQL / MySQL", niveau: 60 },
        { nom: "Access", niveau: 50 }
      ]
    },
    {
      code: "CRD", nom: "Cardio", domaine: "Réseau & support",
      items: [
        { nom: "Réseaux TCP/IP", niveau: 55 },
        { nom: "Support utilisateurs", niveau: 80 },
        { nom: "Installation matériel", niveau: 80 }
      ]
    },
    {
      code: "TEC", nom: "Technique", domaine: "Outils",
      items: [
        { nom: "Git & GitHub", niveau: 60 },
        { nom: "Office 365", niveau: 75 },
        { nom: "Canva", niveau: 70 }
      ]
    },
    {
      code: "MEN", nom: "Mental", domaine: "Savoir-être",
      items: [
        { nom: "Travail en équipe", niveau: 85 },
        { nom: "Autonomie", niveau: 80 },
        { nom: "Ponctualité", niveau: 90 }
      ]
    }
  ],

  langues: [
    { nom: "Français", niveau: "Langue maternelle", valeur: 100 },
    { nom: "Anglais", niveau: "Opérationnel", valeur: 65 },
    { nom: "Espagnol", niveau: "Intermédiaire", valeur: 50 },
    { nom: "Arabe", niveau: "Débutant", valeur: 20 }
  ],

  /* ---------- LE VESTIAIRE : centres d'intérêt ---------- */
  interets: [
    { icone: "⚽", titre: "Football", texte: "5 ans de pratique. Le collectif avant tout." },
    { icone: "🥊", titre: "Boxe & MMA", texte: "Discipline, cardio et mental d'acier." },
    { icone: "🏋️", titre: "Musculation", texte: "La régularité paie, à la salle comme en code." },
    { icone: "🎮", titre: "Jeux vidéo", texte: "La passion qui a inspiré ce portfolio." },
    { icone: "✈️", titre: "Voyages", texte: "Albanie, Grèce, Italie, Turquie, Espagne, Maroc, Algérie…" },
    { icone: "🏎️", titre: "Automobile", texte: "Passionné de voitures." }
  ],

  /* ---------- L'ARCADE : les projets (chaque projet = un niveau) ---------- */
  projets: [
    {
      titre: "PetSitter Local",
      sousTitre: "Mise en relation propriétaires d'animaux / gardiens bénévoles",
      annee: "2026",
      contexte: "Projet BTS SIO SLAM · équipe de 3",
      role: "Projet d'équipe : contribution sur l'ensemble des modules (annonces, candidatures, avis, admin).",
      difficulte: 3,
      couleur: "#ff5d8f",
      description:
        "Application web qui met en relation les propriétaires d'animaux et les gardiens bénévoles " +
        "du quartier. Les propriétaires publient une demande de garde, les gardiens postulent, le " +
        "propriétaire valide un gardien, puis chacun note l'autre une fois la garde terminée.",
      fonctionnalites: [
        "Annonces filtrables par ville et par type d'animal",
        "Candidatures (une par annonce) avec statuts En attente / Acceptée / Refusée",
        "Validation d'un gardien avec refus automatique des autres candidatures",
        "Avis notés de 1 à 5 après la garde",
        "Espace admin : statistiques et modération des avis",
        "Sécurité : hachage des mots de passe, requêtes préparées, protection CSRF"
      ],
      stack: ["PHP 8.1", "POO / MVC", "MySQL / PDO", "HTML5", "CSS3", "XAMPP / WAMP"],
      images: [
        { src: "https://raw.githubusercontent.com/kylian-olm/Petsitter/main/docs/maquette.png", legende: "Maquette" },
        { src: "https://raw.githubusercontent.com/kylian-olm/Petsitter/main/docs/mcd.png", legende: "MCD (base de données)" },
        { src: "https://raw.githubusercontent.com/kylian-olm/Petsitter/main/docs/diag_classes.png", legende: "Diagramme de classes" }
      ],
      liens: [{ label: "Code sur GitHub", url: "https://github.com/kylian-olm/Petsitter" }]
    },
    {
      titre: "KLN Car",
      sousTitre: "Site vitrine de location de voitures de luxe",
      annee: "2026",
      contexte: "Projet personnel · réalisé seul",
      role: "Projet réalisé seul de A à Z : design, intégration HTML/CSS/Bootstrap et JavaScript.",
      difficulte: 2,
      couleur: "#a855f7",
      description:
        "Site web d'une agence fictive de location de voitures haut de gamme (Audi RS3, BMW M4, " +
        "Porsche 918 Spyder…). Le visiteur parcourt la flotte, filtre les véhicules, consulte une " +
        "fiche détaillée avec tarifs et caractéristiques, puis contacte l'agence ou crée son compte.",
      fonctionnalites: [
        "Page d'accueil avec carrousel des véhicules phares",
        "Catalogue filtrable en JavaScript par marque, catégorie et prix maximum, avec compteur de résultats",
        "Affichage du catalogue en grille ou en liste",
        "Fiches véhicules : galerie photos, prix par jour, puissance, boîte, traction",
        "Page contact : formulaire, informations pratiques et FAQ en accordéon",
        "Pages de connexion et d'inscription",
        "Design sombre et violet, responsive (ordinateur, tablette, mobile)"
      ],
      stack: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript", "Font Awesome"],
      images: [
        { src: "assets/kln-car/accueil.jpg", legende: "Accueil" },
        { src: "assets/kln-car/accueil-vehicules.jpg", legende: "Carrousel des véhicules" },
        { src: "assets/kln-car/voitures.jpg", legende: "Catalogue et filtres" },
        { src: "assets/kln-car/detail.jpg", legende: "Fiche véhicule" },
        { src: "assets/kln-car/connexion.jpg", legende: "Connexion" }
      ],
      liens: [
        { label: "Voir le site en ligne", url: "https://kylian-olm.github.io/klnforreal/" },
        { label: "Code sur GitHub", url: "https://github.com/kylian-olm/klnforreal" }
      ]
    },
    {
      titre: "Portfolio « Level Select »",
      sousTitre: "Ce site : un portfolio qui se joue comme un jeu vidéo",
      annee: "2026",
      contexte: "Projet personnel",
      role: "Conception, design et développement de A à Z.",
      difficulte: 2,
      couleur: "#3ddcff",
      description:
        "Un monde en 2D à explorer au clavier, à la souris ou au doigt. Chaque bâtiment ouvre une " +
        "partie du portfolio, des succès se débloquent au fil de la visite et une version classique " +
        "permet de tout lire d'un coup.",
      fonctionnalites: [
        "Moteur de jeu maison en JavaScript (Canvas 2D) : déplacements, collisions, caméra",
        "Système de succès sauvegardés dans le navigateur",
        "Mini-carte, voyage rapide et version classique accessible",
        "Contenu séparé du code dans un seul fichier de données",
        "Responsive : ordinateur, tablette et mobile"
      ],
      stack: ["HTML5", "CSS3", "JavaScript", "Canvas 2D", "GitHub Pages"],
      images: [],
      liens: [
        { label: "Code sur GitHub", url: "https://github.com/kylian-olm/portfolio" }
      ]
    },
    {
      verrouille: true,
      titre: "Niveau suivant",
      sousTitre: "Prochain projet en cours de chargement…",
      annee: "",
      contexte: "",
      difficulte: 0,
      couleur: "#8b8b9e",
      description: "Ce niveau se débloquera avec mon prochain projet.",
      fonctionnalites: [],
      stack: [],
      images: [],
      liens: []
    }
  ]
};
