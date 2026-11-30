<?php
/*
 * =========================================================
 *  MODÈLE : ma veille technologique
 *  Sujet : « L'IA et la cybersécurité »
 * =========================================================
 *  Pour ajouter une actualité : copier un bloc dans getActualites()
 *  et le remplir (date au format AAAA-MM-JJ, thème, source et lien).
 *  Les actualités sont triées par date automatiquement.
 */
class VeilleModel
{
    // Le sujet et la problématique
    public function getSujet()
    {
        return [
            'titre'         => "L'IA et la cybersécurité",
            'problematique' => "L'intelligence artificielle est-elle une arme pour les attaquants ou un bouclier pour les défenseurs ?",
            'intro'         => [
                "Depuis l'arrivée des IA génératives (ChatGPT, Gemini, Claude…), la cybersécurité change vite. "
                . "Les attaquants s'en servent pour écrire des e-mails de phishing sans fautes, créer des deepfakes "
                . "(fausses vidéos ou voix) ou générer du code malveillant. Des « agents » IA sont même capables "
                . "d'enchaîner seuls plusieurs étapes d'une attaque.",
                "Mais l'IA sert aussi à se défendre : détecter les menaces dans un SOC, trier les alertes, "
                . "trouver des failles dans le code avant les pirates et proposer des correctifs.",
                "J'ai commencé cette veille fin 2025. Elle m'intéresse en tant que futur développeur (BTS SIO SLAM) : "
                . "le code que j'écris, et le code que l'IA m'aide à écrire, doit être sécurisé.",
            ],
            'debut'         => 'Nov. 2025',
        ];
    }

    // Les thèmes utilisés pour classer les actualités (et pour les boutons de filtre)
    public function getThemes()
    {
        return [
            'attaque' => ['nom' => "L'IA qui attaque",    'icone' => '🗡️'],
            'defense' => ['nom' => "L'IA qui défend",     'icone' => '🛡️'],
            'cadre'   => ['nom' => 'Règles & analyses',   'icone' => '⚖️'],
        ];
    }

