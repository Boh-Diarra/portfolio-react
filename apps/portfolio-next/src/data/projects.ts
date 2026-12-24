// ---------------------------------------------------------------------------
// NIVEAU 1 — Études de cas détaillées
// ---------------------------------------------------------------------------
export interface CaseStudy {
  title: string;
  tagline: string;
  image: string;
  context: string;
  challenge: string;
  solution: string[];
  result: string;
  siteLabel?: string;
  siteUrl?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    title: 'Atlantic Group',
    tagline: "Site corporate d'un groupe panafricain · Banque, assurance, industrie",
    image: '/img/atlantic-group.webp',
    context:
      'Atlantic Group, groupe panafricain fondé en 1978, réunit 34 filiales et 4 holdings (banque, assurance, industrie, métaux précieux) dans 15 pays. Après la plateforme du forum FOAPI, le groupe a confié nous a confié la refonte de son site corporate, une deuxième collaboration.',
    challenge:
      'Le site ne reflétait plus la stature du groupe. Ses contenus étaient datés, ses holdings et ses axes stratégiques mal présentés, et sa navigation ne permettait pas de comprendre en quelques clics ce que fait le groupe, ni où. Pour un partenaire, un investisseur ou un candidat, la première impression en ligne ne correspondait pas à un groupe de 48 ans présent dans 15 pays.',
    solution: [
      'Une entrée par holding (AFG, CFI Industry & Services, CFI Insurance, APMT) : chaque métier du groupe se comprend en un clic',
      'Un récit institutionnel complet (histoire, valeurs, fondateur, équipe dirigeante) qui installe la crédibilité dès la première visite',
      "La stratégie ESG, les rapports et la Fondation réunis : l'engagement du groupe devient visible et vérifiable",
      "Une carte des 15 pays qui rend l'envergure panafricaine lisible d'un coup d'œil",
      "Une salle de presse (communiqués, médias, publications) pour publier l'actualité du groupe au fil de l'eau",
      'Des accès directs pour chaque public : Carrières, recherche et contact, avec un consentement aux cookies géré par catégorie',
    ],
    result:
      "Un site à jour et structuré par métier, qui présente en un seul point d'entrée les activités du groupe, son engagement et sa présence dans 15 pays. Atlantic Group dispose désormais d'une vitrine cohérente avec son image auprès de ses partenaires, de ses investisseurs et de ses futurs talents.",
    siteLabel: 'atlantic-group.net',
    siteUrl: 'https://atlantic-group.net',
  },
  {
    title: 'FOAPI',
    tagline: 'Plateforme événementielle institutionnelle · Philanthropie internationale',
    image: '/img/FOAPI.webp',
    context:
      "FOAPI réunit des leaders philanthropes africains autour d'un forum d'envergure internationale, co-organisé par trois grandes institutions (Fondation BOAD, Atlantic Group, Future Africa). L'enjeu : une plateforme web à la hauteur du prestige de l'événement, capable de gérer les inscriptions des participants.",
    challenge:
      "Livrer une plateforme institutionnelle complète, multilingue et irréprochable dans un délai très court (moins de 30 jours), avec un système d'inscription fiable.",
    solution: [
      "Conception et développement complet de la plateforme, dans le respect de l'identité des trois institutions partenaires",
      "Système d'inscription en ligne avec collecte, suivi et traitement des participants",
      'Site multilingue et optimisé SEO, pensé pour une audience internationale',
      'Livraison intégrale en moins de 30 jours, sous forte contrainte de temps',
    ],
    result:
      "Une plateforme à la hauteur d'un forum réunissant l'élite philanthropique du continent, livrée dans un délai serré et pleinement opérationnelle pour la gestion des inscriptions.",
    siteLabel: 'foapi.org',
    siteUrl: 'https://foapi.org',
  },
  {
    title: 'LAC de Lassa',
    tagline: 'Plateforme institutionnelle & archives vivantes · Culture / Artisanat',
    image: '/img/lacdelassa.webp',
    context:
      "Le LAC de Lassa est un centre culturel majeur de Bamako, fondé en 2015, dédié à l'artisanat, la création, la recherche et la transmission des savoirs. Le centre fait vivre six ateliers permanents et documente ses projets depuis 2018.",
    challenge:
      "Donner à un lieu d'une richesse éditoriale rare une plateforme capable d'organiser et de préserver une mémoire vivante, sans jamais sacrifier la clarté de navigation.",
    solution: [
      'Architecture autour de 6 ateliers permanents (Terre, Forge, Menuiserie métallique, Matériaux naturels & recyclés, Textile, Jardin agroécologique)',
      "Système de documentation et d'archives vivantes des projets menés depuis 2018",
      'Modules dédiés : Projets, Transmissions, Résidences artistiques',
      "Boutique e-commerce d'objets artisanaux",
      'Agenda événementiel, actualités, newsletter et espace mécénat / partenariats',
      'Taxonomie rigoureuse (ateliers × projets × matières × statuts × résidences) avec navigation multi-niveaux et archivage pérenne',
    ],
    result:
      "L'un des projets les plus structurés de mon portfolio : une plateforme institutionnelle dense mais limpide, qui préserve la mémoire du centre tout en restant simple à parcourir et à enrichir.",
    siteLabel: 'lacdelassa.org',
    siteUrl: 'https://lacdelassa.org',
  },
  {
    title: 'NBB-Mali',
    tagline: 'Site corporate & catalogue produits · Industrie / Boisson',
    image: '/img/maquette_nbb.webp',
    context:
      "Les Nouvelles Brasseries Bamakoises, acteur industriel de la boisson au Mali, avaient besoin d'un site corporate à la hauteur de leur image de marque, capable de présenter leurs gammes et de générer des contacts commerciaux.",
    challenge:
      'Créer un site corporate complet, professionnel et générateur de demandes commerciales dans un délai court.',
    solution: [
      'Section produits avec catalogue des marques de boissons et pages produit dédiées',
      "Page actualités et événements de l'entreprise",
      'Optimisation SEO et responsive design',
      'Chatbot IA pour la messagerie instantanée et le support client',
      'Intégration de Google Analytics 4 pour le suivi des performances',
      "Bonus : formation complète de l'équipe NBB à l'administration du site (offerte)",
    ],
    result: '+70 % de visibilité en ligne et +45 % de demandes commerciales, pour un site livré en deux semaines.',
    siteLabel: 'nbb-mali.com',
    siteUrl: 'https://nbb-mali.com',
  },
  {
    title: 'SMCPH-Mali',
    tagline: 'Site B2B & tunnel de devis · Filière halieutique',
    image: '/img/smcph.webp',
    context:
      "SMCPH-Mali structure la filière du poisson congelé au Mali, du fleuve à la table. L'entreprise avait besoin d'un site B2B capable de présenter produits et services, et de générer des demandes de devis qualifiées.",
    challenge:
      'Traduire une chaîne de valeur complexe (du transport frigorifique à la production de glace) en un site clair, et transformer les visiteurs en demandes de devis concrètes.',
    solution: [
      'Site vitrine B2B complet avec catalogue de produits (Denté, Pargo, Sargo, Courbine…)',
      'Architecture par 6 services intégrés : Transport frigorifique, Traitement, Transformation & Congélation, Stockage, Commercialisation, Production de glace',
      'Intégration WhatsApp Business intelligente : devis pré-rempli automatiquement par produit, avec parcours distinct grossiste / restaurateur / particulier',
      'Tunnel de conversion optimisé (devis sous 24h)',
      'Section blog éditoriale et SEO local',
    ],
    result:
      'Un site B2B opérationnel qui positionne SMCPH comme un acteur structurant de la filière halieutique malienne, avec un tunnel de demande de devis fluide et une chaîne du froid clairement valorisée.',
    siteLabel: 'smcph-mali.com',
    siteUrl: 'https://smcph-mali.com',
  },
  {
    title: 'Aw Ni Keneya',
    tagline: 'Web TV santé & plateforme de sensibilisation · Santé publique / Impact social',
    image: '/img/awnikeneya.webp',
    context:
      "L'association Aw Ni Keneya agit pour l'information sanitaire et la prévention au Mali. Elle souhaitait une plateforme numérique capable de diffuser ses émissions, de rendre l'information santé accessible au plus grand nombre et de mobiliser ses publics autour de la prévention.",
    challenge:
      "Réunir sur un même site un média (émissions et replays), une base de contenus santé et des outils de participation, tout en gardant une navigation simple pour des publics très variés et un back-office que l'association peut alimenter seule.",
    solution: [
      "Web TV et rubrique de replays, avec agenda des émissions et inscription aux rappels d'émission",
      'Rubrique Santé, alimentée par une base de contenus de prévention et de bien-être',
      'Espace Interactivité : questions-réponses et quiz de la semaine',
      'Jeux-concours de mobilisation, avec règlement dédié',
      'Page consacrée à la couverture maladie (Aw Ni Keneya & RAMU)',
      "Présentation de l'association : mission, membres du bureau et partenaires",
      "Un modèle de contenus structuré, pour que l'équipe publie sans toucher à la mise en page",
      'Sécurité, sauvegardes, référencement et politique de confidentialité intégrés dès la conception',
    ],
    result:
      "Une plateforme santé complète, que l'association administre en autonomie. La plateforme a été présentée par l'association, en présence de son président, devant la Commission Santé du Conseil national de Transition (CNT), l'OMS et la Banque mondiale.",
    siteLabel: 'awnikeneya.org',
    siteUrl: 'https://awnikeneya.org',
  },
  {
    title: 'Réponse à incident & sécurisation web',
    tagline: 'Cybersécurité & infrastructure · Groupe industriel ouest-africain',
    image: '/img/cybersecurite.webp',
    context:
      'Un groupe industriel ouest-africain a constaté une compromission touchant plusieurs de ses sites et applications web, hébergés sur un même environnement.',
    challenge:
      "Neutraliser la menace sans perdre de données, empêcher la réinfection d'un site à l'autre, et remettre en service ce qui pouvait l'être en toute sécurité.",
    solution: [
      'Confinement des instances compromises et préservation des éléments de preuve',
      "Investigation : recherche d'indicateurs de compromission, de portes dérobées et de mécanismes de persistance",
      'Analyse des fichiers applicatifs, des composants du systeme, des bases de données et des comptes administrateurs',
      'Remédiation : suppression des éléments malveillants, réinstallation des composants depuis des sources fiables et restauration contrôlée des services',
      'Renforcement de la sécurité et contrôles contre la réinfection',
      'Tests HTTP, PHP et applicatifs, puis documentation de chaque vérification',
    ],
    result:
      '12 environnements web examinés et validés selon une grille de contrôle de sécurité. Les services sains ont été remis en ligne ; les instances anciennes ou jugées à risque ont été sécurisées et maintenues en confinement.',
  },
];

