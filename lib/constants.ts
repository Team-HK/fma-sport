export const SITE_URL = "https://www.fmasport.com";

export const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/actualites", label: "Actualités" },
  { href: "/football-africain", label: "Football africain" },
  { href: "/football-international", label: "Football international" },
  { href: "/videos", label: "Vidéos" },
  { href: "/talents", label: "Nos talents" },
  { href: "/management", label: "Management sportif" },
  { href: "/equipe", label: "Notre équipe" },
  { href: "/devenir-joueur", label: "Devenir joueur" },
  { href: "/evenements", label: "Événements" },
  { href: "/contact", label: "Contact" },
] as const;

// Desktop nav bar: same destinations as NAV_LINKS, regrouped into a handful
// of short top-level entries (with dropdowns for related destinations) so
// the bar never overflows, even on smaller laptop screens. "Devenir joueur"
// is promoted to a standalone CTA button for visibility.
export const DESKTOP_NAV_ITEMS = [
  { type: "link", href: "/", label: "Accueil" },
  {
    type: "dropdown",
    label: "Actualités",
    items: [
      { href: "/actualites", label: "Toutes les actualités" },
      { href: "/football-africain", label: "Football africain" },
      { href: "/football-international", label: "Football international" },
      { href: "/videos", label: "Vidéos" },
    ],
  },
  {
    type: "dropdown",
    label: "Talents",
    items: [
      { href: "/talents", label: "Nos talents" },
      { href: "/management", label: "Management sportif" },
      { href: "/equipe", label: "Notre équipe" },
    ],
  },
  { type: "link", href: "/evenements", label: "Événements" },
  { type: "link", href: "/contact", label: "Contact" },
] as const;

export const FOOTER_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/actualites", label: "Actualités" },
  { href: "/talents", label: "Nos talents" },
  { href: "/management", label: "Management sportif" },
  { href: "/equipe", label: "Notre équipe" },
  { href: "/devenir-joueur", label: "Devenir joueur" },
  { href: "/contact", label: "Contact" },
] as const;

export const LEGAL_LINKS = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/politique-de-confidentialite", label: "Politique de confidentialité" },
  { href: "/conditions-utilisation", label: "Conditions d'utilisation" },
] as const;

export const SOCIAL_LINKS = [
  { href: "https://www.tiktok.com/@fma.sport", label: "TikTok", key: "tiktok" },
  { href: "https://www.facebook.com/fmasport", label: "Facebook", key: "facebook" },
  { href: "https://www.youtube.com/@fmasport", label: "YouTube", key: "youtube" },
  { href: "https://www.instagram.com/fma.sport", label: "Instagram", key: "instagram" },
  { href: "https://www.snapchat.com/add/fmasport", label: "Snapchat", key: "snapchat" },
  { href: "https://x.com/fmasport", label: "X", key: "x" },
] as const;

/**
 * Categories shipped by default. They are only the starting values: the live list is the
 * `article_categories` table, edited in Admin > Catégories (see lib/article-categories.ts).
 * "locked" ones feed dedicated public pages and can't be deleted.
 */
export const DEFAULT_ARTICLE_CATEGORIES = [
  { slug: "SENEGAL", label: "Sénégal", locked: false },
  { slug: "AFRIQUE", label: "Afrique", locked: true },
  { slug: "INTERNATIONAL", label: "International", locked: true },
  { slug: "MERCATO", label: "Mercato", locked: false },
  { slug: "CAN", label: "CAN", locked: false },
  { slug: "LIGUE_DES_CHAMPIONS", label: "Ligue des champions", locked: false },
  { slug: "JEUNES_TALENTS", label: "Jeunes talents", locked: false },
  { slug: "SELECTIONS_NATIONALES", label: "Sélections nationales", locked: false },
] as const;

export const VIDEO_CATEGORY_LABELS: Record<string, string> = {
  INTERVIEWS: "Interviews",
  MICRO_TROTTOIRS: "Micro-trottoirs",
  REPORTAGES: "Reportages",
  ACTUALITES: "Actualités",
  DEBATS: "Débats",
  HIGHLIGHTS: "Highlights",
  SHORTS: "Shorts",
  TALENTS: "Talents",
};

export const VIDEO_PLATFORM_LABELS: Record<string, string> = {
  SITE: "Vidéo importée sur le site",
  YOUTUBE: "YouTube",
  TIKTOK: "TikTok",
  FACEBOOK: "Facebook",
  INSTAGRAM: "Instagram",
};

// Free-text suggestions for the "département" field of l'équipe FMA SPORT
// (not a strict enum, so the admin can type a custom value if needed).
export const TEAM_DEPARTMENT_SUGGESTIONS = [
  "Direction",
  "Rédaction",
  "Management & scouting",
  "Production vidéo",
  "Technique",
] as const;

export const POSITION_LABELS: Record<string, string> = {
  GARDIEN: "Gardien",
  DEFENSEUR_CENTRAL: "Défenseur central",
  LATERAL_DROIT: "Latéral droit",
  LATERAL_GAUCHE: "Latéral gauche",
  MILIEU_DEFENSIF: "Milieu défensif",
  MILIEU_CENTRAL: "Milieu central",
  MILIEU_OFFENSIF: "Milieu offensif",
  AILIER_DROIT: "Ailier droit",
  AILIER_GAUCHE: "Ailier gauche",
  AVANT_CENTRE: "Avant-centre",
};