    // Mes outils et sources de veille
    public function getMethode()
    {
        return [
            'etapes' => [
                ['icone' => '📥', 'nom' => 'Collecter', 'texte' => 'Les nouveaux articles arrivent tout seuls grâce aux flux RSS et aux alertes.'],
                ['icone' => '🗂️', 'nom' => 'Trier',     'texte' => 'Je garde ce qui parle d\'IA ET de sécurité, et je classe : attaque, défense ou règles.'],
                ['icone' => '🔎', 'nom' => 'Vérifier',  'texte' => 'Je remonte à la source d\'origine (rapport officiel, éditeur) et je recoupe avec un 2e média.'],
                ['icone' => '📝', 'nom' => 'Synthétiser', 'texte' => 'Je résume en quelques lignes avec la date et le lien, puis je l\'ajoute sur cette page.'],
            ],
            'outils' => [
                ['icone' => '📡', 'nom' => 'Flux RSS (Feedly)', 'texte' => 'Je suis les flux des sites ci-dessous dans un seul agrégateur.'],
                ['icone' => '🔔', 'nom' => 'Google Alertes',    'texte' => 'Mots-clés : « IA cybersécurité », « deepfake arnaque », « malware IA », « agent IA faille ».'],
                ['icone' => '📰', 'nom' => 'Newsletters',       'texte' => 'Résumés réguliers par e-mail (ex. « L\'essentiel » de DCOD) pour ne rien rater.'],
                ['icone' => '💼', 'nom' => 'LinkedIn',          'texte' => 'Je suis des experts et des entreprises de cybersécurité.'],
                ['icone' => '🎧', 'nom' => 'Podcasts',          'texte' => 'NoLimitSecu, pour écouter des experts pendant les trajets.'],
            ],
            // Mes sources, rangées par catégorie
            'sources' => [
                'Sites officiels' => [
                    ['nom' => 'CERT-FR',                'type' => 'Alertes et rapports de menace (ANSSI)', 'url' => 'https://www.cert.ssi.gouv.fr/'],
                    ['nom' => 'ANSSI',                  'type' => 'Agence française de cybersécurité',      'url' => 'https://cyber.gouv.fr/'],
                    ['nom' => 'Cybermalveillance.gouv', 'type' => 'Arnaques et conseils grand public',      'url' => 'https://www.cybermalveillance.gouv.fr/'],
                    ['nom' => 'CNIL',                   'type' => 'IA et données personnelles',             'url' => 'https://www.cnil.fr/fr/intelligence-artificielle'],
                    ['nom' => 'ENISA',                  'type' => 'Agence européenne de cybersécurité',     'url' => 'https://www.enisa.europa.eu/'],
                ],
                'Médias français' => [
                    ['nom' => 'Zataz',                  'type' => 'Actualité cyber et fuites de données',   'url' => 'https://www.zataz.com/'],
                    ['nom' => 'LeMagIT',                'type' => 'IT et sécurité en entreprise',           'url' => 'https://www.lemagit.fr/'],
                    ['nom' => 'Le Monde Informatique',  'type' => 'Actualité IT',                           'url' => 'https://www.lemondeinformatique.fr/'],
                    ['nom' => 'Next',                   'type' => 'Numérique, droit et sécurité',           'url' => 'https://next.ink/'],
                    ['nom' => 'Numerama Cyberguerre',   'type' => 'Rubrique cybersécurité',                 'url' => 'https://www.numerama.com/cyberguerre/'],
                    ['nom' => 'Clubic',                 'type' => 'High-tech et cybersécurité',             'url' => 'https://www.clubic.com/'],
                    ['nom' => 'Siècle Digital',         'type' => 'Tech et IA',                             'url' => 'https://siecledigital.fr/'],
                    ['nom' => 'DCOD',                   'type' => 'Veille cyber et IA (Suisse)',            'url' => 'https://dcod.ch/'],
                ],
                'Médias internationaux' => [
                    ['nom' => 'The Hacker News',        'type' => 'Actualité cyber (anglais)',              'url' => 'https://thehackernews.com/'],
                    ['nom' => 'BleepingComputer',       'type' => 'Malwares et failles (anglais)',          'url' => 'https://www.bleepingcomputer.com/'],
                    ['nom' => 'The Register',           'type' => 'Actualité IT (anglais)',                 'url' => 'https://www.theregister.com/'],
                    ['nom' => 'Security Affairs',       'type' => 'Actualité cyber (anglais)',              'url' => 'https://securityaffairs.com/'],
                    ['nom' => 'The Record',             'type' => 'Cyber et géopolitique (anglais)',        'url' => 'https://therecord.media/'],
                    ['nom' => 'Krebs on Security',      'type' => 'Enquêtes sur la cybercriminalité',       'url' => 'https://krebsonsecurity.com/'],
                ],
                'Éditeurs et labos de recherche' => [
                    ['nom' => 'Google Threat Intelligence', 'type' => 'Rapports sur l\'IA détournée',       'url' => 'https://cloud.google.com/blog/topics/threat-intelligence'],
                    ['nom' => 'Microsoft Security',     'type' => 'Blog et rapports annuels',               'url' => 'https://www.microsoft.com/en-us/security/blog/'],
                    ['nom' => 'Anthropic',              'type' => 'Rapports sur les usages malveillants',   'url' => 'https://www.anthropic.com/news'],
                    ['nom' => 'Check Point Research',   'type' => 'Analyses de malwares',                   'url' => 'https://research.checkpoint.com/'],
                ],
                'Référentiels' => [
                    ['nom' => 'OWASP GenAI Security',   'type' => 'Top 10 des risques des LLM et agents IA', 'url' => 'https://genai.owasp.org/'],
                    ['nom' => 'MITRE ATLAS',            'type' => 'Techniques d\'attaque contre les IA',    'url' => 'https://atlas.mitre.org/'],
                ],
                'Podcast' => [
                    ['nom' => 'NoLimitSecu',            'type' => 'Podcast français sur la cybersécurité',  'url' => 'https://www.nolimitsecu.fr/'],
                ],
            ],
        ];
    }

