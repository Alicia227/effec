// Données complètes des modules SIG Academy

export interface LessonContent {
  title: string
  content: string
}

export interface ModuleSection {
  title: string
  content: string
  items?: string[]
}

export interface Module {
  id: string
  code: string
  title: string
  description: string
  duration: string
  icon: string
  color: string
  isPremium: boolean
  order: number
  sections: ModuleSection[]
  tutorial: string[]
  important: string[]
  errors: string[]
  quiz?: { question: string; options: string[]; answer: number }[]
}

// ============= MODULES GRATUITS (15) =============

export const freeModules: Module[] = [
  {
    id: 'free-1',
    code: 'intro-sig-qgis',
    title: 'Introduction au SIG et QGIS',
    description: 'Découvrez les fondamentaux des Systèmes d\'Information Géographique et du logiciel QGIS.',
    duration: '45 min',
    icon: 'Map',
    color: 'emerald',
    isPremium: false,
    order: 1,
    sections: [
      {
        title: 'Généralité',
        content: 'Les Systèmes d\'Information Géographique (SIG) sont des outils permettant de collecter, stocker, analyser et représenter des données spatiales. Les SIG sont utilisés pour la cartographie, l\'aménagement du territoire, l\'analyse environnementale, la gestion des ressources naturelles, et bien plus.\n\nQGIS est un logiciel SIG libre et open source, très populaire pour son interface conviviale, sa compatibilité avec de nombreux formats de données et ses capacités d\'analyse avancée. Il permet de travailler avec des données vectorielles (points, lignes, polygones) et raster (images satellites, MNT, etc.). QGIS dispose également d\'une grande communauté d\'utilisateurs et de développeurs qui contribuent à son amélioration continue.'
      },
      {
        title: 'Pourquoi apprendre le SIG et QGIS ?',
        content: '',
        items: [
          'Comprendre et analyser l\'espace géographique de manière approfondie',
          'Prendre des décisions basées sur des données géolocalisées fiables',
          'Produire des cartes professionnelles et des analyses visuelles pour des projets',
          'Acquérir des compétences recherchées dans de nombreux secteurs (urbanisme, environnement, agriculture)',
          'Maîtriser un outil gratuit et puissant utilisé par des millions de professionnels'
        ]
      },
      {
        title: 'Comment débuter avec QGIS ?',
        content: '',
        items: [
          'Acquérir les bases théoriques du SIG : notions de vecteur/raster, projections cartographiques, systèmes de coordonnées',
          'Installer QGIS et se familiariser avec son interface et ses outils essentiels',
          'Pratiquer sur des jeux de données réels pour comprendre l\'usage des outils',
          'Explorer les plugins et extensions pour étendre les fonctionnalités',
          'Rejoindre la communauté QGIS pour apprendre et partager des expériences'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Découverte de l\'interface QGIS : Barre de menus contient tous les outils (Projet, Édition, Vecteur, Raster, Base de données…)',
      '2️⃣ Barres d\'outils : accès rapide aux fonctions principales comme zoom, ajout de couches, sélection',
      '3️⃣ Panneau Couches : affiche toutes les couches ajoutées à votre projet et permet de les gérer',
      '4️⃣ Carte principale : zone où vos données sont visualisées et où vous interagissez avec elles',
      '5️⃣ Barre de statut : informations sur la projection, coordonnées du curseur, échelle actuelle',
      '6️⃣ Types de données dans QGIS : Vecteur (points, lignes, polygones) et Raster (images, MNT, satellites)',
      '7️⃣ Attributs : tables associées aux couches vectorielles pour stocker des informations descriptives',
      '8️⃣ Système de coordonnées (CRS) : permet de situer vos données sur la Terre (ex : WGS 84, UTM)',
      '9️⃣ Projection : méthode pour représenter la surface courbe de la Terre sur une carte plane'
    ],
    important: [
      'Toujours connaître le CRS de vos données pour éviter les décalages spatiaux',
      'Faire attention aux différences entre raster et vecteur dans les analyses',
      'Sauvegarder régulièrement votre projet QGIS (.qgz) pour éviter toute perte de travail',
      'Commencer par des jeux de données simples pour bien comprendre le fonctionnement',
      'Documenter vos sources de données et vos méthodes de traitement'
    ],
    errors: [
      'Mélanger des couches avec des CRS différents sans reprojection préalable',
      'Ne pas sauvegarder son travail régulièrement, risquant de perdre des heures de travail',
      'Confondre les données raster et vectorielles dans les analyses',
      'Oublier de vérifier la qualité et la source des données utilisées',
      'Travailler avec des données non documentées ou de provenance inconnue'
    ],
    quiz: [
      {
        question: 'Qu\'est-ce qu\'un SIG ?',
        options: ['Un logiciel de dessin', 'Un système de gestion de données spatiales', 'Un traitement de texte', 'Un tableur'],
        answer: 1
      },
      {
        question: 'QGIS est un logiciel...',
        options: ['Payant et propriétaire', 'Libre et open source', 'Uniquement pour Windows', 'Limité aux données vecteur'],
        answer: 1
      }
    ]
  },
  {
    id: 'free-2',
    code: 'installation-config',
    title: 'Installation et configuration de QGIS',
    description: 'Installez et configurez QGIS correctement pour une utilisation optimale.',
    duration: '30 min',
    icon: 'Settings',
    color: 'emerald',
    isPremium: false,
    order: 2,
    sections: [
      {
        title: 'Généralité',
        content: 'Pour utiliser QGIS, il faut installer le logiciel sur votre ordinateur. La configuration initiale permet d\'optimiser l\'affichage, la gestion des plugins et des données. Une installation correcte assure un fonctionnement fluide et une bonne configuration permet de travailler efficacement avec différents types de données géographiques.'
      },
      {
        title: 'Pourquoi une configuration optimale ?',
        content: '',
        items: [
          'Une installation correcte assure un fonctionnement fluide et sans bugs',
          'Une bonne configuration permet de travailler efficacement avec différents types de données',
          'Optimiser les performances de QGIS selon votre matériel',
          'Personnaliser l\'interface selon vos préférences de travail',
          'Préparer l\'environnement pour l\'installation de plugins essentiels'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Aller sur le site officiel : https://qgis.org',
      '2️⃣ Cliquer sur Download Now',
      '3️⃣ Choisir votre système d\'exploitation : Windows, macOS, Linux',
      '4️⃣ Sélectionner la version Long Term Release (LTR) pour plus de stabilité',
      '5️⃣ Télécharger l\'installateur et lancer l\'installation',
      '6️⃣ Configuration initiale : Settings → Options → General (langue)',
      '7️⃣ Data Sources : définir un dossier par défaut pour vos projets',
      '8️⃣ CRS : définir un CRS par défaut (ex : WGS 84)',
      '9️⃣ Installer les plugins essentiels : OpenLayers/QuickMapServices, Processing'
    ],
    important: [
      'Toujours utiliser la version LTR (Long Term Release) pour éviter les bugs',
      'Configurer le CRS par défaut avant d\'ajouter des couches',
      'Organiser ses dossiers de projet pour faciliter la gestion des données',
      'Installer les plugins utiles pour vos analyses dès le départ',
      'Vérifier les mises à jour régulièrement pour bénéficier des corrections'
    ],
    errors: [
      'Installer plusieurs versions de QGIS qui peuvent créer des conflits',
      'Ne pas configurer le dossier de travail par défaut',
      'Oublier d\'installer les plugins nécessaires pour l\'analyse',
      'Travailler avec une version instable (non LTR) sans raison',
      'Ignorer les alertes de sécurité lors du téléchargement'
    ]
  },
  {
    id: 'free-3',
    code: 'navigation-interface',
    title: 'Navigation et interface du logiciel',
    description: 'Maîtrisez l\'interface de QGIS et les outils de navigation.',
    duration: '25 min',
    icon: 'Navigation',
    color: 'emerald',
    isPremium: false,
    order: 3,
    sections: [
      {
        title: 'Généralité',
        content: 'Naviguer correctement dans QGIS est essentiel pour exploiter les données géographiques efficacement. Cela inclut la compréhension des panneaux, menus, barres d\'outils et fenêtres de cartes. Une bonne maîtrise de l\'interface permet de travailler rapidement et sans erreurs.'
      },
      {
        title: 'Pourquoi maîtriser l\'interface ?',
        content: '',
        items: [
          'Une bonne maîtrise de l\'interface permet de travailler rapidement et sans erreurs',
          'Permet d\'accéder facilement aux outils de gestion et d\'analyse des données',
          'Optimise votre flux de travail et votre productivité',
          'Facilite la personnalisation selon vos besoins spécifiques'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Ouvrir QGIS et identifier les éléments principaux',
      '2️⃣ Barre de menus : Projet, Édition, Vecteur, Raster, Base de données',
      '3️⃣ Barre d\'outils : Zoom, Pan, Sélection, Ajouter une couche',
      '4️⃣ Panneau Couches : Liste et gestion des couches du projet',
      '5️⃣ Zone de carte : Affichage des données spatiales',
      '6️⃣ Barre d\'état : CRS actif, coordonnées du curseur, échelle',
      '7️⃣ Déplacer la carte : clic et maintien sur la souris',
      '8️⃣ Zoom avant/arrière : molette de souris ou icônes de zoom',
      '9️⃣ Personnaliser l\'interface : Vue → Panneaux pour activer/désactiver les panneaux'
    ],
    important: [
      'Toujours vérifier quelle couche est active avant de faire une modification',
      'Apprendre les raccourcis clavier pour accélérer le travail',
      'Sauvegarder la disposition de l\'interface si vous la personnalisez souvent'
    ],
    errors: [
      'Modifier une couche sans qu\'elle soit sélectionnée',
      'Fermer des panneaux essentiels sans savoir les réactiver',
      'Ignorer les raccourcis clavier qui accélèrent le travail'
    ]
  },
  {
    id: 'free-4',
    code: 'types-donnees',
    title: 'Types de données : vecteur vs raster',
    description: 'Comprenez les différences entre données vectorielles et raster.',
    duration: '30 min',
    icon: 'Database',
    color: 'emerald',
    isPremium: false,
    order: 4,
    sections: [
      {
        title: 'Généralité',
        content: 'QGIS gère deux types principaux de données :\n\n• Vecteur : points, lignes, polygones, utilisés pour des objets géographiques précis comme les routes, bâtiments, points d\'eau.\n\n• Raster : images composées de pixels, comme les photos satellites ou les Modèles Numériques de Terrain (MNT).'
      },
      {
        title: 'Pourquoi distinguer ces types ?',
        content: '',
        items: [
          'Savoir quel type de données utiliser selon l\'analyse souhaitée',
          'Les outils d\'analyse varient selon que la donnée est raster ou vecteur',
          'Optimiser le stockage et les performances de traitement',
          'Choisir le format approprié pour la visualisation et l\'export'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Ajouter une couche vecteur : Couche → Ajouter une couche → Ajouter une couche vectorielle',
      '2️⃣ Ajouter une couche raster : Couche → Ajouter une couche → Ajouter une couche raster',
      '3️⃣ Vérifier le type de données dans le panneau Couches (icône différente)',
      '4️⃣ Inspecter les attributs pour les vecteurs (table attributaire)',
      '5️⃣ Consulter l\'histogramme pour les rasters (propriétés → histogramme)'
    ],
    important: [
      'Les analyses statistiques diffèrent selon le type de données',
      'Les rasters ne contiennent pas de champs attributaires classiques',
      'La résolution des rasters impacte la précision des analyses'
    ],
    errors: [
      'Confondre raster et vecteur pour une analyse',
      'Tenter d\'éditer un raster comme un vecteur',
      'Ignorer la résolution spatiale des données raster'
    ]
  },
  {
    id: 'free-5',
    code: 'importer-couches',
    title: 'Importer et organiser des couches',
    description: 'Gérez et organisez vos données de manière efficace.',
    duration: '25 min',
    icon: 'Layers',
    color: 'emerald',
    isPremium: false,
    order: 5,
    sections: [
      {
        title: 'Généralité',
        content: 'Gérer ses données de manière organisée est crucial pour la clarté et l\'efficacité d\'un projet SIG. Une bonne organisation facilite la navigation, l\'analyse et permet de retrouver facilement les données nécessaires.'
      },
      {
        title: 'Pourquoi organiser ses couches ?',
        content: '',
        items: [
          'Facilite la navigation et l\'analyse',
          'Permet de retrouver facilement les données nécessaires',
          'Améliore la lisibilité et la compréhension du projet',
          'Simplifie le partage et la collaboration'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Ajouter une couche : Couche → Ajouter une couche → Ajouter une couche vectorielle/raster',
      '2️⃣ Créer un groupe : clic droit sur le panneau Couches → Nouveau groupe',
      '3️⃣ Glisser les couches dans le groupe correspondant',
      '4️⃣ Renommer les couches : clic droit → Renommer',
      '5️⃣ Changer l\'ordre d\'affichage par glisser-déposer',
      '6️⃣ Utiliser les raccourcis clavier pour une gestion rapide'
    ],
    important: [
      'Toujours vérifier le CRS de chaque couche ajoutée',
      'Conserver une structure logique pour éviter les confusions',
      'Nommer les couches de manière descriptive et cohérente'
    ],
    errors: [
      'Ajouter des couches sans organiser, ce qui devient vite ingérable',
      'Travailler sur la mauvaise couche par confusion',
      'Utiliser des noms de couches non descriptifs'
    ]
  },
  {
    id: 'free-6',
    code: 'creation-shapefiles',
    title: 'Création de shapefiles',
    description: 'Créez vos propres fichiers vectoriels (points, lignes, polygones).',
    duration: '35 min',
    icon: 'MapPin',
    color: 'emerald',
    isPremium: false,
    order: 6,
    sections: [
      {
        title: 'Généralité',
        content: 'Un shapefile est un format vectoriel très utilisé pour stocker des objets géographiques. Il permet de créer vos propres données géographiques selon vos besoins spécifiques.'
      },
      {
        title: 'Pourquoi créer des shapefiles ?',
        content: '',
        items: [
          'Permet de créer vos propres données géographiques',
          'Personnaliser les couches selon vos projets',
          'Stocker des informations attributaires spécifiques',
          'Format compatible avec de nombreux logiciels SIG'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Couche → Créer une couche → Nouvelle couche vectorielle',
      '2️⃣ Choisir le type de géométrie : point, ligne ou polygone',
      '3️⃣ Définir le CRS de la couche',
      '4️⃣ Ajouter des champs attributaires (texte, nombre, date)',
      '5️⃣ Enregistrer la couche dans un dossier organisé',
      '6️⃣ Basculer en mode édition pour ajouter des entités',
      '7️⃣ Dessiner les entités sur la carte avec les outils de numérisation'
    ],
    important: [
      'Définir le CRS avant de créer la couche',
      'Ajouter tous les champs nécessaires dès la création',
      'Planifier la structure des attributs avant de commencer'
    ],
    errors: [
      'Oublier le CRS ou le changer après la création',
      'Ne pas planifier les attributs, ce qui complique l\'analyse',
      'Créer une couche sans vérifier l\'emprise spatiale'
    ]
  },
  {
    id: 'free-7',
    code: 'saisie-attributs',
    title: 'Saisie et modification des attributs',
    description: 'Gérez les données attributaires de vos couches vectorielles.',
    duration: '25 min',
    icon: 'Database',
    color: 'emerald',
    isPremium: false,
    order: 7,
    sections: [
      {
        title: 'Généralité',
        content: 'Les attributs stockent les informations descriptives d\'une couche vectorielle. Ils permettent d\'analyser et de filtrer les données selon leurs caractéristiques.'
      },
      {
        title: 'Pourquoi gérer les attributs ?',
        content: '',
        items: [
          'Permet d\'analyser et de filtrer les données selon leurs caractéristiques',
          'Enrichir les données géographiques avec des informations descriptives',
          'Préparer les données pour des analyses thématiques',
          'Documenter les entités géographiques'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Ouvrir la table attributaire : clic droit sur la couche → Ouvrir la table attributaire',
      '2️⃣ Passer en mode édition : icône Pencil / Mode édition',
      '3️⃣ Modifier ou ajouter des valeurs dans les champs existants',
      '4️⃣ Ajouter un champ : Table → Ajouter un champ',
      '5️⃣ Supprimer un champ : sélectionner le champ → Table → Supprimer un champ',
      '6️⃣ Enregistrer les modifications et quitter le mode édition'
    ],
    important: [
      'Toujours sauvegarder après édition',
      'Vérifier le type de champ avant d\'ajouter des données',
      'Utiliser des valeurs cohérentes et standardisées'
    ],
    errors: [
      'Modifier la table sans activer le mode édition',
      'Supprimer un champ par erreur sans sauvegarde',
      'Utiliser des formats de données incohérents dans un même champ'
    ]
  },
  {
    id: 'free-8',
    code: 'symbologie',
    title: 'Symbologie simple et mise en valeur',
    description: 'Créez des cartes visuelles attrayantes et compréhensibles.',
    duration: '40 min',
    icon: 'Eye',
    color: 'emerald',
    isPremium: false,
    order: 8,
    sections: [
      {
        title: 'Généralité',
        content: 'La symbologie permet de visualiser les données de manière compréhensible et attractive. Elle facilite la lecture et l\'interprétation des cartes et permet de distinguer facilement les classes et catégories.'
      },
      {
        title: 'Pourquoi soigner la symbologie ?',
        content: '',
        items: [
          'Facilite la lecture et l\'interprétation des cartes',
          'Permet de distinguer facilement les classes et catégories',
          'Rend les cartes plus professionnelles et communicatives',
          'Transmet efficacement le message voulu'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Clic droit sur la couche → Propriétés → Symbologie',
      '2️⃣ Choisir un style : simple, gradué, catégorisé',
      '3️⃣ Définir les couleurs et les tailles des symboles',
      '4️⃣ Utiliser des symboles prédéfinis ou personnalisés',
      '5️⃣ Appliquer des rotations et décalages si nécessaire',
      '6️⃣ Prévisualiser et appliquer sur la carte'
    ],
    important: [
      'Harmoniser les couleurs avec le thème de la carte',
      'Utiliser des couleurs intuitives pour chaque catégorie',
      'Privilégier la lisibilité sur l\'esthétique'
    ],
    errors: [
      'Utiliser trop de couleurs différentes, rendant la carte confuse',
      'Oublier d\'appliquer les modifications avant de fermer la fenêtre',
      'Choisir des couleurs non adaptées à l\'impression'
    ]
  },
  {
    id: 'free-9',
    code: 'projections-coord',
    title: 'Projections et système de coordonnées',
    description: 'Maîtrisez les CRS et projections cartographiques.',
    duration: '35 min',
    icon: 'Globe',
    color: 'emerald',
    isPremium: false,
    order: 9,
    sections: [
      {
        title: 'Généralité',
        content: 'Le système de coordonnées (CRS) définit comment les données spatiales sont positionnées sur la Terre. Une projection cartographique transforme la surface courbe de la Terre en une carte plane. La maîtrise des CRS est cruciale pour un projet professionnel.'
      },
      {
        title: 'Pourquoi maîtriser les CRS ?',
        content: '',
        items: [
          'Pour aligner correctement toutes les couches entre elles',
          'Pour effectuer des mesures et analyses précises',
          'Garantit l\'alignement spatial des couches',
          'Évite les erreurs dans les calculs de distances ou de surfaces'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Vérifier le CRS du projet : Projet → Propriétés du projet → CRS',
      '2️⃣ Définir un CRS par défaut pour le projet (ex : WGS 84 / EPSG:4326)',
      '3️⃣ Vérifier le CRS d\'une couche : clic droit sur la couche → Propriétés → Informations',
      '4️⃣ Reprojeter une couche : Clic droit → Exporter → Sauvegarder les entités sous… → Choisir CRS',
      '5️⃣ Utiliser EPSG approprié selon la région : ex. UTM Zone 31N pour le Bénin'
    ],
    important: [
      'Toujours harmoniser le CRS des couches pour éviter les décalages',
      'Conserver une copie originale avant toute reprojection',
      'Documenter le CRS utilisé dans les métadonnées'
    ],
    errors: [
      'Mélanger des CRS différents sans reprojection',
      'Faire des mesures sur des couches avec CRS différents',
      'Ignorer les unités (mètres vs degrés) pour les mesures'
    ]
  },
  {
    id: 'free-10',
    code: 'mesurer-distances',
    title: 'Mesurer distances et surfaces',
    description: 'Calculez des distances et surfaces avec précision.',
    duration: '20 min',
    icon: 'Target',
    color: 'emerald',
    isPremium: false,
    order: 10,
    sections: [
      {
        title: 'Généralité',
        content: 'QGIS permet de calculer des distances et surfaces directement sur vos couches vectorielles ou sur la carte. Ces mesures sont essentielles pour obtenir des informations quantitatives précises.'
      },
      {
        title: 'Pourquoi mesurer ?',
        content: '',
        items: [
          'Pour obtenir des informations quantitatives précises sur les entités géographiques',
          'Calculer des superficies pour des études d\'impact',
          'Mesurer des distances pour des projets d\'aménagement',
          'Quantifier des phénomènes spatiaux'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Activer le CRS projet approprié (métrique pour des mesures exactes)',
      '2️⃣ Outils de mesure : Vue → Outils de mesure → Mesurer la distance / Mesurer la surface',
      '3️⃣ Cliquer sur la carte pour tracer la distance ou le polygone',
      '4️⃣ Lire les valeurs dans la fenêtre de mesure',
      '5️⃣ Vérifier les unités dans les options de mesure'
    ],
    important: [
      'Les mesures dépendent du CRS : utiliser un CRS métrique pour les distances réelles',
      'Vérifier les unités dans les options de mesure',
      'Pour les surfaces, s\'assurer que le CRS est projeté (mètres)'
    ],
    errors: [
      'Mesurer dans un CRS géographique (lat/lon), donnant des valeurs incorrectes',
      'Oublier de fermer l\'outil de mesure après usage',
      'Ne pas vérifier les unités avant d\'interpréter les résultats'
    ]
  },
  {
    id: 'free-11',
    code: 'carte-base',
    title: 'Ajouter une carte de base',
    description: 'Intégrez OpenStreetMap et autres fonds de carte.',
    duration: '20 min',
    icon: 'Map',
    color: 'emerald',
    isPremium: false,
    order: 11,
    sections: [
      {
        title: 'Généralité',
        content: 'Une carte de base sert de référence visuelle pour situer vos données vectorielles et raster. Elle facilite l\'interprétation spatiale et permet de comparer vos données avec une référence fiable.'
      },
      {
        title: 'Pourquoi utiliser une carte de base ?',
        content: '',
        items: [
          'Facilite l\'interprétation spatiale des données',
          'Permet de comparer vos données avec une référence fiable',
          'Améliore la lisibilité et le contexte géographique',
          'Offre un fond de carte actualisé et détaillé'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Installer QuickMapServices : Extensions → Installer / Gérer les extensions → QuickMapServices',
      '2️⃣ Ajouter une couche OpenStreetMap : Web → QuickMapServices → OSM → OSM Standard',
      '3️⃣ Ajuster la transparence ou l\'ordre des couches si nécessaire',
      '4️⃣ Alternative : XYZ Tiles → Nouvelle connexion → URL du service'
    ],
    important: [
      'Toujours placer la carte de base en dessous des couches vectorielles',
      'Vérifier la licence et l\'usage autorisé des fonds de carte',
      'S\'assurer que le CRS de la carte de base correspond au projet'
    ],
    errors: [
      'Placer la carte de base au-dessus des données, masquant vos informations',
      'Oublier de vérifier la résolution et l\'échelle',
      'Utiliser un fond de carte sans connexion internet (sauf cache)'
    ]
  },
  {
    id: 'free-12',
    code: 'navigation-zoom',
    title: 'Navigation et outils de zoom',
    description: 'Maîtrisez le zoom et les outils de déplacement.',
    duration: '15 min',
    icon: 'Navigation',
    color: 'emerald',
    isPremium: false,
    order: 12,
    sections: [
      {
        title: 'Généralité',
        content: 'Maîtriser le zoom et le déplacement permet une visualisation précise et fluide des données. Ces outils sont essentiels pour explorer les détails ou avoir une vue globale de votre zone d\'étude.'
      },
      {
        title: 'Pourquoi maîtriser la navigation ?',
        content: '',
        items: [
          'Pour explorer les détails ou avoir une vue globale',
          'Pour sélectionner correctement les entités lors de l\'édition',
          'Accélérer le travail avec les raccourcis clavier',
          'Naviguer efficacement entre différentes échelles'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Barre d\'outils : Zoom avant / Zoom arrière / Zoom sur la couche / Zoom sur la sélection',
      '2️⃣ Pan : maintenir le clic gauche enfoncé et déplacer la souris',
      '3️⃣ Utiliser le bouton Vue étendue / Zoom sur l\'emprise totale',
      '4️⃣ Raccourcis : molette pour zoom, clic droit maintenu pour pan',
      '5️⃣ Zoom sur l\'emprise de la couche : clic droit → Zoom sur la couche'
    ],
    important: [
      'Toujours savoir où vous êtes sur la carte pour éviter de perdre le contexte',
      'Utiliser les signets pour sauvegarder des vues importantes',
      'Maîtriser les raccourcis pour gagner du temps'
    ],
    errors: [
      'Confondre zoom sur la carte et zoom sur la sélection',
      'Se déplacer hors de la zone d\'intérêt sans sauvegarder la vue',
      'Ne pas utiliser les signets pour les vues importantes'
    ]
  },
  {
    id: 'free-13',
    code: 'exporter-carte',
    title: 'Exporter une carte simple',
    description: 'Créez des exports professionnels de vos cartes.',
    duration: '30 min',
    icon: 'Image',
    color: 'emerald',
    isPremium: false,
    order: 13,
    sections: [
      {
        title: 'Généralité',
        content: 'QGIS permet d\'exporter vos cartes pour les partager en image ou PDF. Le Compositeur d\'impression permet de mettre en page et d\'exporter des cartes professionnelles avec tous les éléments nécessaires.'
      },
      {
        title: 'Pourquoi exporter correctement ?',
        content: '',
        items: [
          'Pour communiquer vos résultats efficacement',
          'Intégrer vos cartes dans un rapport ou une présentation',
          'Produire des documents prêts pour l\'impression',
          'Partager vos travaux avec des non-spécialistes'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Projet → Nouveau Compositeur d\'impression → Nommer le projet',
      '2️⃣ Ajouter une carte : Ajouter un objet → Carte',
      '3️⃣ Ajuster l\'échelle, la légende, la flèche nord et l\'échelle graphique',
      '4️⃣ Ajouter un titre et des annotations',
      '5️⃣ Exporter : Composer → Exporter en PDF / Image / SVG'
    ],
    important: [
      'Vérifier l\'échelle et la résolution avant export',
      'Ajouter les éléments essentiels : titre, légende, échelle, flèche nord',
      'Prévisualiser avant d\'exporter en haute résolution'
    ],
    errors: [
      'Exporter directement la carte principale sans mise en page',
      'Oublier les informations clés pour interpréter la carte',
      'Ne pas vérifier la résolution pour l\'impression'
    ]
  },
  {
    id: 'free-14',
    code: 'mini-projet',
    title: 'Mini-projet : carte d\'une zone',
    description: 'Appliquez toutes les notions dans un projet pratique.',
    duration: '60 min',
    icon: 'MapPin',
    color: 'emerald',
    isPremium: false,
    order: 14,
    sections: [
      {
        title: 'Généralité',
        content: 'Appliquer toutes les notions précédentes pour produire une carte complète d\'une zone urbaine ou rurale. Ce mini-projet permet de consolider les acquis pratiques et de se préparer à des projets plus complexes.'
      },
      {
        title: 'Objectifs du projet',
        content: '',
        items: [
          'Consolidation des acquis pratiques',
          'Production d\'une carte complète et professionnelle',
          'Application des bonnes pratiques vues dans les modules précédents',
          'Préparation à des projets plus complexes'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Sélectionner la zone d\'étude et récupérer les données (OpenStreetMap, shapefiles)',
      '2️⃣ Ajouter les couches dans QGIS et vérifier les CRS',
      '3️⃣ Organiser les couches et créer des groupes thématiques',
      '4️⃣ Symboliser les entités selon les thèmes (routes, bâtiments, points d\'intérêt)',
      '5️⃣ Ajouter une carte de base et outils de navigation',
      '6️⃣ Créer une mise en page avec légende, échelle et titre',
      '7️⃣ Exporter la carte finale en PDF ou image'
    ],
    important: [
      'Documenter chaque étape pour référence future',
      'Vérifier les attributs et la cohérence des données',
      'Appliquer toutes les bonnes pratiques apprises'
    ],
    errors: [
      'Ne pas vérifier le CRS des couches avant l\'analyse',
      'Oublier d\'ajouter la légende et les informations importantes',
      'Travailler sans sauvegarder régulièrement'
    ]
  },
  {
    id: 'free-15',
    code: 'resume-pratiques',
    title: 'Résumé et bonnes pratiques',
    description: 'Synthèse des notions et recommandations professionnelles.',
    duration: '20 min',
    icon: 'CheckCircle',
    color: 'emerald',
    isPremium: false,
    order: 15,
    sections: [
      {
        title: 'Généralité',
        content: 'Une synthèse des notions vues et des recommandations pour un travail efficace dans QGIS. Ce module récapitule les bonnes pratiques à adopter pour tout projet SIG.'
      },
      {
        title: 'Bonnes pratiques essentielles',
        content: '',
        items: [
          'Toujours organiser ses couches et dossiers de manière logique',
          'Vérifier les CRS et projections avant toute analyse',
          'Sauvegarder régulièrement le projet et les données',
          'Documenter les sources et modifications',
          'Utiliser les couleurs et symboles de manière cohérente',
          'Tester les outils sur de petites zones avant les analyses complètes',
          'Nommer les fichiers de manière descriptive et cohérente',
          'Garder une copie des données originales intactes'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Créer une structure de dossiers standardisée pour vos projets',
      '2️⃣ Développer une convention de nommage pour vos fichiers',
      '3️⃣ Mettre en place des sauvegardes automatiques',
      '4️⃣ Documenter chaque projet avec un fichier README',
      '5️⃣ Archiver les versions intermédiaires du projet'
    ],
    important: [
      'La documentation est aussi importante que l\'analyse',
      'Un projet bien organisé est un projet réutilisable',
      'Prendre le temps de structurer en amont fait gagner du temps ensuite'
    ],
    errors: [
      'Travailler sans plan ni organisation',
      'Modifier des données originales sans copie',
      'Ignorer les licences ou sources des données',
      'Oublier de vérifier la cohérence spatiale et attributaire'
    ]
  }
]

// ============= MODULES PAYANTS (20) =============

export const paidModules: Module[] = [
  {
    id: 'paid-1',
    code: 'org-projet-pro',
    title: 'Organisation d\'un projet SIG professionnel',
    description: 'Structurez vos projets de manière professionnelle et efficace.',
    duration: '45 min',
    icon: 'Settings',
    color: 'blue',
    isPremium: true,
    order: 1,
    sections: [
      {
        title: 'Généralité',
        content: 'Un projet SIG professionnel nécessite une structure claire, intégrant les données, les traitements, les résultats et la documentation. Cette organisation permet de travailler de manière efficace et reproductible.'
      },
      {
        title: 'Pourquoi une organisation professionnelle ?',
        content: '',
        items: [
          'Permet de travailler de manière efficace et reproductible',
          'Facilite le partage et la maintenance des données',
          'Assure la traçabilité des traitements effectués',
          'Simplifie la collaboration en équipe'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Créer un dossier principal pour le projet : ex. Projet_SIG_Cotonou',
      '2️⃣ Créer les sous-dossiers : 01_Donnees_Brutes, 02_Donnees_Traitees, 03_Cartes, 04_Scripts, 05_Rapports',
      '3️⃣ Dans QGIS : créer un projet : Projet → Enregistrer sous → Dossier projet',
      '4️⃣ Activer l\'option chemins relatifs : Projet → Propriétés → Général → Chemins relatifs',
      '5️⃣ Créer un fichier README pour documenter le projet'
    ],
    important: [
      'Toujours documenter chaque étape du projet',
      'Maintenir des noms cohérents et descriptifs',
      'Utiliser un système de versionnement pour les fichiers critiques'
    ],
    errors: [
      'Stocker toutes les données dans un seul dossier',
      'Ne pas utiliser de chemins relatifs, rendant le projet non portable',
      'Oublier de documenter les sources et traitements'
    ]
  },
  {
    id: 'paid-2',
    code: 'coord-avancees',
    title: 'Systèmes de coordonnées avancés',
    description: 'Maîtrisez les CRS complexes et les reprojections.',
    duration: '50 min',
    icon: 'Globe',
    color: 'blue',
    isPremium: true,
    order: 2,
    sections: [
      {
        title: 'Généralité',
        content: 'La maîtrise des CRS et projections est cruciale pour un projet professionnel, surtout quand les données proviennent de sources diverses. Comprendre les différences entre CRS géographiques et projetés est essentiel.'
      },
      {
        title: 'Concepts avancés',
        content: '',
        items: [
          'Différence entre datum géographique et projection',
          'Transformations de datum et leurs implications',
          'Choix du CRS optimal selon la région et l\'application',
          'Gestion des déformations selon la projection choisie'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Analyser les CRS des données sources',
      '2️⃣ Choisir le CRS cible optimal pour votre zone d\'étude',
      '3️⃣ Appliquer les transformations de datum appropriées',
      '4️⃣ Vérifier l\'alignement après reprojection',
      '5️⃣ Documenter les transformations effectuées'
    ],
    important: [
      'Toujours conserver une copie originale avant reprojection',
      'Harmoniser CRS des couches avant toute analyse spatiale',
      'Vérifier les paramètres de transformation de datum'
    ],
    errors: [
      'Mélanger des CRS sans reprojection',
      'Ignorer les unités (mètres vs degrés)',
      'Utiliser une transformation de datum inappropriée'
    ]
  },
  {
    id: 'paid-3',
    code: 'qualite-donnees',
    title: 'Qualité et structuration des données',
    description: 'Assurez la qualité de vos données géographiques.',
    duration: '40 min',
    icon: 'CheckCircle',
    color: 'blue',
    isPremium: true,
    order: 3,
    sections: [
      {
        title: 'Généralité',
        content: 'Des données bien structurées et de qualité sont la base d\'un projet SIG fiable. Cela inclut la vérification des doublons, attributs manquants, et cohérence topologique.'
      },
      {
        title: 'Contrôles qualité essentiels',
        content: '',
        items: [
          'Vérification des attributs : présence de valeurs manquantes',
          'Suppression des doublons géométriques et attributaires',
          'Structuration des données en couches logiques',
          'Création de métadonnées pour chaque couche'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Vérifier les champs attributaires : Ouvrir la table → Rechercher les valeurs nulles',
      '2️⃣ Nettoyer les données : Édition → Supprimer les entités dupliquées',
      '3️⃣ Organiser les couches en groupes thématiques',
      '4️⃣ Créer des métadonnées : Clic droit → Propriétés → Métadonnées'
    ],
    important: [
      'Toujours documenter la source et la qualité des données',
      'Vérifier la cohérence spatiale et attributaire',
      'Maintenir un registre des contrôles effectués'
    ],
    errors: [
      'Travailler avec des données incomplètes ou corrompues',
      'Mélanger des couches non standardisées',
      'Ignorer les erreurs détectées lors du contrôle qualité'
    ]
  },
  {
    id: 'paid-4',
    code: 'erreurs-topologiques',
    title: 'Correction des erreurs topologiques',
    description: 'Détectez et corrigez les erreurs topologiques.',
    duration: '45 min',
    icon: 'Shield',
    color: 'blue',
    isPremium: true,
    order: 4,
    sections: [
      {
        title: 'Généralité',
        content: 'Les erreurs topologiques surviennent lorsqu\'il existe des chevauchements, trous, ou intersections non prévues dans les données vectorielles. Une topologie correcte est indispensable pour les analyses spatiales précises.'
      },
      {
        title: 'Types d\'erreurs topologiques',
        content: '',
        items: [
          'Chevauchements de polygones',
          'Lignes brisées ou discontinues',
          'Points isolés ou orphelins',
          'Trous non désirés dans les polygones',
          'Géométries invalides (auto-intersection)'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Activer le vérificateur topologique : Vecteur → Outils de topologie → Vérifier la topologie',
      '2️⃣ Choisir la règle : ex. "Polygones ne doivent pas se chevaucher"',
      '3️⃣ Lancer l\'analyse et examiner les erreurs détectées',
      '4️⃣ Corriger les erreurs via Édition → Déplacer / Couper / Fusionner',
      '5️⃣ Relancer la vérification pour confirmer les corrections'
    ],
    important: [
      'Vérifier la topologie avant toute analyse ou export',
      'Sauvegarder fréquemment pendant les corrections',
      'Documenter les corrections effectuées'
    ],
    errors: [
      'Ignorer les erreurs topologiques, faussant les calculs',
      'Modifier directement les données sans sauvegarde',
      'Ne pas revérifier après les corrections'
    ]
  },
  {
    id: 'paid-5',
    code: 'base-donnees-spatiale',
    title: 'Base de données spatiale',
    description: 'Maîtrisez PostGIS et Spatialite pour gérer vos données.',
    duration: '60 min',
    icon: 'Database',
    color: 'blue',
    isPremium: true,
    order: 5,
    sections: [
      {
        title: 'Généralité',
        content: 'Les bases de données spatiales (ex. PostGIS, Spatialite) permettent de gérer des volumes de données importants et complexes. Elles centralisent et sécurisent les données, permettant des requêtes complexes et des analyses multi-couches.'
      },
      {
        title: 'Avantages des bases spatiales',
        content: '',
        items: [
          'Centralisation et sécurisation des données',
          'Requêtes spatiales complexes avec SQL',
          'Analyses multi-couches performantes',
          'Gestion des accès multi-utilisateurs',
          'Intégrité des données garantie'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Installer Spatialite ou configurer PostGIS',
      '2️⃣ Dans QGIS : Base de données → DB Manager → Connexion',
      '3️⃣ Créer une nouvelle base : DB Manager → Nouvelle base de données',
      '4️⃣ Importer les shapefiles : DB Manager → Importer couche',
      '5️⃣ Exécuter des requêtes SQL pour filtrer ou joindre des données'
    ],
    important: [
      'Utiliser des noms cohérents pour les tables et champs',
      'Sauvegarder régulièrement la base de données',
      'Configurer les index spatiaux pour les performances'
    ],
    errors: [
      'Travailler directement sur fichiers shapefiles volumineux',
      'Ignorer les relations entre tables',
      'Ne pas configurer les index spatiaux'
    ]
  },
  {
    id: 'paid-6',
    code: 'jointures',
    title: 'Jointures attributaires et spatiales',
    description: 'Reliez vos données pour des analyses enrichies.',
    duration: '40 min',
    icon: 'Layers',
    color: 'blue',
    isPremium: true,
    order: 6,
    sections: [
      {
        title: 'Généralité',
        content: 'Les jointures permettent de relier des tables ou couches pour enrichir les données. Elles sont essentielles pour intégrer des informations externes et préparer des analyses multicritères.'
      },
      {
        title: 'Types de jointures',
        content: '',
        items: [
          'Jointure attributaire : relier deux tables via un champ commun',
          'Jointure spatiale : relier deux couches selon leur position géographique',
          'Jointure un-à-un et un-à-plusieurs',
          'Jointures avec agrégation statistique'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Jointure attributaire : Clic droit → Propriétés → Jointures → Ajouter',
      '2️⃣ Sélectionner la table externe et le champ commun',
      '3️⃣ Jointure spatiale : Vecteur → Outils d\'analyses → Jointure spatiale',
      '4️⃣ Choisir la couche cible et source, définir l\'opération',
      '5️⃣ Vérifier les résultats dans la table attributaire'
    ],
    important: [
      'Vérifier la correspondance des champs avant jointure',
      'Tester sur un sous-ensemble avant d\'appliquer sur toutes les données',
      'Comprendre le type de relation (1:1, 1:N, N:M)'
    ],
    errors: [
      'Confondre jointure attributaire et spatiale',
      'Appliquer une jointure sur un champ non unique',
      'Ne pas vérifier les résultats de la jointure'
    ]
  },
  {
    id: 'paid-7',
    code: 'import-export',
    title: 'Import/Export avancé',
    description: 'Maîtrisez tous les formats de données géographiques.',
    duration: '35 min',
    icon: 'Zap',
    color: 'blue',
    isPremium: true,
    order: 7,
    sections: [
      {
        title: 'Généralité',
        content: 'QGIS supporte de nombreux formats : shapefile, GeoJSON, KML, CSV, raster GeoTIFF, etc. La maîtrise de ces formats est essentielle pour échanger des données avec différents logiciels et plateformes.'
      },
      {
        title: 'Formats courants',
        content: '',
        items: [
          'Shapefile (.shp) : format standard, limité à 2GB',
          'GeoJSON : format web, idéal pour les applications',
          'KML/KMZ : compatible Google Earth',
          'GeoPackage : format moderne, sans limitations',
          'GeoTIFF : standard pour les rasters géoréférencés'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Exporter : Clic droit → Exporter → Sauvegarder les entités sous…',
      '2️⃣ Choisir le format et le CRS cible',
      '3️⃣ Importer : Couche → Ajouter une couche → Sélectionner format',
      '4️⃣ Vérifier la compatibilité et les attributs après import'
    ],
    important: [
      'Conserver les CRS et métadonnées lors de l\'export',
      'Adapter le format à la taille et type de données',
      'Préférer GeoPackage au shapefile pour les gros projets'
    ],
    errors: [
      'Oublier de changer le CRS lors de l\'export',
      'Perdre des attributs en choisissant un format incompatible',
      'Ignorer les limitations de certains formats (ex: noms courts)'
    ]
  },
  {
    id: 'paid-8',
    code: 'wms-wfs',
    title: 'Services WMS/WFS',
    description: 'Connectez-vous aux données en ligne.',
    duration: '30 min',
    icon: 'Globe',
    color: 'blue',
    isPremium: true,
    order: 8,
    sections: [
      {
        title: 'Généralité',
        content: 'Les services WMS (images) et WFS (vecteurs) permettent d\'accéder à des données géographiques en ligne. Ils offrent un accès à des données actualisées sans les stocker localement.'
      },
      {
        title: 'Différences WMS/WFS',
        content: '',
        items: [
          'WMS : fournit des images (raster), lecture seule',
          'WFS : fournit des entités vectorielles, possibilité d\'édition',
          'WMTS : tuiles pré-générées pour de meilleures performances',
          'WCS : couverture raster avec accès aux valeurs'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Couche → Ajouter une couche → WMS / WFS → Nouveau',
      '2️⃣ Entrer l\'URL du service et un nom de connexion',
      '3️⃣ Se connecter et choisir les couches à afficher',
      '4️⃣ Pour WFS, option de télécharger les entités localement'
    ],
    important: [
      'Vérifier la licence et l\'usage des données',
      'Vérifier le CRS des services pour compatibilité',
      'Avoir une connexion internet stable'
    ],
    errors: [
      'Travailler sans connexion Internet',
      'Ignorer les limites de service (requêtes, volume)',
      'Ne pas vérifier la licence d\'utilisation'
    ]
  },
  {
    id: 'paid-9',
    code: 'images-satellites',
    title: 'Introduction aux images satellites',
    description: 'Découvrez la télédétection et les images satellitaires.',
    duration: '50 min',
    icon: 'Image',
    color: 'purple',
    isPremium: true,
    order: 9,
    sections: [
      {
        title: 'Généralité',
        content: 'Les images satellites sont des données raster capturées par des satellites pour observer la Terre. Elles peuvent être multispectrales, panchromatiques ou radar, offrant des possibilités d\'analyse variées.'
      },
      {
        title: 'Types d\'images satellites',
        content: '',
        items: [
          'Landsat : série historique, résolution 30m, gratuit',
          'Sentinel : programme européen, haute résolution temporelle',
          'SPOT : haute résolution spatiale',
          'Radar : pénétration des nuages, jour et nuit',
          'Très haute résolution : WorldView, Planet'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Télécharger une image depuis un fournisseur (Copernicus Hub, USGS)',
      '2️⃣ Importer l\'image : Couche → Ajouter une couche raster',
      '3️⃣ Explorer les bandes : Propriétés → Bande → Histogramme',
      '4️⃣ Créer une composition couleur (ex. R:4, G:3, B:2 pour Landsat)'
    ],
    important: [
      'Connaître la résolution spatiale et temporelle de l\'image',
      'Vérifier le CRS et la couverture nuageuse',
      'Comprendre les bandes spectrales disponibles'
    ],
    errors: [
      'Mélanger des images de résolutions différentes sans reprojection',
      'Oublier de vérifier la date et la qualité (nuages)',
      'Ne pas documenter la source de l\'image'
    ]
  },
  {
    id: 'paid-10',
    code: 'pretraitement',
    title: 'Prétraitement d\'images',
    description: 'Préparez vos images satellites pour l\'analyse.',
    duration: '45 min',
    icon: 'Settings',
    color: 'purple',
    isPremium: true,
    order: 10,
    sections: [
      {
        title: 'Généralité',
        content: 'Le prétraitement comprend corrections radiométriques, atmosphériques et géométriques, ainsi que le découpage pour la zone d\'intérêt. Ces étapes garantissent des résultats fiables pour l\'analyse et la classification.'
      },
      {
        title: 'Étapes de prétraitement',
        content: '',
        items: [
          'Correction radiométrique : étalonnage des valeurs de pixels',
          'Correction atmosphérique : suppression des effets atmosphériques',
          'Correction géométrique : alignement spatial précis',
          'Découpage : restriction à la zone d\'étude',
          'Mosaïquage : assemblage de plusieurs images'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Découper une image : Raster → Extraction → Découper par masque',
      '2️⃣ Sélectionner le shapefile de la zone d\'intérêt',
      '3️⃣ Vérifier le résultat et sauvegarder le raster découpé',
      '4️⃣ Appliquer les corrections si disponible via plugins (Semi-Automatic Classification)'
    ],
    important: [
      'Travailler sur des copies pour préserver l\'original',
      'Toujours vérifier l\'alignement spatial avec les couches vecteur',
      'Documenter les traitements appliqués'
    ],
    errors: [
      'Découper sans vérification de CRS',
      'Travailler sur le raster original',
      'Ignorer les métadonnées de l\'image'
    ]
  },
  {
    id: 'paid-11',
    code: 'indices-spectraux',
    title: 'Indices spectraux (NDVI, NDBI...)',
    description: 'Calculez des indices pour analyser la végétation et l\'urbanisation.',
    duration: '40 min',
    icon: 'BarChart3',
    color: 'purple',
    isPremium: true,
    order: 11,
    sections: [
      {
        title: 'Généralité',
        content: 'Les indices spectraux permettent d\'analyser des caractéristiques spécifiques : NDVI pour la végétation, NDBI pour les zones bâties, MNDWI pour l\'eau. Ils extraient des informations thématiques de l\'image.'
      },
      {
        title: 'Indices courants',
        content: '',
        items: [
          'NDVI : Normalized Difference Vegetation Index (végétation)',
          'NDBI : Normalized Difference Built-up Index (zones bâties)',
          'MNDWI : Modified Normalized Difference Water Index (eau)',
          'EVI : Enhanced Vegetation Index (végétation amélioré)',
          'SAVI : Soil Adjusted Vegetation Index (végétation ajusté sol)'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Raster → Calculatrice raster',
      '2️⃣ NDVI : (NIR - Rouge) / (NIR + Rouge)',
      '3️⃣ NDBI : (SWIR - NIR) / (SWIR + NIR)',
      '4️⃣ MNDWI : (Vert - SWIR) / (Vert + SWIR)',
      '5️⃣ Sauvegarder le raster calculé avec un nom descriptif'
    ],
    important: [
      'Vérifier les bandes utilisées pour chaque satellite',
      'Nommer les fichiers de façon descriptive',
      'Interpréter correctement les valeurs (-1 à 1)'
    ],
    errors: [
      'Confondre les bandes (ex: rouge et NIR)',
      'Ne pas appliquer le même CRS que le projet',
      'Ignorer les valeurs aberrantes (nuages, ombres)'
    ]
  },
  {
    id: 'paid-12',
    code: 'classification',
    title: 'Classification d\'images',
    description: 'Classifiez les images satellites automatiquement.',
    duration: '60 min',
    icon: 'Layers',
    color: 'purple',
    isPremium: true,
    order: 12,
    sections: [
      {
        title: 'Généralité',
        content: 'La classification regroupe les pixels en classes thématiques : forêt, eau, urbanisé, agriculture. Elle peut être non supervisée (automatique) ou supervisée (avec échantillons d\'apprentissage).'
      },
      {
        title: 'Méthodes de classification',
        content: '',
        items: [
          'Non supervisée : K-Means, IsoCluster (automatique)',
          'Supervisée : Maximum Likelihood, Random Forest, SVM',
          'Classification orientée objet : segmentation préalable',
          'Deep Learning : réseaux de neurones convolutionnels'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Non supervisée : Raster → Classification → K-Means / Iso Cluster',
      '2️⃣ Définir le nombre de classes',
      '3️⃣ Supervisée : créer des échantillons (polygones) pour chaque classe',
      '4️⃣ Lancer la classification avec l\'algorithme choisi',
      '5️⃣ Vérifier la carte et réajuster les classes si nécessaire'
    ],
    important: [
      'Utiliser des échantillons représentatifs pour supervisée',
      'Comparer plusieurs méthodes pour choisir la meilleure',
      'Nettoyer les nuages et ombres avant classification'
    ],
    errors: [
      'Ne pas vérifier la qualité des pixels (nuages, ombres)',
      'Trop de classes pour une analyse simple',
      'Utiliser des échantillons non représentatifs'
    ]
  },
  {
    id: 'paid-13',
    code: 'evaluation-precision',
    title: 'Évaluation de la précision',
    description: 'Validez vos classifications avec des métriques.',
    duration: '30 min',
    icon: 'Target',
    color: 'purple',
    isPremium: true,
    order: 13,
    sections: [
      {
        title: 'Généralité',
        content: 'Mesurer la fiabilité de la classification est crucial avant toute interprétation. L\'évaluation compare la carte produite avec des données de référence indépendantes.'
      },
      {
        title: 'Métriques d\'évaluation',
        content: '',
        items: [
          'Matrice de confusion : comparaison classe par classe',
          'Exactitude globale : pourcentage de pixels corrects',
          'Indice Kappa : accord ajusté du hasard',
          'Précision et rappel par classe',
          'Score F1 : moyenne harmonique précision/rappel'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Créer un échantillon de points de validation indépendants',
      '2️⃣ Comparer la classe attribuée avec la classe réelle (terrain ou image)',
      '3️⃣ Calculer la matrice de confusion : Raster → Analyse → Matrice de confusion',
      '4️⃣ Analyser l\'exactitude globale et l\'indice Kappa',
      '5️⃣ Identifier les classes problématiques pour amélioration'
    ],
    important: [
      'Toujours utiliser des données de validation indépendantes',
      'Un minimum de 50 points par classe est recommandé',
      'Documenter la méthode d\'évaluation'
    ],
    errors: [
      'Valider avec les mêmes données que l\'apprentissage',
      'Ne pas enregistrer les résultats pour documentation',
      'Ignorer les classes avec faible précision'
    ]
  },
  {
    id: 'paid-14',
    code: 'analyse-spatiale',
    title: 'Analyse spatiale avancée',
    description: 'Maîtrisez les outils d\'analyse spatiale.',
    duration: '50 min',
    icon: 'MapPin',
    color: 'orange',
    isPremium: true,
    order: 14,
    sections: [
      {
        title: 'Généralité',
        content: 'QGIS permet d\'effectuer des analyses spatiales avancées pour comprendre les relations entre objets géographiques. Ces outils sont essentiels pour identifier les zones de protection, de proximité ou d\'impact.'
      },
      {
        title: 'Outils d\'analyse',
        content: '',
        items: [
          'Buffer (Tampon) : zone autour d\'une entité',
          'Intersect : parties communes de deux couches',
          'Union : combinaison de toutes les entités',
          'Difference : entités d\'une couche absentes d\'une autre',
          'Clip : découpage d\'une couche par une autre'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Vecteur → Outils de géotraitement → Tampon / Intersect / Union',
      '2️⃣ Sélectionner les couches et définir les paramètres (distance, CRS)',
      '3️⃣ Lancer l\'outil et vérifier le résultat',
      '4️⃣ Enchaîner les opérations si nécessaire'
    ],
    important: [
      'Toujours vérifier les unités (mètres vs degrés)',
      'Travailler sur une copie pour préserver les données originales',
      'Utiliser un CRS métrique pour les buffers'
    ],
    errors: [
      'Oublier le CRS, déformant les buffers',
      'Appliquer des outils sur la mauvaise couche',
      'Ignorer les géométries invalides'
    ]
  },
  {
    id: 'paid-15',
    code: 'analyse-multicritere',
    title: 'Analyse multicritère',
    description: 'Prenez des décisions spatiales complexes.',
    duration: '55 min',
    icon: 'TrendingUp',
    color: 'orange',
    isPremium: true,
    order: 15,
    sections: [
      {
        title: 'Généralité',
        content: 'L\'analyse multicritère combine plusieurs critères spatiaux pour aider à la prise de décision. Elle est utilisée pour la localisation optimale de projets selon plusieurs facteurs : pente, distance, couverture du sol.'
      },
      {
        title: 'Étapes de l\'analyse',
        content: '',
        items: [
          'Identifier les critères pertinents',
          'Normaliser les critères sur une échelle commune',
          'Attribuer des poids à chaque critère',
          'Combiner avec des opérations raster pondérées',
          'Valider et interpréter les résultats'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Préparer les couches raster pour chaque critère',
      '2️⃣ Normaliser les valeurs : Raster → Calculatrice raster',
      '3️⃣ Appliquer les poids : (critère1*0.4 + critère2*0.3 + critère3*0.3)',
      '4️⃣ Obtenir le raster final pour décision',
      '5️⃣ Reclasser les résultats en catégories'
    ],
    important: [
      'Justifier les poids attribués à chaque critère',
      'Vérifier la cohérence des critères',
      'Sensibiliser aux incertitudes des résultats'
    ],
    errors: [
      'Appliquer des poids arbitraires sans justification',
      'Mélanger des unités incompatibles',
      'Ignorer la sensibilité aux poids'
    ]
  },
  {
    id: 'paid-16',
    code: 'proximite-accessibilite',
    title: 'Proximité et accessibilité',
    description: 'Analysez les distances et l\'accessibilité.',
    duration: '45 min',
    icon: 'Navigation',
    color: 'orange',
    isPremium: true,
    order: 16,
    sections: [
      {
        title: 'Généralité',
        content: 'L\'analyse de proximité mesure la distance et l\'accessibilité entre entités. Elle est utilisée pour l\'évaluation de l\'accessibilité pour la planification urbaine, sanitaire ou logistique.'
      },
      {
        title: 'Types d\'analyses',
        content: '',
        items: [
          'Distance euclidienne : à vol d\'oiseau',
          'Distance de réseau : suivant les routes',
          'Zone de chalandise : isochrones',
          'Matrice de distances OD (Origine-Destination)'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Vecteur → Outils de géotraitement → Tampon / Distance',
      '2️⃣ Pour réseau : Vecteur → Analyse réseau → Plus court chemin',
      '3️⃣ Générer des cartes de zones accessibles selon distance ou temps',
      '4️⃣ Calculer les temps de parcours avec les vitesses'
    ],
    important: [
      'Utiliser un réseau routier précis pour des résultats fiables',
      'Intégrer les contraintes réelles (sens unique, barrages)',
      'Valider avec des données terrain'
    ],
    errors: [
      'Mesurer la distance à vol d\'oiseau pour un réseau complexe',
      'Oublier le CRS métrique',
      'Ignorer les vitesses variables selon le type de route'
    ]
  },
  {
    id: 'paid-17',
    code: 'automatisation',
    title: 'Automatisation et Model Builder',
    description: 'Automatisez vos traitements répétitifs.',
    duration: '50 min',
    icon: 'Zap',
    color: 'orange',
    isPremium: true,
    order: 17,
    sections: [
      {
        title: 'Généralité',
        content: 'L\'automatisation permet de gagner du temps et d\'assurer la reproductibilité des analyses. Le Model Builder permet de créer des workflows graphiques sans programmation.'
      },
      {
        title: 'Outils d\'automatisation',
        content: '',
        items: [
          'Model Builder : workflows graphiques',
          'Scripts Python (PyQGIS) : flexibilité maximale',
          'Processing batch : traitement par lots',
          'Scripts R intégrés : analyses statistiques avancées'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Traitement → Graphiques de modèles → Créer un modèle',
      '2️⃣ Ajouter des outils (buffer, intersect, calculs raster)',
      '3️⃣ Relier les entrées et sorties de chaque étape',
      '4️⃣ Définir les paramètres d\'entrée (couches, valeurs)',
      '5️⃣ Enregistrer et exécuter le modèle'
    ],
    important: [
      'Tester le modèle sur un petit échantillon avant production',
      'Documenter chaque étape pour reproduction future',
      'Prévoir la gestion des erreurs'
    ],
    errors: [
      'Ne pas vérifier les paramètres des outils dans le modèle',
      'Oublier de sauvegarder le modèle avant exécution',
      'Ignorer les messages d\'erreur lors de l\'exécution'
    ]
  },
  {
    id: 'paid-18',
    code: 'hydrologie',
    title: 'Analyse hydrologique',
    description: 'Analysez les bassins versants et l\'écoulement.',
    duration: '45 min',
    icon: 'Droplets',
    color: 'cyan',
    isPremium: true,
    order: 18,
    sections: [
      {
        title: 'Généralité',
        content: 'L\'analyse hydrologique permet d\'identifier les bassins versants, écoulements et réseaux hydrographiques à partir d\'un Modèle Numérique de Terrain (MNT). Elle est essentielle pour la planification et la gestion des ressources en eau.'
      },
      {
        title: 'Analyses hydrologiques',
        content: '',
        items: [
          'Direction d\'écoulement : sens du flux',
          'Accumulation de flux : quantité d\'eau accumulée',
          'Bassins versants : zones de drainage',
          'Réseau hydrographique : cours d\'eau dérivés',
          'Indice topographique d\'humidité'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Ajouter le MNT : Couche raster → Ajouter raster',
      '2️⃣ Processing → Hydrologie → Remplir les dépressions',
      '3️⃣ Calculer la direction d\'écoulement',
      '4️⃣ Calculer l\'accumulation de flux',
      '5️⃣ Délimiter les bassins versants'
    ],
    important: [
      'Vérifier la qualité du MNT (résolution, trous)',
      'Utiliser un CRS métrique pour des résultats corrects',
      'Adapter le seuil d\'accumulation pour le réseau'
    ],
    errors: [
      'Utiliser un MNT avec trous ou valeurs manquantes',
      'Ignorer les unités pour les pentes et distances',
      'Ne pas remplir les dépressions du MNT'
    ]
  },
  {
    id: 'paid-19',
    code: 'occupation-sol',
    title: 'Cartographie de l\'occupation du sol',
    description: 'Produisez des cartes thématiques professionnelles.',
    duration: '50 min',
    icon: 'Leaf',
    color: 'cyan',
    isPremium: true,
    order: 19,
    sections: [
      {
        title: 'Généralité',
        content: 'La cartographie de l\'occupation du sol combine les analyses pour produire une carte thématique exploitable. Elle peut être basée sur des données satellite ou terrain et constitue un produit final professionnel.'
      },
      {
        title: 'Étapes de production',
        content: '',
        items: [
          'Acquisition des données (images, terrain)',
          'Classification et vérification',
          'Généralisation et nettoyage',
          'Symbologie et légende',
          'Mise en page et export'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Importer les données : raster classifié + vecteur d\'infrastructure',
      '2️⃣ Vérifier la classification et corriger les erreurs',
      '3️⃣ Vectoriser le raster si nécessaire',
      '4️⃣ Appliquer une symbologie professionnelle',
      '5️⃣ Créer la mise en page avec légende et échelle',
      '6️⃣ Exporter en haute résolution'
    ],
    important: [
      'Vérifier toutes les sources et métadonnées',
      'Harmoniser les couleurs et styles',
      'Inclure la date de référence des données'
    ],
    errors: [
      'Produire une carte sans légende ni échelle',
      'Mélanger des couches avec CRS différents',
      'Ne pas indiquer la source des données'
    ]
  },
  {
    id: 'paid-20',
    code: 'mise-page-pro',
    title: 'Mise en page avancée et production',
    description: 'Créez des cartes professionnelles prêtes pour publication.',
    duration: '45 min',
    icon: 'Image',
    color: 'cyan',
    isPremium: true,
    order: 20,
    sections: [
      {
        title: 'Généralité',
        content: 'La mise en page professionnelle inclut la composition, échelle, flèche nord, légende et annotations. Elle transforme une carte QGIS en un document prêt pour publication ou présentation client.'
      },
      {
        title: 'Éléments de mise en page',
        content: '',
        items: [
          'Carte principale et éventuelles cartes de localisation',
          'Légende organisée et lisible',
          'Échelle graphique et numérique',
          'Flèche nord et indication du nord',
          'Titre, sous-titre et annotations',
          'Sources, auteur et date'
        ]
      }
    ],
    tutorial: [
      '1️⃣ Projet → Nouveau compositeur → Définir le format',
      '2️⃣ Ajouter la carte principale et ajuster l\'emprise',
      '3️⃣ Ajouter la légende, personnaliser les items',
      '4️⃣ Ajouter échelle graphique, flèche nord',
      '5️⃣ Ajouter titre, sources, annotations',
      '6️⃣ Exporter en PDF ou image haute résolution'
    ],
    important: [
      'Harmoniser couleurs, symboles et textes pour clarté',
      'Vérifier la résolution pour impression (300 DPI minimum)',
      'Respecter les normes cartographiques'
    ],
    errors: [
      'Ne pas vérifier l\'échelle graphique',
      'Exporter sans les éléments essentiels de lecture',
      'Utiliser une résolution trop faible pour l\'impression'
    ]
  }
]

// Fonction pour obtenir un module par son code
export function getModuleByCode(code: string): Module | undefined {
  return [...freeModules, ...paidModules].find(m => m.code === code)
}

// Fonction pour obtenir tous les modules
export function getAllModules(): Module[] {
  return [...freeModules, ...paidModules]
}