export const POSITION_ROLE_DESCRIPTIONS: Record<string, string> = {
  GARDIEN:
    "Dernier rempart de l'équipe, il organise la défense, maîtrise le jeu aérien et participe de plus en plus à la relance au pied.",
  DEFENSEUR_CENTRAL:
    "Pilier de l'axe défensif, il gagne les duels, couvre la profondeur et lance les premières phases de construction.",
  LATERAL_DROIT:
    "Il tient le couloir droit face aux ailiers adverses et apporte le surnombre offensif par ses montées et ses centres.",
  LATERAL_GAUCHE:
    "Il tient le couloir gauche face aux ailiers adverses et apporte le surnombre offensif par ses montées et ses centres.",
  MILIEU_DEFENSIF:
    "Sentinelle devant la défense, il récupère les ballons, protège l'axe et oriente le jeu vers l'avant.",
  MILIEU_CENTRAL:
    "Relayeur entre les lignes, il assure la circulation du ballon, le volume de jeu et l'équilibre de l'équipe.",
  MILIEU_OFFENSIF:
    "Créateur derrière les attaquants, il trouve les espaces entre les lignes et délivre les dernières passes.",
  AILIER_DROIT:
    "Joueur de couloir offensif, il provoque en un-contre-un, élimine et crée le danger par ses centres ou ses repiquages.",
  AILIER_GAUCHE:
    "Joueur de couloir offensif, il provoque en un-contre-un, élimine et crée le danger par ses centres ou ses repiquages.",
  AVANT_CENTRE:
    "Point d'appui de l'attaque, il fixe la défense, attaque la profondeur et a la responsabilité de conclure les actions.",
};

export const STRONG_FOOT_LABELS: Record<string, string> = {
  DROIT: "Droit",
  GAUCHE: "Gauche",
  AMBIDEXTRE: "Ambidextre",
};

export const AFRICAN_COUNTRIES = [
  "Sénégal",
  "Mali",
  "Guinée",
  "Côte d'Ivoire",
  "Maroc",
  "Algérie",
  "Cameroun",
  "Nigeria",
  "Ghana",
  "Afrique du Sud",
] as const;

// Full country list for form dropdowns (nationality, country of residence), African
// nations first since this is the platform's primary audience.
export const COUNTRIES = [
  "Sénégal",
  "Mali",
  "Guinée",
  "Côte d'Ivoire",
  "Maroc",
  "Algérie",
  "Tunisie",
  "Cameroun",
  "Nigeria",
  "Ghana",
  "Afrique du Sud",
  "Burkina Faso",
  "Bénin",
  "Togo",
  "Niger",
  "Guinée-Bissau",
  "Guinée équatoriale",
  "Gambie",
  "Mauritanie",
  "Cap-Vert",
  "Sierra Leone",
  "Liberia",
  "République démocratique du Congo",
  "Congo",
  "Gabon",
  "Tchad",
  "République centrafricaine",
  "Égypte",
  "Libye",
  "Kenya",
  "Éthiopie",
  "Angola",
  "Zambie",
  "Zimbabwe",
  "Mozambique",
  "Rwanda",
  "Burundi",
  "Ouganda",
  "Tanzanie",
  "Madagascar",
  "Comores",
  "Djibouti",
  "Érythrée",
  "Somalie",
  "Soudan",
  "Soudan du Sud",
  "Namibie",
  "Botswana",
  "Lesotho",
  "Eswatini",
  "Malawi",
  "France",
  "Belgique",
  "Espagne",
  "Portugal",
  "Italie",
  "Allemagne",
  "Pays-Bas",
  "Royaume-Uni",
  "États-Unis",
  "Canada",
  "Brésil",
  "Autre",
] as const;

export const INTERNATIONAL_COMPETITIONS = [
  "Premier League",
  "Liga",
  "Ligue 1",
  "Serie A",
  "Bundesliga",
  "Ligue des champions",
  "Europa League",
  "Coupe du monde",
] as const;

/** The polls entry only exists in menus while at least one poll is public. */
export const POLLS_LINK = { href: "/sondages", label: "Sondages" } as const;

/** Inserts the polls link just before "Contact" when there is something to vote on. */
export function withPollsLink<T>(links: readonly T[], hasPolls: boolean, link: T): T[] {
  if (!hasPolls) return [...links];
  const index = links.findIndex((item) => (item as { href?: string }).href === "/contact");
  const copy = [...links];
  copy.splice(index === -1 ? copy.length : index, 0, link);
  return copy;
}

/** Starting event categories (the live list is the `event_categories` table, edited in the back-office). */
export const DEFAULT_EVENT_CATEGORIES = [
  { slug: "DETECTION", label: "Détection", locked: false },
  { slug: "TOURNOI", label: "Tournoi", locked: false },
  { slug: "MASTERCLASS", label: "Masterclass", locked: false },
] as const;