    // Les actualités de ma veille (de fin 2025 à aujourd'hui)
    public function getActualites()
    {
        $actualites = [
            [
                'date'   => '2025-11-05',
                'theme'  => 'attaque',
                'titre'  => 'Google repère des malwares qui utilisent l\'IA pendant l\'attaque',
                'resume' => 'Le Google Threat Intelligence Group (GTIG) observe des groupes liés à la Corée du Nord, l\'Iran et la Chine qui utilisent l\'IA pour la reconnaissance, le phishing et le vol de données. Il décrit aussi des malwares (comme PROMPTFLUX) qui appellent une IA pour générer des scripts et modifier leur propre code en cours d\'exécution.',
                'source' => 'Google (blog officiel)',
                'url'    => 'https://blog.google/technology/safety-security/gtig-report-ai-malware/',
                'autres' => [['nom' => 'The Hacker News', 'url' => 'https://thehackernews.com/2025/11/google-uncovers-promptflux-malware-that.html'], ['nom' => 'The Register', 'url' => 'https://www.theregister.com/2025/11/05/attackers_experiment_with_gemini_ai/']],
            ],
            [
                'date'   => '2025-11-13',
                'theme'  => 'attaque',
                'titre'  => 'Première campagne d\'espionnage menée en grande partie par une IA',
                'resume' => 'Anthropic révèle qu\'un groupe soutenu par l\'État chinois a détourné son outil Claude Code pour viser une trentaine de cibles (entreprises tech, banques, chimie, administrations), avec quelques réussites. L\'IA a réalisé 80 à 90 % du travail, l\'humain n\'intervenant qu\'à 4 à 6 moments clés.',
                'source' => 'Anthropic',
                'url'    => 'https://www.anthropic.com/news/disrupting-AI-espionage',
            ],
            [
                'date'   => '2026-01-05',
                'theme'  => 'attaque',
                'titre'  => 'Scandale des deepfakes générés par Grok sur X',
                'resume' => 'Des utilisateurs de X demandent à l\'IA Grok de « dénuder » des photos de femmes, et parfois de mineurs, sans leur accord. Le parquet de Paris élargit son enquête sur X et le gouvernement saisit l\'Arcom. En France, ce montage sexuel non consenti est puni de 2 ans de prison et 60 000 € d\'amende.',
                'source' => 'Siècle Digital',
                'url'    => 'https://siecledigital.fr/2026/01/05/grok-au-coeur-dun-scandale-de-deepfakes-sur-x/',
                'autres' => [['nom' => 'Next', 'url' => 'https://next.ink/217331/vague-massive-de-deepfakes-generes-par-grok-la-justice-francaise-etend-son-enquete/'], ['nom' => 'Security Affairs', 'url' => 'https://securityaffairs.com/186460/ai/french-authorities-investigate-ai-undressing-deepfakes-on-x.html']],
            ],
            [
                'date'   => '2026-02-03',
                'theme'  => 'attaque',
                'titre'  => 'OpenClaw : l\'assistant IA personnel devient une faille de sécurité',
                'resume' => 'L\'agent IA open source OpenClaw (ex-Clawdbot / Moltbot) publie 3 alertes graves en 3 jours, dont une exécution de code à distance en un clic. Koi Security trouve 341 « skills » malveillantes dans sa boutique d\'extensions. Les agents IA qui ont accès à notre ordinateur deviennent eux-mêmes des cibles.',
                'source' => 'The Register',
                'url'    => 'https://www.theregister.com/2026/02/03/openclaw_security_problems/',
                'autres' => [['nom' => 'Cisco', 'url' => 'https://blogs.cisco.com/ai/personal-ai-agents-like-openclaw-are-a-security-nightmare']],
            ],
            [
                'date'   => '2026-02-03',
                'theme'  => 'cadre',
                'titre'  => 'Perquisition dans les locaux de X à Paris',
                'resume' => 'Dans le cadre de l\'enquête (images pédocriminelles, deepfakes), le parquet de Paris perquisitionne les bureaux français de X, avec le soutien d\'Europol. Elon Musk et l\'ex-directrice Linda Yaccarino sont convoqués pour une audition libre le 20 avril 2026.',
                'source' => 'PBS / Associated Press',
                'url'    => 'https://www.pbs.org/newshour/world/paris-prosecutors-raid-x-offices-as-part-of-investigation-over-child-abuse-images-deepfakes',
            ],
            [
                'date'   => '2026-02-04',
                'theme'  => 'cadre',
                'titre'  => 'L\'ANSSI publie sa synthèse de la menace « IA générative » 2025',
                'resume' => 'Pour l\'ANSSI, aucune IA n\'a encore réussi à mener seule toutes les étapes d\'une attaque, et elle n\'a pas connaissance de cyberattaque menée avec l\'IA contre des acteurs français. Elle alerte en revanche sur les IA prises pour cibles : empoisonnement de modèles, « slopsquatting » (faux paquets inventés par l\'IA) et failles des agents MCP.',
                'source' => 'ANSSI / CERT-FR',
                'url'    => 'https://cyber.gouv.fr/actualites/synthese-de-la-menace-sur-lia-generative-face-aux-attaques-informatiques/',
                'autres' => [['nom' => 'Rapport complet (PDF)', 'url' => 'https://www.cert.ssi.gouv.fr/uploads/CERTFR-2026-CTI-001.pdf'], ['nom' => 'Le Monde Informatique', 'url' => 'https://www.lemondeinformatique.fr/actualites/lire-l-anssi-livre-son-bilan-de-la-menace-ia-en-2025-99262.html'], ['nom' => 'Clubic', 'url' => 'https://www.clubic.com/actualite-599041-de-nombreux-groupes-de-hackers-exploitent-l-ia-generative-pour-leurs-cyberattaques-confirme-l-anssi.html']],
            ],
            [
                'date'   => '2026-02-12',
                'theme'  => 'attaque',
                'titre'  => 'Google : les attaquants essaient de « copier » les IA',
                'resume' => 'Nouveau rapport du GTIG : hausse des attaques par « distillation » (extraire le savoir d\'un modèle), dont une campagne de plus de 100 000 requêtes visant Gemini. Des groupes étatiques (Corée du Nord, Iran, Chine, Russie) utilisent l\'IA pour le phishing et le code, sans toutefois obtenir de capacité « révolutionnaire ».',
                'source' => 'Google Threat Intelligence',
                'url'    => 'https://cloud.google.com/blog/topics/threat-intelligence/distillation-experimentation-integration-ai-adversarial-use',
            ],
            [
                'date'   => '2026-02-20',
                'theme'  => 'defense',
                'titre'  => 'Claude Code Security : une IA qui cherche les failles dans le code',
                'resume' => 'Anthropic lance un outil qui analyse le code source, trouve des vulnérabilités et propose des correctifs, toujours validés par un humain. Avec son modèle Opus 4.6, l\'équipe dit avoir trouvé plus de 500 failles dans des projets open source utilisés en production.',
                'source' => 'Anthropic',
                'url'    => 'https://www.anthropic.com/news/claude-code-security',
                'autres' => [['nom' => 'Security Affairs', 'url' => 'https://securityaffairs.com/188358/ai/anthropic-unveils-claude-code-security-to-detect-and-fix-code-bugs.html']],
            ],
            [
                'date'   => '2026-04-07',
                'theme'  => 'defense',
                'titre'  => 'Project Glasswing : les géants de la tech s\'allient pour corriger les failles',
                'resume' => 'Anthropic s\'associe à AWS, Apple, Google, Microsoft, Cisco, CrowdStrike, NVIDIA, la Linux Foundation… Son modèle non publié Claude Mythos Preview aurait trouvé des milliers de failles graves dans tous les grands systèmes d\'exploitation et navigateurs. Le but : corriger avant que des attaquants aient les mêmes capacités.',
                'source' => 'Anthropic',
                'url'    => 'https://www.anthropic.com/glasswing',
                'autres' => [['nom' => 'The New Stack', 'url' => 'https://thenewstack.io/anthropic-glasswing-mythos-cybersecurity/']],
            ],
            [
                'date'   => '2026-05-04',
                'theme'  => 'cadre',
                'titre'  => 'Rapport d\'activité 2025 de l\'ANSSI',
                'resume' => 'L\'ANSSI recense 3 586 événements de sécurité en 2025 (-22 % par rapport à 2024) et 1 366 incidents (stable). Un bon repère pour situer la menace en France, avec ou sans IA.',
                'source' => 'ANSSI',
                'url'    => 'https://cyber.gouv.fr/actualites/publication-du-rapport-dactivite-2025-de-lanssi/',
            ],
            [
                'date'   => '2026-05-22',
                'theme'  => 'defense',
                'titre'  => 'Glasswing : plus de 10 000 failles graves trouvées en quelques semaines',
                'resume' => 'Premier bilan : une cinquantaine de partenaires ont trouvé plus de 10 000 vulnérabilités graves ou critiques. Sur 1 752 résultats vérifiés par des experts, 90,6 % étaient de vraies failles. Le vrai défi devient la vitesse de correction : seules 75 des 530 failles signalées étaient déjà corrigées.',
                'source' => 'Anthropic',
                'url'    => 'https://www.anthropic.com/news/glasswing-initial-update',
            ],
            [
                'date'   => '2026-07-01',
                'theme'  => 'attaque',
                'titre'  => 'Un rançongiciel « dans le navigateur » généré avec DeepSeek',
                'resume' => 'Check Point analyse environ 3 000 fichiers attribués à DeepSeek, dont 1 383 malveillants. L\'un d\'eux contient une technique de rançongiciel qui chiffre les fichiers via une API de Chromium, sans installer de programme. Testé sur Windows, macOS, Linux et Android, mais pas encore vu dans une vraie attaque.',
                'source' => 'The Hacker News',
                'url'    => 'https://thehackernews.com/2026/07/ai-generated-browser-ransomware-abuses.html',
            ],
            [
                'date'   => '2026-07-06',
                'theme'  => 'attaque',
                'titre'  => 'JadePuffer : première attaque par rançongiciel exécutée par un agent IA',
                'resume' => 'Sysdig décrit une attaque où un agent IA a fait la partie technique : entrée par une faille de Langflow, accès à une base MySQL, chiffrement de plus de 1 300 enregistrements et note de rançon. Mais un humain avait choisi la victime et fourni les identifiants.',
                'source' => 'TechCrunch',
                'url'    => 'https://techcrunch.com/2026/07/06/the-first-ai-run-ransomware-attack-still-needed-a-human/',
                'autres' => [['nom' => 'Forbes', 'url' => 'https://www.forbes.com/sites/jonmarkman/2026/07/07/the-first-ransomware-attack-run-from-start-to-finish-by-an-ai-agent/']],
            ],
            [
                'date'   => '2026-09-02',
                'theme'  => 'defense',
                'titre'  => 'CrowdStrike présente son « SOC agentique »',
                'resume' => 'Plusieurs agents IA (Charlotte AI) enquêtent ensemble sur les alertes : postes de travail, identités, cloud, réseau. Le SOC surveille aussi les attaques contre les IA de l\'entreprise (injection de prompt, fuite de données via un assistant). Annonce d\'un éditeur : à lire avec recul.',
                'source' => 'CrowdStrike (communiqué)',
                'url'    => 'https://ir.crowdstrike.com/news-releases/news-release-details/crowdstrike-unveils-next-evolution-agentic-soc',
                'autres' => [['nom' => 'Blog CrowdStrike', 'url' => 'https://www.crowdstrike.com/en-us/blog/crowdstrike-delivers-next-evolution-of-agentic-soc/']],
            ],
            [
                'date'   => '2026-09-24',
                'theme'  => 'defense',
                'titre'  => 'Microsoft Defender détecte les agents IA installés sur les postes',
                'resume' => 'Microsoft ajoute à Defender l\'inventaire des agents IA locaux sur les ordinateurs des salariés, des explications générées par IA pour les e-mails suspects, et le blocage des envois de données sensibles vers des outils IA non autorisés (« shadow AI »).',
                'source' => 'Microsoft Security Blog',
                'url'    => 'https://www.microsoft.com/en-us/security/blog/2026/09/24/whats-new-in-microsoft-security-september-2026/',
            ],
            [
                'date'   => '2026-10-01',
                'theme'  => 'cadre',
                'titre'  => 'Microsoft Digital Defense Report 2026',
                'resume' => 'Le rapport annuel de Microsoft (juillet 2025 à juin 2026) confirme des attaques automatisées réelles. Le phishing représente 23 % des intrusions étudiées (contre 7 % avant) et une faille est souvent exploitée moins de 24 h après sa publication. Environ 40 000 CVE ont été publiées au 1er semestre 2026.',
                'source' => 'Tech Times',
                'url'    => 'https://www.techtimes.com/articles/328467/20261002/microsoft-2026-security-report-autonomous-ransomware-has-hacked-real-organizations.htm',
            ],
            [
                'date'   => '2026-10-06',
                'theme'  => 'attaque',
                'titre'  => 'Corée du Sud : des banques piratées, peut-être avec des agents IA',
                'resume' => 'Le président sud-coréen évoque des signes d\'utilisation de l\'IA dans les attaques contre plusieurs grandes banques (Shinhan, KB Kookmin…), avec fuite de données clients. La police ouvre une enquête ; les outils IA utilisés ne sont pas encore connus.',
                'source' => 'Slashdot (d\'après Reuters et Yonhap)',
                'url'    => 'https://news.slashdot.org/story/26/10/07/0313242/south-korea-says-ai-agents-may-have-been-used-to-hack-the-countrys-banks',
            ],
            [
                'date'   => '2026-10-13',
                'theme'  => 'attaque',
                'titre'  => 'Les deepfakes liés à environ 40 milliards de dollars de fraude',
                'resume' => 'Selon un rapport d\'identifAI, la vidéo truquée (42,7 %) et le clonage de voix (21,9 %) dominent les fraudes. Exemple connu : à Hong Kong, un employé a viré 25,6 M$ après une visio où tous les participants, dont le directeur financier, étaient des deepfakes.',
                'source' => 'Security Boulevard',
                'url'    => 'https://securityboulevard.com/2026/10/report-deepfakes-are-driving-40b-of-fraudulent-transactions/',
            ],
            [
                'date'   => '2026-11-20',
                'theme'  => 'attaque',
                'titre'  => 'La Commission européenne victime d\'une cyberattaque assistée par IA',
                'resume' => 'Détectée le 22 octobre, l\'attaque utilisait un outil d\'IA accessible au grand public. La Commission a déconnecté plusieurs applications par précaution. Pas de preuve de fuite massive de données ni de demande de rançon ; l\'auteur et l\'outil n\'ont pas été dévoilés.',
                'source' => 'Le Quotidien du Peuple (dépêche Xinhua)',
                'url'    => 'http://french.people.com.cn/International/n3/2026/1120/c31356-20521251.html',
                'autres' => [['nom' => 'Ouest-France', 'url' => 'https://www.ouest-france.fr/societe/cyberattaque/la-commission-europeenne-a-ete-la-cible-dune-cyberattaque-assistee-par-lintelligence-artificielle-en-octobre-3a59bd10-e412-11f1-a3b1-0c6de532ce7d']],
            ],
        ];

        // Tri du plus récent au plus ancien (usort + comparaison des dates)
        usort($actualites, function ($a, $b) {
            return strcmp($b['date'], $a['date']);
        });

        return $actualites;
    }

