/** Source unique des textes, des liens et des projets du site. */

export const siteConfig = {
  name: "Philippe Aganh",
  title: "Philippe Aganh, ingénieur logiciel : web, mobile et test",
  description:
    "Développement d’applications web et mobiles, et tests automatisés pour détecter les régressions avant la mise en ligne.",
};

export const links = {
  github: "https://github.com/menace-s",
  linkedin: "https://www.linkedin.com/in/philippe-aganh-a58a83279/",
  email: "mailto:akolajeanphilippe@gmail.com",
  cv: "/cv-philippe-aganh.pdf",
};

export const navItems = [
  { label: "Projets", href: "#projets" },
  { label: "À propos", href: "#apropos" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  who: "Philippe Aganh, ingénieur logiciel",
  title: ["Développement web, mobile", "et test logiciel."],
  lead: "Je développe des applications web et mobiles, et je les teste pour détecter les régressions avant la mise en ligne.",
  primaryCta: { label: "Voir les projets", href: "#projets" },
  secondaryCta: { label: "Me contacter", href: "#contact" },
  photo: { src: "/philippe-aganh-hero.jpg", caption: "Développement + test" },
};

export type Shot = { src: string; alt: string; width: number; height: number };

export type Project = {
  id: string;
  tab: string;
  title: string;
  summary: string;
  facts: { label: string; value: string }[];
  /** Captures d’écran (ordinateur et téléphone), ou liste de fichiers de test. */
  shots?: { wide: Shot; tall: Shot };
  specs?: { file: string; scope: string }[];
};

export const projectsIntro = {
  title: "Projets",
  text: "Chaque dossier : un besoin, un choix technique, le résultat à l’écran. Cliquez sur un onglet.",
  specsTitle: "Extraits des scénarios",
};

export const projects: Project[] = [
  {
    id: "friperie",
    tab: "Friperie",
    title: "Awa Fripe",
    summary:
      "Une pièce unique, plusieurs acheteurs : le premier qui réserve et verse l’acompte l’emporte. La réservation est tout ou rien, éprouvée avec 50 demandes simultanées.",
    facts: [
      { label: "Défi", value: "Éviter la double vente d’une même pièce" },
      { label: "Outils", value: "Next.js, Prisma, PostgreSQL, Docker, GeniusPay, Vitest" },
    ],
    shots: {
      wide: { src: "/projets/fripe-pc.png", alt: "Tableau de bord de la vendeuse", width: 2160, height: 1350 },
      tall: { src: "/projets/fripe-tel.png", alt: "Catalogue sur téléphone", width: 780, height: 1688 },
    },
  },
  {
    id: "devis",
    tab: "Devis",
    title: "Devis et factures",
    summary:
      "Du devis à l’encaissement : le client accepte par un lien, le devis devient facture et les retards de paiement remontent à l’accueil.",
    facts: [
      { label: "Parcours", value: "Devis, accord, facture, paiement" },
      { label: "Outils", value: "Next.js, Prisma, PostgreSQL, Docker, Vitest" },
    ],
    shots: {
      wide: { src: "/projets/devis-pc.png", alt: "Accueil avec les montants à recevoir", width: 1920, height: 1146 },
      tall: { src: "/projets/devis-tel.png", alt: "Création d’un devis sur téléphone", width: 1080, height: 2052 },
    },
  },
  {
    id: "baskets",
    tab: "Baskets",
    title: "MyShoe",
    summary:
      "Payer avant d’essayer freine l’achat. Ici, seule la livraison se règle en ligne ; la paire se paie en espèces, une fois essayée.",
    facts: [
      { label: "Défi", value: "Gérer le stock taille par taille" },
      { label: "Outils", value: "Next.js, Express, PostgreSQL, Drizzle, GeniusPay, Vitest" },
    ],
    shots: {
      wide: { src: "/projets/shoe-pc.png", alt: "Accueil de la boutique MyShoe", width: 1440, height: 840 },
      tall: { src: "/projets/shoe-tel.png", alt: "MyShoe sur téléphone", width: 500, height: 930 },
    },
  },
  {
    id: "tests",
    tab: "Tests",
    title: "Tests automatisés",
    summary:
      "Un test utile échoue dès qu’un parcours casse. Les miens suivent le modèle Page Object : quand un écran change, la correction se fait à un seul endroit.",
    facts: [
      { label: "Web", value: "Playwright, dont un parcours sur OrangeHRM" },
      { label: "Mobile", value: "Appium et WebdriverIO sur l’application de démonstration Sauce Labs" },
      { label: "Langage", value: "TypeScript" },
    ],
    specs: [
      { file: "login.spec.ts", scope: "web, Playwright" },
      { file: "add-employee.spec.ts", scope: "web, OrangeHRM" },
      { file: "cart.spec.ts", scope: "mobile, Appium" },
    ],
  },
];

export const about = {
  title: ["Livrer vite,", "sans casser."],
  before: "Titulaire d’un ",
  highlight: "Master 2 en Génie Logiciel de l’ESATIC",
  after: ", je crée des applications web et mobiles, et les tests qui les protègent.",
  skills: [
    { label: "Développement", value: "Next.js, Angular, Laravel, Spring Boot" },
    { label: "Tests", value: "Playwright, Appium, WebdriverIO" },
    { label: "RPA", value: "UiPath" },
    { label: "Livraison", value: "Jenkins, GitHub, Docker" },
  ],
};

export const footer = {
  question: "Un projet\u00a0?",
  answer: "Parlons-en.",
  emailLabel: "Écrire un e-mail",
  socials: [
    { label: "LinkedIn", href: links.linkedin },
    { label: "GitHub", href: links.github },
  ],
  copyright: `© ${new Date().getFullYear()} ${siteConfig.name} - Tous droits réservés.`,
};
