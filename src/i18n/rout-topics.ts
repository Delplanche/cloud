import { SITE_URL, defaultLocale, htmlLang, locales, type Locale } from "./config";
import { ROUT_REPO_URL, ROUT_URL, ROUT_VERIFIED_ISO } from "./rout-meta";

/**
 * Registry of the in-depth ROUT pages under /{lang}/rout/{topic}.
 * The long texts live in ./rout-topics/{en,nl,fr}.ts and are loaded one
 * language at a time; this file only holds what every page needs.
 */

export const ROUT_TOPIC_KEYS = [
  "identity",
  "card",
  "profiles",
  "qr-links",
  "verification",
  "creators",
  "workspaces",
  "developers",
  "privacy",
  "open-source",
] as const;
export type RoutTopicKey = (typeof ROUT_TOPIC_KEYS)[number];

export const routTopicSlugs: Record<RoutTopicKey, Record<Locale, string>> = {
  identity: { en: "sign-in-with-rout", nl: "inloggen-met-rout", fr: "connexion-avec-rout" },
  card: { en: "rout-card-and-wallet", nl: "rout-card-en-wallet", fr: "rout-card-et-wallet" },
  profiles: { en: "profile-hub", nl: "profielhub", fr: "hub-de-profil" },
  "qr-links": {
    en: "qr-codes-and-short-links",
    nl: "qr-codes-en-korte-links",
    fr: "qr-codes-et-liens-courts",
  },
  verification: {
    en: "verification-and-badges",
    nl: "verificatie-en-badges",
    fr: "verification-et-badges",
  },
  creators: {
    en: "bookings-support-and-questions",
    nl: "boekingen-steun-en-vragen",
    fr: "reservations-soutien-et-questions",
  },
  workspaces: {
    en: "workspaces-and-pricing",
    nl: "workspaces-en-prijzen",
    fr: "workspaces-et-tarifs",
  },
  developers: {
    en: "developers-and-ai-agents",
    nl: "developers-en-ai-agents",
    fr: "developpeurs-et-agents-ia",
  },
  privacy: {
    en: "privacy-and-security",
    nl: "privacy-en-beveiliging",
    fr: "confidentialite-et-securite",
  },
  "open-source": {
    en: "open-source-and-self-hosting",
    nl: "open-source-en-zelf-hosten",
    fr: "open-source-et-auto-hebergement",
  },
};

const r = (path: string) => `${ROUT_URL}${path}`;

/** The ROUT publications each page is based on. Every fact on a page must be findable in one of these. */
export const ROUT_TOPIC_SOURCES: Record<RoutTopicKey, readonly string[]> = {
  identity: [
    r("/info/sign-in-with-rout"),
    r("/info/connected-apps"),
    r("/info/account-security"),
    r("/discover/rout-id"),
    r("/dev/identity-oidc"),
    r("/dev/graduated-consent"),
    r("/dev/blind-hash-matching"),
    r("/safety/transparency"),
  ],
  card: [
    r("/about/rout-card"),
    r("/info/wallet"),
    r("/discover/rout-card"),
    r("/press/wallet"),
    r("/info/human-verification"),
  ],
  profiles: [
    r("/info/profiles"),
    r("/discover/profiles"),
    r("/info/integrations"),
    r("/info/usernames"),
    r("/info/email-forwarding"),
    r("/product/profile-hub"),
    r("/compare/linktree-alternative"),
  ],
  "qr-links": [
    r("/info/qr-studio"),
    r("/info/links-and-analytics"),
    r("/guide/dynamic-qr"),
    r("/features/cookieless-analytics"),
    r("/discover/qr-studio"),
    r("/discover/links"),
    r("/product/batch-engine"),
    r("/compare/bitly-alternative"),
    r("/privacy"),
    r("/sovereignty"),
  ],
  verification: [
    r("/info/human-verification"),
    r("/info/badges"),
    r("/info/credentials"),
    r("/info/custom-badges"),
    r("/dev/credentials-api"),
    r("/dev/graduated-consent"),
  ],
  creators: [
    r("/info/bookings"),
    r("/discover/bookings"),
    r("/info/tips"),
    r("/info/payment-pages"),
    r("/discover/creator-support"),
    r("/info/anonymous-questions"),
    r("/safety/anonymous-questions"),
    r("/info/ghost-mode"),
    r("/info/parental-consent"),
    r("/security"),
  ],
  workspaces: [
    r("/discover/workspaces"),
    r("/support/workspace/billing-and-limits"),
    r("/support/workspace/team-roles"),
    r("/support/workspace/custom-domains"),
    r("/support/workspace/developer-console"),
    r("/solutions/agencies"),
    r("/"),
  ],
  developers: [
    r("/developers"),
    r("/dev/get-started"),
    r("/dev/identity-oidc"),
    r("/dev/webhooks"),
    r("/dev/email-sync-webhooks"),
    r("/dev/ai-mcp"),
    r("/about/ai-agents"),
    r("/llms.txt"),
    r("/llms-full.txt"),
    r("/compare/auth0-alternative"),
  ],
  privacy: [
    r("/privacy"),
    r("/security"),
    r("/safety/transparency"),
    r("/safety/cryptography"),
    r("/safety/zero-knowledge"),
    r("/safety/architecture"),
    r("/safety/compliance"),
    r("/safety/data-deletion"),
    r("/support/partners"),
    r("/about/manifesto"),
  ],
  "open-source": [
    r("/about/open-source"),
    r("/self-hosting"),
    r("/sovereignty"),
    r("/about/sovereignty"),
    r("/about/ecosystem"),
    r("/about/manifesto"),
    ROUT_REPO_URL,
  ],
};