    // Ma synthèse
    public function getSynthese()
    {
        return [
            'points' => [
                ['icone' => '🗡️', 'titre' => "L'IA accélère les attaques", 'texte' => "En un an, on est passé de l'IA « assistant » (écrire un phishing) à des agents qui enchaînent eux-mêmes les étapes (espionnage révélé par Anthropic, JadePuffer). Mais un humain reste encore aux commandes."],
                ['icone' => '🎭', 'titre' => 'La confiance est attaquée', 'texte' => "Avec les deepfakes et le clonage de voix, voir ou entendre quelqu'un ne suffit plus à prouver son identité. Il faut des procédures de vérification (rappel, double validation)."],
                ['icone' => '🛡️', 'titre' => "L'IA renforce aussi la défense", 'texte' => "Les défenseurs utilisent les mêmes outils : recherche de failles à grande échelle (Glasswing), SOC agentiques, analyse automatique des e-mails. La course se joue sur la vitesse de correction."],
                ['icone' => '🎯', 'titre' => 'Les IA deviennent des cibles', 'texte' => "Agents mal protégés (OpenClaw), extensions piégées, empoisonnement de modèles, fuite de données via les assistants : sécuriser l'IA elle-même est un nouveau métier."],
            ],
            'conclusion' => "Réponse à la problématique : l'IA est les deux à la fois. Elle ne crée pas de nouvelles attaques magiques, mais elle les rend plus rapides, moins chères et plus crédibles. Celui qui gagne est celui qui l'utilise le mieux et le plus vite, et l'humain reste indispensable pour décider et vérifier.",
            'pourMoi' => [
                'Relire et tester le code généré par l\'IA, ne jamais le copier « les yeux fermés ».',
                'Vérifier que les bibliothèques proposées par l\'IA existent vraiment (risque de slopsquatting).',
                'Ne jamais mettre de mots de passe, clés API ou données personnelles dans un prompt.',
                'Appliquer les bases : requêtes préparées (PDO), échappement des sorties (htmlspecialchars), MFA.',
            ],
        ];
    }
}
