export const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "Actualités", href: "#actualites" },
  { label: "Annuaire", href: "#annuaire" },
  { label: "Carte", href: "#carte" },
  { label: "Boutique", href: "#boutique" },
  { label: "Équipe", href: "#equipe" },
  { label: "Contact", href: "#contact" },
];

export const actualites = [
  {
    id: 1,
    titre: "Assemblée générale 2026 : un nouvel élan pour les territoires",
    extrait:
      "Plus de 400 délégués réunis pour voter la feuille de route et renforcer les partenariats régionaux.",
    date: "12 mars 2026",
    categorie: "Événement",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80",
    une: true,
  },
  {
    id: 2,
    titre: "Lancement du programme Compétences partagées",
    extrait:
      "Une offre de formation mutualisée destinée aux associations adhérentes dans toute la France.",
    date: "28 février 2026",
    categorie: "Formation",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80",
    une: true,
  },
  {
    id: 3,
    titre: "Ouverture de la boutique solidaire en ligne",
    extrait:
      "Guides pratiques, merchandising et ressources numériques disponibles pour les membres.",
    date: "10 février 2026",
    categorie: "Boutique",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80",
    une: false,
  },
  {
    id: 4,
    titre: "Rencontre nationale des responsables régionaux",
    extrait:
      "Trois jours d'échanges pour harmoniser les pratiques et accélérer l'accompagnement local.",
    date: "22 janvier 2026",
    categorie: "Réseau",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
    une: false,
  },
];

export const raccourcis = [
  {
    titre: "Espace membres",
    description: "Documents, agendas et ressources réservées",
    href: "#membres",
    accent: "#00AEEF",
  },
  {
    titre: "Annuaire régional",
    description: "Trouver une association près de chez vous",
    href: "#annuaire",
    accent: "#002D62",
  },
  {
    titre: "Boutique",
    description: "Guides, supports et articles solidaires",
    href: "#boutique",
    accent: "#00AEEF",
  },
  {
    titre: "Newsletter",
    description: "Recevoir l'actualité du réseau",
    href: "#newsletter",
    accent: "#002D62",
  },
];

export const associations = [
  {
    id: 1,
    nom: "Horizon Bretagne",
    region: "Bretagne",
    responsable: "Claire Le Gall",
    adresse: "12 rue de la Liberté, 35000 Rennes",
    telephone: "02 99 00 00 01",
    descriptif: "Accompagnement des projets associatifs locaux et formation des bénévoles.",
    site: "https://example.com",
  },
  {
    id: 2,
    nom: "Solidarité Occitanie",
    region: "Occitanie",
    responsable: "Marc Vidal",
    adresse: "8 allée des Pyrénées, 31000 Toulouse",
    telephone: "05 61 00 00 02",
    descriptif: "Animation territoriale et mise en réseau des acteurs de l'économie sociale.",
    site: "https://example.com",
  },
  {
    id: 3,
    nom: "Alliance Grand Est",
    region: "Grand Est",
    responsable: "Sophie Muller",
    adresse: "5 place Kléber, 67000 Strasbourg",
    telephone: "03 88 00 00 03",
    descriptif: "Soutien aux initiatives citoyennes et développement de projets transfrontaliers.",
    site: "https://example.com",
  },
  {
    id: 4,
    nom: "Réseau Auvergne-Rhône-Alpes",
    region: "Auvergne-Rhône-Alpes",
    responsable: "Julien Perrin",
    adresse: "22 cours Lafayette, 69003 Lyon",
    telephone: "04 72 00 00 04",
    descriptif: "Mutualisation de compétences et appui à la gouvernance associative.",
    site: "https://example.com",
  },
  {
    id: 5,
    nom: "Collectif Île-de-France",
    region: "Île-de-France",
    responsable: "Amina Benali",
    adresse: "45 boulevard Voltaire, 75011 Paris",
    telephone: "01 44 00 00 05",
    descriptif: "Coordination régionale, plaidoyer et accès aux financements publics.",
    site: "https://example.com",
  },
  {
    id: 6,
    nom: "Dynamiques Nouvelle-Aquitaine",
    region: "Nouvelle-Aquitaine",
    responsable: "Thomas Baudry",
    adresse: "3 quai des Chartrons, 33000 Bordeaux",
    telephone: "05 56 00 00 06",
    descriptif: "Innovation sociale, transition écologique et accompagnement des jeunes structures.",
    site: "https://example.com",
  },
];

export const regionsCarte = [
  { id: "idf", nom: "Île-de-France", x: 48, y: 28, contact: "Amina Benali" },
  { id: "hdf", nom: "Hauts-de-France", x: 48, y: 12, contact: "Paul Durand" },
  { id: "nor", nom: "Normandie", x: 32, y: 22, contact: "Élise Martin" },
  { id: "bre", nom: "Bretagne", x: 18, y: 28, contact: "Claire Le Gall" },
  { id: "pdl", nom: "Pays de la Loire", x: 28, y: 38, contact: "Nina Robert" },
  { id: "cvl", nom: "Centre-Val de Loire", x: 42, y: 40, contact: "Hugo Petit" },
  { id: "bfc", nom: "Bourgogne-Franche-Comté", x: 58, y: 40, contact: "Léa Blanc" },
  { id: "ges", nom: "Grand Est", x: 68, y: 28, contact: "Sophie Muller" },
  { id: "naq", nom: "Nouvelle-Aquitaine", x: 28, y: 58, contact: "Thomas Baudry" },
  { id: "occ", nom: "Occitanie", x: 42, y: 72, contact: "Marc Vidal" },
  { id: "ara", nom: "Auvergne-Rhône-Alpes", x: 58, y: 58, contact: "Julien Perrin" },
  { id: "pac", nom: "Provence-Alpes-Côte d'Azur", x: 68, y: 72, contact: "Camille Roux" },
  { id: "cor", nom: "Corse", x: 78, y: 88, contact: "Antoine Rossi" },
];

export const produits = [
  {
    id: 1,
    nom: "Guide pratique du dirigeant associatif",
    prix: "24,90 €",
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&q=80",
    badge: "Best-seller",
  },
  {
    id: 2,
    nom: "Kit communication territoriale",
    prix: "39,00 €",
    image:
      "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=700&q=80",
    badge: "Nouveau",
  },
  {
    id: 3,
    nom: "Tote bag Réseau France",
    prix: "14,50 €",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
    badge: "Éco",
  },
  {
    id: 4,
    nom: "Abonnement ressources numériques",
    prix: "9,90 € / mois",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80",
    badge: "Membres",
  },
];

export const equipe = [
  {
    nom: "Isabelle Moreau",
    role: "Présidente",
    photo:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80",
  },
  {
    nom: "Karim Haddad",
    role: "Directeur général",
    photo:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80",
  },
  {
    nom: "Camille Fontaine",
    role: "Responsable communication",
    photo:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=80",
  },
  {
    nom: "Nicolas Bertrand",
    role: "Responsable réseau",
    photo:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=500&q=80",
  },
];

export const partenaires = [
  { nom: "Ministère de la Cohésion", initiale: "MC" },
  { nom: "Fondation Agora", initiale: "FA" },
  { nom: "Banque des Territoires", initiale: "BT" },
  { nom: "France Engagée", initiale: "FE" },
  { nom: "Mécénat Plus", initiale: "MP" },
  { nom: "Open Impact", initiale: "OI" },
];

export const competences = [
  "Accompagnement des associations",
  "Formation des équipes",
  "Animation territoriale",
  "Plaidoyer et représentation",
  "Ressources mutualisées",
  "Boutique et services membres",
];