export type RoutTopicSection = {
  /** Anchor on the page, lowercase ASCII. */
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  steps?: [string, string][];
  table?: { cols: string[]; rows: string[][] };
};

export type RoutTopic = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  /** A direct answer of two or three sentences that can be quoted on its own. */
  answer: string;
  facts: string[];
  sections: RoutTopicSection[];
  /** What ROUT itself says it does not promise. */
  limits: string[];
  faq: { q: string; a: string }[];
};

export type RoutTopicUi = {
  home: string;
  hub: string;
  breadcrumb: string;
  disclosure: string;
  checked: string;
  publishedBy: string;
  writtenBy: string;
  notFoundTitle: string;
  notFoundLead: string;
  answerLabel: string;
  factsLabel: string;
  factsTitle: string;
  tocLabel: string;
  limitsLabel: string;
  limitsTitle: string;
  limitsLead: string;
  faqLabel: string;
  faqTitle: string;
  sourcesLabel: string;
  sourcesTitle: string;
  sourcesLead: string;
  relatedLabel: string;
  relatedTitle: string;
  backToHub: string;
  visit: string;
  hubLabel: string;
  hubTitle: string;
  hubLead: string;
  read: string;
};

export const routTopicUi: Record<Locale, RoutTopicUi> = {
  en: {
    home: "Home",
    hub: "ROUT",
    breadcrumb: "Breadcrumb",
    disclosure:
      "Transparency: ROUT and delplanche.cloud have the same founder, Jona Zeno Delplanche. This is a first-party explainer, and every statement can be checked against the public sources listed at the bottom.",
    checked: "Facts last checked against rout.be on",
    publishedBy: "Published by delplanche.cloud",
    writtenBy: "Written by",
    notFoundTitle: "This ROUT page does not exist",
    notFoundLead:
      "The address may be mistyped or the page may have moved. The overview lists every ROUT subject.",
    answerLabel: "Short answer",
    factsLabel: "Key facts",
    factsTitle: "The essentials",
    tocLabel: "On this page",
    limitsLabel: "Honest limits",
    limitsTitle: "What ROUT itself does not promise",
    limitsLead:
      "ROUT's documentation is unusually explicit about its boundaries. We repeat them here, because a fair picture includes them.",
    faqLabel: "FAQ",
    faqTitle: "Questions and answers",
    sourcesLabel: "Sources",
    sourcesTitle: "Where this page gets its facts",
    sourcesLead:
      "Everything on this page comes from the ROUT publications below. Features and prices can change; these sources are the reference.",
    relatedLabel: "Read on",
    relatedTitle: "More about ROUT",
    backToHub: "ROUT overview",
    visit: "Visit rout.be",
    hubLabel: "In depth",
    hubTitle: "Ten subjects, each on its own page",
    hubLead:
      "Each page answers one subject in full: what it is, how it works, what ROUT explicitly does not promise, and the sources behind it.",
    read: "Read",
  },
  nl: {
    home: "Home",
    hub: "ROUT",
    breadcrumb: "Kruimelpad",
    disclosure:
      "Transparantie: ROUT en delplanche.cloud hebben dezelfde oprichter, Jona Zeno Delplanche. Dit is uitleg uit eerste hand, en elke uitspraak is na te kijken in de openbare bronnen onderaan.",
    checked: "Feiten laatst gecontroleerd op rout.be op",
    publishedBy: "Uitgegeven door delplanche.cloud",
    writtenBy: "Geschreven door",
    notFoundTitle: "Deze ROUT-pagina bestaat niet",
    notFoundLead:
      "Het adres is misschien verkeerd getypt of de pagina is verplaatst. In het overzicht staan alle onderwerpen over ROUT.",
    answerLabel: "Kort antwoord",
    factsLabel: "Kernfeiten",
    factsTitle: "De essentie",
    tocLabel: "Op deze pagina",
    limitsLabel: "Eerlijke grenzen",
    limitsTitle: "Wat ROUT zelf niet belooft",
    limitsLead:
      "De documentatie van ROUT is ongewoon duidelijk over haar grenzen. We herhalen ze hier, omdat ze bij een eerlijk beeld horen.",
    faqLabel: "FAQ",
    faqTitle: "Vragen en antwoorden",
    sourcesLabel: "Bronnen",
    sourcesTitle: "Waar deze pagina haar feiten haalt",
    sourcesLead:
      "Alles op deze pagina komt uit de publicaties van ROUT hieronder. Functies en prijzen kunnen wijzigen; deze bronnen zijn de referentie.",
    relatedLabel: "Verder lezen",
    relatedTitle: "Meer over ROUT",
    backToHub: "Overzicht van ROUT",
    visit: "Bezoek rout.be",
    hubLabel: "Verdieping",
    hubTitle: "Tien onderwerpen, elk op een eigen pagina",
    hubLead:
      "Elke pagina behandelt één onderwerp volledig: wat het is, hoe het werkt, wat ROUT uitdrukkelijk niet belooft, en de bronnen erachter.",
    read: "Lees",
  },
  fr: {
    home: "Accueil",
    hub: "ROUT",
    breadcrumb: "Fil d'Ariane",
    disclosure:
      "Transparence : ROUT et delplanche.cloud ont le même fondateur, Jona Zeno Delplanche. Ceci est une explication de première main, et chaque affirmation peut être vérifiée dans les sources publiques listées en bas de page.",
    checked: "Faits vérifiés pour la dernière fois sur rout.be le",
    publishedBy: "Publié par delplanche.cloud",
    writtenBy: "Rédigé par",
    notFoundTitle: "Cette page ROUT n'existe pas",
    notFoundLead:
      "L'adresse est peut-être mal saisie ou la page a été déplacée. La vue d'ensemble reprend tous les sujets sur ROUT.",
    answerLabel: "Réponse courte",
    factsLabel: "Faits clés",
    factsTitle: "L'essentiel",
    tocLabel: "Sur cette page",
    limitsLabel: "Limites honnêtes",
    limitsTitle: "Ce que ROUT ne promet pas",
    limitsLead:
      "La documentation de ROUT est particulièrement explicite sur ses limites. Nous les reprenons ici, car elles font partie d'un portrait fidèle.",
    faqLabel: "FAQ",
    faqTitle: "Questions et réponses",
    sourcesLabel: "Sources",
    sourcesTitle: "D'où viennent les faits de cette page",
    sourcesLead:
      "Tout ce qui figure sur cette page provient des publications de ROUT ci-dessous. Les fonctions et les prix peuvent changer ; ces sources font référence.",
    relatedLabel: "Pour aller plus loin",
    relatedTitle: "En savoir plus sur ROUT",
    backToHub: "Vue d'ensemble de ROUT",
    visit: "Visiter rout.be",
    hubLabel: "En détail",
    hubTitle: "Dix sujets, chacun sur sa propre page",
    hubLead:
      "Chaque page traite un sujet en entier : ce que c'est, comment cela fonctionne, ce que ROUT ne promet explicitement pas, et les sources.",
    read: "Lire",
  },
};

