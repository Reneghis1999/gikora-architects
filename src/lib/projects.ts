/* =========================================================
   PROJETS — source unique du portfolio
   Utilisée par l'accueil, la page Projets, les fiches projet
   et le sitemap. La première image d'un projet est sa
   couverture, la deuxième apparaît au survol.
========================================================== */

export type ProjectImage = { src: string; width: number; height: number };

export type ProjectGroup = "Résidentiel" | "Immeubles" | "Équipements" | "Intérieur";

export type Project = {
  slug: string;
  title: string;
  group: ProjectGroup;
  category: string;
  location: string;
  /** Une phrase, pour l'accueil et l'en-tête de la fiche. */
  tagline?: string;
  description: string;
  intention: string;
  images: ProjectImage[];
};

export const projects: Project[] = [
  {
    slug: "villa-kpl",
    title: "Villa KPL",
    group: "Résidentiel",
    category: "Résidence familiale",
    location: "Togo",
    tagline: "Une toiture suspendue au-dessus de volumes minéraux.",
    description:
      "Une villa contemporaine conçue autour de volumes affirmés et d’une recherche de simplicité dans les lignes architecturales.",
    intention:
      "Créer une résidence à la fois expressive et fonctionnelle, pensée pour accompagner les usages quotidiens.",
    images: [
      { src: "/images/projets/villa-kpl/test-1-7-photo.webp", width: 2560, height: 1440 },
      { src: "/images/projets/villa-kpl/t2-3-photo.webp", width: 2560, height: 1440 },
    ],
  },
  {
    slug: "hm-resort",
    title: "HM Resort",
    group: "Équipements",
    category: "Équipement touristique",
    location: "Lomé, Togo",
    tagline: "Des toitures de chaume entre jardins et front de mer.",
    description:
      "Un projet pensé autour de l’expérience des espaces, de leur rapport à la lumière et de la relation entre architecture et environnement.",
    intention:
      "Développer une architecture accueillante et contemporaine capable de créer une expérience cohérente pour ses utilisateurs.",
    images: [
      { src: "/images/projets/hm-resort/b3.webp", width: 2560, height: 1440 },
      { src: "/images/projets/hm-resort/e4.webp", width: 2560, height: 1440 },
      { src: "/images/projets/hm-resort/be2.webp", width: 1920, height: 1080 },
      { src: "/images/projets/hm-resort/r1.webp", width: 1920, height: 1080 },
      { src: "/images/projets/hm-resort/restau.webp", width: 1920, height: 1080 },
      { src: "/images/projets/hm-resort/e1.webp", width: 2560, height: 1440 },
    ],
  },
  {
    slug: "duplex-akp",
    title: "Duplex AKP",
    group: "Résidentiel",
    category: "Résidence familiale",
    location: "Lomé, Togo",
    tagline: "Deux niveaux ouverts sur un même vide, sous une grande toiture débordante.",
    description:
      "Un projet résidentiel pensé autour d’une architecture contemporaine, de la qualité des espaces et d’une relation équilibrée entre intérieur et extérieur.",
    intention:
      "Le projet cherche à créer un cadre de vie cohérent, fonctionnel et élégant, dans lequel chaque espace trouve naturellement sa place.",
    images: [
      { src: "/images/projets/duplex-akp/p2.webp", width: 2560, height: 1682 },
      { src: "/images/projets/duplex-akp/1.webp", width: 2500, height: 2500 },
      { src: "/images/projets/duplex-akp/3.webp", width: 1500, height: 1500 },
      { src: "/images/projets/duplex-akp/4.webp", width: 1500, height: 1500 },
      { src: "/images/projets/duplex-akp/p1.webp", width: 2256, height: 2160 },
      { src: "/images/projets/duplex-akp/p3.webp", width: 2560, height: 1440 },
      { src: "/images/projets/duplex-akp/test1.webp", width: 2560, height: 1440 },
      { src: "/images/projets/duplex-akp/test2.webp", width: 2560, height: 1440 },
    ],
  },
  {
    slug: "mecpip",
    title: "MECPIP",
    group: "Immeubles",
    category: "Immeuble de bureaux",
    location: "Togo",
    tagline: "Des bureaux filtrés par une résille de façade.",
    description:
      "Un projet architectural développé autour d’une écriture contemporaine et d’une organisation claire des espaces.",
    intention:
      "Rechercher un équilibre entre expression architecturale, fonctionnalité et intégration au contexte.",
    images: [
      { src: "/images/projets/mecpip/m2r.webp", width: 2560, height: 1440 },
      { src: "/images/projets/mecpip/m1r.webp", width: 2560, height: 1440 },
      { src: "/images/projets/mecpip/m3r.webp", width: 2560, height: 1440 },
    ],
  },
  {
    slug: "villa-oasis",
    title: "Villa Oasis",
    group: "Résidentiel",
    category: "Résidence familiale",
    location: "Lomé, Togo",
    tagline: "Une longue horizontale, à l’abri de son mur d’enceinte.",
    description:
      "Une résidence conçue autour d’une architecture contemporaine et d’une attention particulière portée aux espaces de vie.",
    intention:
      "Créer une continuité entre les différents espaces de la maison et proposer une architecture à la fois sobre et distinctive.",
    images: [
      { src: "/images/projets/villa-oasis/1.webp", width: 2560, height: 1440 },
      { src: "/images/projets/villa-oasis/22.webp", width: 2560, height: 1259 },
      { src: "/images/projets/villa-oasis-a-i/bureau.webp", width: 2500, height: 1937 },
      { src: "/images/projets/villa-oasis-a-i/chbr1.webp", width: 2500, height: 1838 },
      { src: "/images/projets/villa-oasis-a-i/chbr2.webp", width: 2500, height: 1999 },
      { src: "/images/projets/villa-oasis-a-i/dressing.jpg", width: 2059, height: 1937 },
      { src: "/images/projets/villa-oasis-a-i/gym.webp", width: 2500, height: 2449 },
      { src: "/images/projets/villa-oasis-a-i/sam-r-1.webp", width: 2500, height: 959 },
      { src: "/images/projets/villa-oasis-a-i/sam-rdc.webp", width: 2560, height: 777 },
      { src: "/images/projets/villa-oasis-a-i/sdb1.webp", width: 2500, height: 2450 },
      { src: "/images/projets/villa-oasis-a-i/sdb2.webp", width: 2500, height: 2450 },
      { src: "/images/projets/villa-oasis-a-i/sds1.webp", width: 2500, height: 1436 },
      { src: "/images/projets/villa-oasis-a-i/sds2.webp", width: 2500, height: 1436 },
    ],
  },
  {
    slug: "f-e-appartement",
    title: "F-E Appartement",
    group: "Résidentiel",
    category: "Résidence Airbnb",
    location: "Lomé, Togo",
    tagline: "Bois clair, pierre et lumière douce autour d’un escalier hélicoïdal.",
    description:
      "Un projet d’appartement conçu avec une attention particulière portée aux volumes, aux circulations et à la qualité des espaces de vie.",
    intention:
      "Créer des espaces simples et contemporains où fonctionnalité et confort dialoguent avec l’identité architecturale du projet.",
    images: [
      { src: "/images/projets/f-e-appartement/4.webp", width: 2000, height: 1258 },
      { src: "/images/projets/f-e-appartement/1.webp", width: 2500, height: 2475 },
      { src: "/images/projets/f-e-appartement/2.webp", width: 2000, height: 1980 },
      { src: "/images/projets/f-e-appartement/3.webp", width: 2000, height: 1258 },
      { src: "/images/projets/f-e-appartement/5.webp", width: 2000, height: 1429 },
      { src: "/images/projets/f-e-appartement/6.webp", width: 2000, height: 1429 },
      { src: "/images/projets/f-e-appartement/7.webp", width: 2000, height: 1429 },
    ],
  },
  {
    slug: "complexe-scolaire",
    title: "Complexe scolaire",
    group: "Équipements",
    category: "Établissement scolaire",
    location: "Lomé, Togo",
    tagline: "Une façade de terre cuite ajourée qui filtre la lumière.",
    description:
      "Un projet pensé autour de l’expérience des espaces, de leur rapport à la lumière et de la relation entre architecture et environnement.",
    intention:
      "Développer une architecture accueillante et contemporaine capable de créer une expérience cohérente pour ses utilisateurs.",
    images: [
      { src: "/images/projets/complexe-scolaire/2.webp", width: 1280, height: 720 },
      { src: "/images/projets/complexe-scolaire/1.webp", width: 1280, height: 720 },
      { src: "/images/projets/complexe-scolaire/3.webp", width: 1280, height: 720 },
    ],
  },
  {
    slug: "projet-fa",
    title: "Projet FA",
    group: "Résidentiel",
    category: "Résidence familiale en triplex",
    location: "Togo",
    description:
      "Un projet architectural explorant une composition contemporaine et une organisation claire des espaces.",
    intention:
      "Développer une architecture équilibrée, adaptée à ses usages et à son environnement.",
    images: [
      { src: "/images/projets/projet-fa/i2.webp", width: 2560, height: 1440 },
      { src: "/images/projets/projet-fa/i1.webp", width: 2560, height: 1440 },
      { src: "/images/projets/projet-fa/i3.webp", width: 2560, height: 1440 },
    ],
  },
  {
    slug: "immeuble-etn",
    title: "Immeuble ETN",
    group: "Résidentiel",
    category: "Résidence multifamiliale",
    location: "Togo",
    description:
      "Un projet immobilier développé autour d’une composition architecturale contemporaine et d’une organisation fonctionnelle des volumes.",
    intention:
      "Donner au bâtiment une identité architecturale claire tout en répondant aux exigences d’usage et de fonctionnalité.",
    images: [
      { src: "/images/projets/immeuble-etn/1.webp", width: 2560, height: 1920 },
      { src: "/images/projets/immeuble-etn/2.webp", width: 2560, height: 1920 },
      { src: "/images/projets/immeuble-etn/3.webp", width: 2560, height: 1920 },
      { src: "/images/projets/immeuble-etn/5.webp", width: 2560, height: 1920 },
    ],
  },
  {
    slug: "projet-abt",
    title: "Projet ABT",
    group: "Résidentiel",
    category: "Résidence familiale",
    location: "Togo",
    description:
      "Un projet développé autour d’une recherche volumétrique et d’une écriture architecturale contemporaine.",
    intention:
      "Travailler les proportions, les ouvertures et les volumes afin de créer une architecture cohérente et durable.",
    images: [
      { src: "/images/projets/projet-abt/rt-2-photo.webp", width: 2560, height: 1440 },
      { src: "/images/projets/projet-abt/rt-1-photo.webp", width: 2560, height: 1440 },
      { src: "/images/projets/projet-abt/rt-5-photo.webp", width: 2560, height: 1642 },
      { src: "/images/projets/projet-abt/rt-6-photo.webp", width: 2560, height: 1440 },
    ],
  },
  {
    slug: "eglise-la-colonne",
    title: "Église La Colonne",
    group: "Équipements",
    category: "Bâtiment cultuel",
    location: "Togo",
    description:
      "Un projet architectural consacré à la conception d’un espace destiné à accueillir une communauté et différents usages collectifs.",
    intention:
      "Créer un espace identifiable et rassembleur, où architecture, lumière et expérience collective participent à l’identité du lieu.",
    images: [
      { src: "/images/projets/eglise/audi1.webp", width: 2560, height: 1841 },
      { src: "/images/projets/eglise/gs1.webp", width: 2458, height: 2560 },
      { src: "/images/projets/eglise/4.webp", width: 2023, height: 2560 },
      { src: "/images/projets/eglise/audi2.webp", width: 2560, height: 1841 },
      { src: "/images/projets/eglise/bu1.webp", width: 2560, height: 1497 },
      { src: "/images/projets/eglise/bu2.webp", width: 2500, height: 2000 },
      { src: "/images/projets/eglise/gs2.webp", width: 2560, height: 1968 },
      { src: "/images/projets/eglise/gs3.webp", width: 2560, height: 2000 },
      { src: "/images/projets/eglise/gs4.webp", width: 2560, height: 2000 },
    ],
  },
  {
    slug: "projet-sedo",
    title: "Projet SEDO",
    group: "Résidentiel",
    category: "Résidence familiale",
    location: "Togo",
    description:
      "Un projet développé autour d’une recherche sur les volumes, les façades et les relations entre les différents espaces.",
    intention:
      "Construire une identité architecturale contemporaine tout en conservant une lecture claire et fonctionnelle du projet.",
    images: [
      { src: "/images/projets/projet-sedo/r1-7-photo.webp", width: 2560, height: 1440 },
      { src: "/images/projets/projet-sedo/r1-1-photo.webp", width: 2560, height: 1440 },
      { src: "/images/projets/projet-sedo/r1-8-photo.webp", width: 2560, height: 1440 },
      { src: "/images/projets/projet-sedo/r2-2-photo.webp", width: 2560, height: 1440 },
    ],
  },
  {
    slug: "immeuble-atg",
    title: "Immeuble ATG",
    group: "Immeubles",
    category: "Immeuble mixte commerces et appartements",
    location: "Togo",
    description:
      "Un projet architectural marqué par une composition contemporaine et une attention portée aux proportions du bâtiment.",
    intention:
      "Développer une architecture lisible et cohérente, capable de donner au projet une présence forte dans son environnement.",
    images: [
      { src: "/images/projets/immeuble-atg/t2.webp", width: 2560, height: 1440 },
      { src: "/images/projets/immeuble-atg/t1.webp", width: 2560, height: 1440 },
      { src: "/images/projets/immeuble-atg/t3-4-photo.webp", width: 2560, height: 1440 },
    ],
  },
  {
    slug: "elike-industry",
    title: "Elike Industry",
    group: "Intérieur",
    category: "Aménagement intérieur",
    location: "Togo",
    description:
      "Un projet d’aménagement intérieur destiné à structurer et valoriser les espaces professionnels.",
    intention:
      "Créer des espaces de travail cohérents, fonctionnels et représentatifs de l’identité du lieu.",
    images: [
      { src: "/images/projets/elike-industry/1.webp", width: 2560, height: 1871 },
      { src: "/images/projets/elike-industry/2.webp", width: 2560, height: 1871 },
      { src: "/images/projets/elike-industry/3.webp", width: 2000, height: 1461 },
      { src: "/images/projets/elike-industry/559.webp", width: 2000, height: 1428 },
    ],
  },
  {
    slug: "immeuble-mj",
    title: "Immeuble MJ",
    group: "Immeubles",
    category: "Immeuble de bureaux",
    location: "Togo",
    description:
      "Un projet immobilier développé autour d’une architecture contemporaine, avec une attention particulière portée à la composition des volumes et à l’organisation des espaces.",
    intention:
      "Proposer une architecture cohérente et fonctionnelle, en associant expression contemporaine, lisibilité des volumes et qualité des espaces.",
    images: [
      { src: "/images/projets/immeuble-mj/3.webp", width: 2560, height: 1440 },
      { src: "/images/projets/immeuble-mj/7.webp", width: 2560, height: 1721 },
    ],
  },
  {
    slug: "immeuble-srj",
    title: "Immeuble SRJ",
    group: "Immeubles",
    category: "Immeuble mixte commerces et appartements",
    location: "Togo",
    description:
      "Un projet immobilier pensé autour d’une composition sobre et contemporaine.",
    intention:
      "Associer une expression architecturale maîtrisée à une organisation fonctionnelle des espaces.",
    images: [
      { src: "/images/projets/immeuble-srj/rd-5-photo-2.webp", width: 2560, height: 1440 },
      { src: "/images/projets/immeuble-srj/rd-7-photo.webp", width: 2560, height: 1440 },
      { src: "/images/projets/immeuble-srj/rd-9-photo.webp", width: 2560, height: 1440 },
    ],
  },
];

const featuredSlugs = [
  "villa-kpl",
  "hm-resort",
  "duplex-akp",
  "mecpip",
  "villa-oasis",
  "f-e-appartement",
];

export const featuredProjects = featuredSlugs.map(
  (slug) => projects.find((project) => project.slug === slug)!
);

export const projectGroups: ProjectGroup[] = [
  "Résidentiel",
  "Immeubles",
  "Équipements",
  "Intérieur",
];

export const projectHref = (project: Project) => `/projects/${project.slug}`;

export const projectAlt = (project: Project, view?: number) =>
  view
    ? `${project.title} — vue ${view}`
    : `${project.title}, ${project.category.toLowerCase()} (${project.location}) — Gikora Architects`;