// ---------------------------------------------------------------------------
// NIVEAU 2 — Grille filtrable
// ---------------------------------------------------------------------------
export interface GridProject {
  title: string;
  description: string;
  category: 'Sites Web' | 'Applications Mobiles';
  image?: string;
  link?: string;
}

export const gridProjects: GridProject[] = [
  {
    title: 'Tech Sugu',
    description: 'Boutique e-commerce de PC reconditionnés, du catalogue jusqu’au paiement en ligne.',
    category: 'Sites Web',
    image: '/img/portfolio_0.webp',
    link: 'https://techsugu.com/',
  },
  {
    title: 'IFAK-Senou',
    description: 'Site institutionnel d’un institut de formation agropastorale, pensé pour attirer de nouveaux étudiants.',
    category: 'Sites Web',
    image: '/img/Ifak-Senou.webp',
    link: 'https://ifak-senou.com/',
  },
  {
    title: 'Timaro Conseil',
    description: 'Site moderne d’un cabinet de recrutement, avec assistance intelligente intégrée.',
    category: 'Sites Web',
    image: '/img/timaro-conseil.webp',
    link: 'https://www.timaroconseil.com/',
  },
  {
    title: "Virtuo'z Concept",
    description: 'Site et catalogue d’une agence de marketing terrain et publicité par l’objet, présente sur 3 pays.',
    category: 'Sites Web',
    image: '/img/virtuozconcept.webp',
  },
  {
    title: 'AfroCuisine Magazine',
    description: 'Média culinaire complet : émissions par saisons, awards et espace abonnés.',
    category: 'Sites Web',
    image: '/img/AfroCuisine-mag.webp',
    link: 'https://www.afrocuisinemagazine.com/',
  },
  {
    title: 'Djoliba Show',
    description: 'Billetterie événementielle en ligne avec QR codes scannables et paiement intégré.',
    category: 'Sites Web',
    image: '/img/Djoliba_show.webp',
    link: 'https://djoliba-show.com/',
  },
  {
    title: 'Akxa Digital',
    description: "Refonte complète et évolution du site d'une agence de marketing digital : services, formations, blog et captation de leads.",
    category: 'Sites Web',
    image: '/img/Akxadigital.webp',
    link: 'https://akxadigital.com/',
  },
  {
    title: 'Oumar Coulibaly',
    description: "Site de personal branding d'un consultant en communication : services, blog, conférences, bibliothèque d'e-books et prise de rendez-vous en ligne.",
    category: 'Sites Web',
    image: '/img/oumar-coulibaly.webp',
    link: 'https://oumarcoulibaly.com/',
  },
];

// ---------------------------------------------------------------------------
// NIVEAU 3 — Projets perso / démos
// ---------------------------------------------------------------------------
export interface Demo {
  title: string;
  tag: string;
  image: string;
}

export const demos: Demo[] = [
  { title: 'Clone Instagram', tag: 'Démo · React', image: '/img/mobile_5.webp' },
  { title: 'Fruit Store', tag: 'Démo · E-commerce', image: '/img/mobile_4.webp' },
  { title: 'Events', tag: 'Démo · Application', image: '/img/mobile_3.webp' },
];