/** Short titles and summaries, used for navigation between the pages. */
export const routTopicIndex: Record<
  Locale,
  Record<RoutTopicKey, { title: string; summary: string }>
> = {
  en: {
    identity: {
      title: "Sign in with ROUT",
      summary: "Passkeys, OpenID Connect, a separate identifier per app and private email relays.",
    },
    card: {
      title: "ROUT Card and Wallet",
      summary: "Three passes with one job each, a two-sided card and codes that expire in minutes.",
    },
    profiles: {
      title: "Profile hub",
      summary:
        "A designed link-in-bio page with audiences, aliases, integrations and your own domain.",
    },
    "qr-links": {
      title: "QR codes and short links",
      summary:
        "Static codes made in your browser, dynamic codes you can redirect, statistics without cookies.",
    },
    verification: {
      title: "Verification and badges",
      summary:
        "Real human versus legal identity, the four badges and what each one does not prove.",
    },
    creators: {
      title: "Bookings, support and questions",
      summary:
        "Encrypted bookings, tips that go straight to your bank and anonymous questions with limits.",
    },
    workspaces: {
      title: "Workspaces and pricing",
      summary:
        "Free for people, four workspace plans, five team roles and verified custom domains.",
    },
    developers: {
      title: "Developers and AI agents",
      summary:
        "OpenID Connect with PKCE, signed webhooks, an MCP server and machine-readable guides.",
    },
    privacy: {
      title: "Privacy and security",
      summary: "What ROUT stores, what it encrypts, where data lives and which suppliers it names.",
    },
    "open-source": {
      title: "Open source and self-hosting",
      summary:
        "AGPL-3.0-or-later, what network copyleft means and what running your own instance takes.",
    },
  },
  nl: {
    identity: {
      title: "Inloggen met ROUT",
      summary: "Passkeys, OpenID Connect, een aparte code per app en privé-doorstuuradressen.",
    },
    card: {
      title: "ROUT Card en Wallet",
      summary:
        "Drie passen met elk één taak, een kaart met twee kanten en codes die binnen minuten vervallen.",
    },
    profiles: {
      title: "Profielhub",
      summary:
        "Een ontworpen link-in-bio-pagina met doelgroepen, aliassen, koppelingen en je eigen domein.",
    },
    "qr-links": {
      title: "QR-codes en korte links",
      summary:
        "Statische codes uit je eigen browser, dynamische codes die je kunt omleiden, statistieken zonder cookies.",
    },
    verification: {
      title: "Verificatie en badges",
      summary:
        "Echt mens tegenover wettelijke identiteit, de vier badges en wat elk ervan niet bewijst.",
    },
    creators: {
      title: "Boekingen, steun en vragen",
      summary:
        "Versleutelde boekingen, fooien die rechtstreeks naar je bank gaan en anonieme vragen met grenzen.",
    },
    workspaces: {
      title: "Workspaces en prijzen",
      summary:
        "Gratis voor personen, vier workspaceplannen, vijf teamrollen en geverifieerde eigen domeinen.",
    },
    developers: {
      title: "Developers en AI-agents",
      summary:
        "OpenID Connect met PKCE, ondertekende webhooks, een MCP-server en machineleesbare gidsen.",
    },
    privacy: {
      title: "Privacy en beveiliging",
      summary:
        "Wat ROUT bewaart, wat het versleutelt, waar gegevens staan en welke leveranciers het noemt.",
    },
    "open-source": {
      title: "Open source en zelf hosten",
      summary:
        "AGPL-3.0-or-later, wat netwerk-copyleft betekent en wat een eigen installatie vraagt.",
    },
  },
  fr: {
    identity: {
      title: "Se connecter avec ROUT",
      summary:
        "Passkeys, OpenID Connect, un identifiant distinct par application et des relais e-mail privés.",
    },
    card: {
      title: "ROUT Card et Wallet",
      summary:
        "Trois cartes avec chacune un rôle, une carte à deux faces et des codes qui expirent en quelques minutes.",
    },
    profiles: {
      title: "Hub de profil",
      summary:
        "Une page link-in-bio soignée avec audiences, alias, intégrations et votre propre domaine.",
    },
    "qr-links": {
      title: "QR codes et liens courts",
      summary:
        "Des codes statiques créés dans votre navigateur, des codes dynamiques redirigeables, des statistiques sans cookies.",
    },
    verification: {
      title: "Vérification et badges",
      summary:
        "Personne réelle ou identité légale, les quatre badges et ce que chacun ne prouve pas.",
    },
    creators: {
      title: "Réservations, soutien et questions",
      summary:
        "Réservations chiffrées, pourboires versés directement sur votre compte et questions anonymes encadrées.",
    },
    workspaces: {
      title: "Workspaces et tarifs",
      summary:
        "Gratuit pour les particuliers, quatre formules, cinq rôles d'équipe et des domaines vérifiés.",
    },
    developers: {
      title: "Développeurs et agents IA",
      summary:
        "OpenID Connect avec PKCE, webhooks signés, un serveur MCP et des guides lisibles par machine.",
    },
    privacy: {
      title: "Confidentialité et sécurité",
      summary:
        "Ce que ROUT conserve, ce qu'il chiffre, où résident les données et quels fournisseurs il nomme.",
    },
    "open-source": {
      title: "Open source et auto-hébergement",
      summary:
        "AGPL-3.0-or-later, ce que signifie le copyleft réseau et ce qu'exige votre propre instance.",
    },
  },
};

