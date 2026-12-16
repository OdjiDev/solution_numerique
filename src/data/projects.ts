export type ProjectStatus = 'online' | 'private' | 'opensource';

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  status: ProjectStatus;
  year?: string;
  url?: string;
  displayUrl?: string;
  linkLabel: string;
  demoOnRequest?: boolean;
};

export const projects: Project[] = [
  {
    id: 'college-royal',
    title: 'Collège Royal',
    category: 'Gestion scolaire',
    description:
      "Inscriptions, dossiers élèves, classes, notes et bulletins ; API REST, rôles et tableaux de bord.",
    stack: ['Spring Boot', 'Angular'],
    status: 'online',
    url: 'https://collegeroyal.ml/',
    displayUrl: 'collegeroyal.ml',
    linkLabel: 'Voir en ligne',
  },
  {
    id: 'gestion-stock',
    title: 'Gestion de stock',
    category: 'Stock & inventaire',
    description:
      "API REST, inventaire, mouvements, seuils d'alerte, tableaux de bord, export PDF/Excel, Docker.",
    stack: ['Spring Boot', 'Angular', 'MySQL'],
    status: 'online',
    url: 'https://stock.numeriquesolution.com/',
    displayUrl: 'stock.numeriquesolution.com',
    linkLabel: 'Voir en ligne',
  },
  {
    id: 'ecole-numerique',
    title: 'École Numérique',
    category: 'Gestion scolaire',
    description:
      "Élèves, classes et évaluations ; back-office Django, authentification et permissions par rôle.",
    stack: ['Django', 'Python'],
    status: 'online',
    url: 'https://ecole.numeriquesolution.com/',
    displayUrl: 'ecole.numeriquesolution.com',
    linkLabel: 'Voir en ligne',
  },
  {
    id: 'facture-whatsapp',
    title: 'Ventes et facturation WhatsApp',
    category: 'Ventes & facturation',
    description:
      "Catalogue, ventes et factures générées automatiquement, partageables sur WhatsApp.",
    stack: ['FastAPI', 'React'],
    status: 'private',
    url: 'https://facture.numeriquesolution.com/',
    displayUrl: 'facture.numeriquesolution.com',
    linkLabel: 'Accéder au site',
  },
  {
    id: 'scolaire-mobile',
    title: 'Gestion scolaire mobile',
    category: 'Application mobile',
    description: "Application Flutter sur API Spring Boot : élèves, classes et notes.",
    stack: ['Flutter', 'Spring Boot'],
    status: 'private',
    linkLabel: 'Démonstration sur demande',
    demoOnRequest: true,
  },
  {
    id: 'e-learning',
    title: 'Plateforme e-learning',
    category: 'Éducation en ligne',
    description:
      "Cours, progression, quiz, authentification JWT, API documentée (OpenAPI), accès par rôle.",
    stack: ['NestJS', 'React'],
    status: 'private',
    url: 'https://elearning.numeriquesolution.com/',
    displayUrl: 'elearning.numeriquesolution.com',
    linkLabel: 'Accéder au site',
  },
  {
    id: 'gestion-medicale',
    title: 'Gestion médicale',
    category: 'Santé',
    description:
      "Dossiers patients, rendez-vous, consultations et suivi des actes ; rôles et historique.",
    stack: ['Laravel', 'MySQL'],
    status: 'private',
    linkLabel: 'Démonstration sur demande',
    demoOnRequest: true,
  },
  {
    id: 'stock-pme',
    title: 'Gestion de stock PME',
    category: 'Stock PME',
    description:
      "Produits, entrées et sorties, seuils d'alerte, rapports ; back-office Laravel.",
    stack: ['Laravel', 'MySQL'],
    status: 'private',
    linkLabel: 'Démonstration sur demande',
    demoOnRequest: true,
  },
  {
    id: 'assistant-rag',
    title: 'Assistant documentaire RAG',
    category: 'Intelligence artificielle',
    description:
      "Découpage des documents, embeddings, recherche sémantique et réponses sourcées ; code sur le profil GitHub.",
    stack: ['Python', 'FastAPI', 'LangChain', 'ChromaDB'],
    status: 'opensource',
    year: '2026',
    url: 'https://github.com/OdjiDev/Plateforme-d-intelligence-artificielle',
    displayUrl: 'github.com/OdjiDev/Plateforme-d-intelligence-artificielle',
    linkLabel: 'Voir sur GitHub',
  },
  {
    id: 'pipeline-ml',
    title: "Pipeline d'apprentissage supervisé",
    category: 'Machine learning',
    description:
      "Nettoyage, sélection des variables, normalisation et comparaison de quatre modèles.",
    stack: ['Python', 'scikit-learn'],
    status: 'opensource',
    year: '2024',
    url: 'https://github.com/OdjiDev/Pipeline-d-apprentissage-supervis-.git',
    displayUrl: 'github.com/OdjiDev/Pipeline-d-apprentissage-supervis-',
    linkLabel: 'Voir sur GitHub',
  },
];

export type StatusMeta = {
  label: string;
  color: string;
  bg: string;
};

export const statusMeta: Record<ProjectStatus, StatusMeta> = {
  online: {
    label: 'En ligne',
    color: '#1E7B4D',
    bg: '#E9F5EE',
  },
  private: {
    label: 'Privé',
    color: '#8A5A00',
    bg: '#FFF4DC',
  },
  opensource: {
    label: 'Open source',
    color: '#1F5FA8',
    bg: '#EDF3FA',
  },
};

export type ProjectFilter = 'all' | ProjectStatus;

export const projectFilters: { key: ProjectFilter; label: string }[] = [
  { key: 'all', label: 'Tous' },
  { key: 'online', label: 'En ligne' },
  { key: 'private', label: 'Privé' },
  { key: 'opensource', label: 'Open source & IA' },
];