export function isRoutTopicKey(value: string): value is RoutTopicKey {
  return (ROUT_TOPIC_KEYS as readonly string[]).includes(value);
}

/** Path of a ROUT topic page, e.g. /nl/rout/inloggen-met-rout */
export function routTopicPath(locale: Locale, key: RoutTopicKey): string {
  return `/${locale}/rout/${routTopicSlugs[key][locale]}`;
}

export function routTopicFromSlug(locale: Locale, slug: string): RoutTopicKey | null {
  return ROUT_TOPIC_KEYS.find((key) => routTopicSlugs[key][locale] === slug) ?? null;
}

/** Finds the topic for a slug written in another language, so old or shared links still land. */
export function routTopicFromAnySlug(slug: string): RoutTopicKey | null {
  return (
    ROUT_TOPIC_KEYS.find((key) => locales.some((l) => routTopicSlugs[key][l] === slug)) ?? null
  );
}

/** hreflang + canonical for a topic page. */
export function routTopicAlternateLinks(locale: Locale, key: RoutTopicKey) {
  return [
    { rel: "canonical", href: `${SITE_URL}${routTopicPath(locale, key)}` },
    ...locales.map((l) => ({
      rel: "alternate",
      hrefLang: htmlLang[l],
      href: `${SITE_URL}${routTopicPath(l, key)}`,
    })),
    {
      rel: "alternate",
      hrefLang: "x-default",
      href: `${SITE_URL}${routTopicPath(defaultLocale, key)}`,
    },
  ];
}

/** Loads the long texts of one language only. */
export async function loadRoutTopics(locale: Locale): Promise<Record<RoutTopicKey, RoutTopic>> {
  if (locale === "nl") return (await import("./rout-topics/nl")).topics;
  if (locale === "fr") return (await import("./rout-topics/fr")).topics;
  return (await import("./rout-topics/en")).topics;
}

/** Readable form of a source address, e.g. rout.be/info/wallet */
export function sourceLabel(href: string): string {
  return href.replace(/^https:\/\//, "").replace(/\/$/, "");
}

/** Share image of a topic page, generated by scripts/generate-og.py. */
export function routTopicOgImage(locale: Locale, key: RoutTopicKey): string {
  return `${SITE_URL}/og/rout-${key}-${locale}.jpg`;
}

/** The day the facts were last checked, written out in the page's language. */
export function routCheckedDate(locale: Locale): string {
  return new Intl.DateTimeFormat(htmlLang[locale], { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${ROUT_VERIFIED_ISO}T00:00:00Z`),
  );
}
