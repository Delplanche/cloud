import type { Locale } from "./config";

/** Downloads in public/brand, all written by scripts/generate-brand.py. */
export const PRESS_KIT_PATH = "/brand/delplanche-cloud-brand-kit.zip";

export const PRESS_ASSETS = [
  { key: "logoDark", file: "delplanche-cloud-logo-dark", mark: "logo", ink: "dark" },
  { key: "logoLight", file: "delplanche-cloud-logo-light", mark: "logo", ink: "light" },
  { key: "monogramDark", file: "delplanche-cloud-monogram-dark", mark: "monogram", ink: "dark" },
  { key: "monogramLight", file: "delplanche-cloud-monogram-light", mark: "monogram", ink: "light" },
] as const;
export type PressAssetKey = (typeof PRESS_ASSETS)[number]["key"];

/** Brand colours: keep in step with the tokens in src/styles.css (a test checks this). */
export const PRESS_COLOURS = [
  { key: "ebony", hex: "#1C1D1F", token: "--ebony" },
  { key: "canvas", hex: "#F5F3EF", token: "--canvas" },
  { key: "terracotta", hex: "#C26D52", token: "--terracotta" },
  { key: "moss", hex: "#2A4736", token: "--moss" },
] as const;
export type PressColourKey = (typeof PRESS_COLOURS)[number]["key"];

export const PRESS_EMAIL = "core@delplanche.cloud";

type Rows = [string, string][];

export type PressDict = {
  metaTitle: string;
  metaDescription: string;
  footerLabel: string;
  index: string;
  title: string;
  lead: string;
  downloads: {
    index: string;
    title: string;
    lead: string;
    kitLabel: string;
    kitNote: string;
    /** "{name}" and "{format}" are filled in. */
    downloadAria: string;
    assets: Record<PressAssetKey, { name: string; note: string }>;
  };
  naming: {
    index: string;
    title: string;
    lead: string;
    rows: Rows;
    shortLabel: string;
    short: string;
    longLabel: string;
    long: string;
  };
  copy: { idle: string; done: string; failed: string };
  facts: { index: string; title: string; rows: Rows };
  colours: {
    index: string;
    title: string;
    lead: string;
    items: Record<PressColourKey, { name: string; use: string }>;
  };
  type: { index: string; title: string; lead: string; rows: Rows };
  rules: {
    index: string;
    title: string;
    doTitle: string;
    dos: string[];
    dontTitle: string;
    donts: string[];
  };
  contact: { index: string; title: string; body: string; contactLabel: string };
};

const en: PressDict = {
  metaTitle: "Press & Brand Kit — delplanche.cloud",
  metaDescription:
    "Download the delplanche.cloud logo as SVG or PNG, with the brand colours, typefaces, a ready-to-quote description and the rules for using the mark.",
  footerLabel: "Press & brand",
  index: "Press / Brand kit",
  title: "Press & brand kit",
  lead: "Everything you need to write about delplanche.cloud or show its logo: the mark in vector and high-resolution form, the colours, the typefaces, the facts and a description you can quote.",
  downloads: {
    index: "A / Logo",
    title: "Download the logo",
    lead: "The logo is drawn as pure geometry: straight lines, circular arcs and letter outlines. The versions below are the same shapes this site shows in its header, so they stay sharp at any size.",
    kitLabel: "Download the full kit (.zip)",
    kitNote:
      "Both marks, both colourways, as SVG and transparent PNG, with a short text file of the rules.",
    downloadAria: "Download {name} as {format}",
    assets: {
      logoDark: { name: "Full logo, dark", note: "For light backgrounds. First choice." },
      logoLight: { name: "Full logo, light", note: "For dark backgrounds and photographs." },
      monogramDark: { name: "Monogram, dark", note: "For square or very small placements." },
      monogramLight: { name: "Monogram, light", note: "The same mark for dark backgrounds." },
    },
  },
  naming: {
    index: "B / Name",
    title: "The name and how to describe it",
    lead: "Short texts you may copy as they are.",
    rows: [
      ["Written as", "delplanche.cloud: always lowercase, always with the dot."],
      ["Not", "Delplanche Cloud, DelplancheCloud, delplanche cloud."],
      ["In speech", "“Delplanche dot cloud”."],
      ["At the start of a sentence", "Keep the lowercase d, or rephrase the sentence."],
    ],
    shortLabel: "In one sentence",
    short:
      "delplanche.cloud is an infrastructure desk for sovereign Swiss cloud: curated hosting, VPS and kSuite, published in English, Dutch and French.",
    longLabel: "In one paragraph",
    long: "delplanche.cloud is an infrastructure desk for sovereign Swiss cloud, run from Brussels by Jona Zeno Delplanche. It documents and curates hosting, VPS and kSuite on the hydro-powered Swiss infrastructure of Infomaniak, under Swiss data-protection law (FADP). The site is published in English, Dutch and French, sets no tracking cookies and loads no third-party analytics. It is run by one accountable person, with no agency in between, and it discloses its affiliate links openly.",
  },
  copy: { idle: "Copy", done: "Copied", failed: "Copy failed" },
  facts: {
    index: "C / Facts",
    title: "Facts at a glance",
    rows: [
      ["Name", "delplanche.cloud"],
      ["What it is", "An infrastructure desk for sovereign Swiss cloud: hosting, VPS and kSuite."],
      ["Publisher", "Jona Zeno Delplanche (J.Z.D.), trading as Delplanche"],
      ["Based in", "Brussels, Belgium"],
      ["Infrastructure partner", "Infomaniak Network SA, Geneva, Switzerland"],
      ["Languages", "English, Dutch and French"],
      ["Sister project", "ROUT (rout.be), by the same founder"],
      ["Press contact", PRESS_EMAIL],
    ],
  },
  colours: {
    index: "D / Colour",
    title: "Four colours",
    lead: "Ebony and Canvas carry almost everything. Terracotta and Moss are accents and are used sparingly.",
    items: {
      ebony: { name: "Ebony", use: "Logo ink and text." },
      canvas: { name: "Canvas", use: "Background, and logo ink on dark surfaces." },
      terracotta: { name: "Terracotta", use: "The two strokes in the logo; small accents." },
      moss: { name: "Moss", use: "Links, focus rings and confirmations." },
    },
  },
  type: {
    index: "E / Type",
    title: "Typefaces",
    lead: "All four are open-source typefaces under the SIL Open Font License, served from this site itself.",
    rows: [
      ["Inter", "The logo (bold wordmark, medium tagline) and body text."],
      ["Instrument Serif", "Headlines."],
      ["JetBrains Mono", "Labels, indexes and technical values."],
      ["Caveat", "Handwritten margin notes, used rarely."],
    ],
  },
  rules: {
    index: "F / Use",
    title: "Using the logo",
    doTitle: "Do",
    dos: [
      "Use the files from this page, unchanged.",
      "Keep clear space around the logo at least as wide as one stroke of the monogram.",
      "Use the dark version on light backgrounds and the light version on dark ones.",
      "Keep the full logo at least 120 px or 30 mm wide, and the monogram at least 16 px or 5 mm.",
    ],
    dontTitle: "Don't",
    donts: [
      "Stretch, rotate, outline or recolour it, or add shadows and effects.",
      "Retype the name in another typeface next to the monogram.",
      "Place it on a busy photograph without enough contrast.",
      "Use it in a way that suggests a partnership or endorsement that does not exist.",
    ],
  },
  contact: {
    index: "G / Contact",
    title: "Press questions",
    body: "Questions, interview requests or a format that is missing here: write to the address below. You get an answer from the founder, not from an agency.",
    contactLabel: "Open the contact page",
  },
};

const nl: PressDict = {
  metaTitle: "Pers & merkkit — delplanche.cloud",
  metaDescription:
    "Download het logo van delplanche.cloud als SVG of PNG, met de merkkleuren, lettertypes, een citeerbare omschrijving en de regels voor het gebruik.",
  footerLabel: "Pers & merk",
  index: "Pers / Merkkit",
  title: "Pers & merkkit",
  lead: "Alles wat je nodig hebt om over delplanche.cloud te schrijven of het logo te tonen: het beeldmerk als vector en in hoge resolutie, de kleuren, de lettertypes, de feiten en een omschrijving die je mag overnemen.",
  downloads: {
    index: "A / Logo",
    title: "Download het logo",
    lead: "Het logo is getekend als zuivere geometrie: rechte lijnen, cirkelbogen en lettercontouren. De versies hieronder zijn dezelfde vormen die deze site in de kop toont, dus ze blijven op elke grootte scherp.",
    kitLabel: "Download de volledige kit (.zip)",
    kitNote:
      "Beide merken, in beide kleurstellingen, als SVG en transparante PNG, met een kort tekstbestand met de regels.",
    downloadAria: "Download {name} als {format}",
    assets: {
      logoDark: { name: "Volledig logo, donker", note: "Voor lichte achtergronden. Eerste keuze." },
      logoLight: { name: "Volledig logo, licht", note: "Voor donkere achtergronden en foto's." },
      monogramDark: { name: "Monogram, donker", note: "Voor vierkante of heel kleine plaatsen." },
      monogramLight: {
        name: "Monogram, licht",
        note: "Hetzelfde merk voor donkere achtergronden.",
      },
    },
  },
  naming: {
    index: "B / Naam",
    title: "De naam en hoe je die omschrijft",
    lead: "Korte teksten die je letterlijk mag overnemen.",
    rows: [
      ["Schrijfwijze", "delplanche.cloud: altijd in kleine letters, altijd met de punt."],
      ["Niet", "Delplanche Cloud, DelplancheCloud, delplanche cloud."],
      ["Uitgesproken", "“Delplanche punt cloud”."],
      ["Aan het begin van een zin", "Behoud de kleine d, of herschrijf de zin."],
    ],
    shortLabel: "In één zin",
    short:
      "delplanche.cloud is een infrastructuurdesk voor soevereine Zwitserse cloud: geselecteerde hosting, VPS en kSuite, gepubliceerd in het Engels, Nederlands en Frans.",
    longLabel: "In één alinea",
    long: "delplanche.cloud is een infrastructuurdesk voor soevereine Zwitserse cloud, vanuit Brussel gerund door Jona Zeno Delplanche. De site documenteert en selecteert hosting, VPS en kSuite op de Zwitserse infrastructuur van Infomaniak, die op waterkracht draait, onder de Zwitserse wet op gegevensbescherming (FADP). De site verschijnt in het Engels, Nederlands en Frans, plaatst geen trackingcookies en laadt geen analytics van derden. Eén verantwoordelijke persoon runt de site, zonder bureau ertussen, en affiliatelinks worden openlijk vermeld.",
  },
  copy: { idle: "Kopieer", done: "Gekopieerd", failed: "Kopiëren mislukt" },
  facts: {
    index: "C / Feiten",
    title: "De feiten op een rij",
    rows: [
      ["Naam", "delplanche.cloud"],
      [
        "Wat het is",
        "Een infrastructuurdesk voor soevereine Zwitserse cloud: hosting, VPS en kSuite.",
      ],
      ["Uitgever", "Jona Zeno Delplanche (J.Z.D.), handelend als Delplanche"],
      ["Gevestigd in", "Brussel, België"],
      ["Infrastructuurpartner", "Infomaniak Network SA, Genève, Zwitserland"],
      ["Talen", "Engels, Nederlands en Frans"],
      ["Zusterproject", "ROUT (rout.be), van dezelfde oprichter"],
      ["Perscontact", PRESS_EMAIL],
    ],
  },
  colours: {
    index: "D / Kleur",
    title: "Vier kleuren",
    lead: "Ebony en Canvas dragen bijna alles. Terracotta en Moss zijn accenten en worden spaarzaam gebruikt.",
    items: {
      ebony: { name: "Ebony", use: "Inkt van het logo en tekst." },
      canvas: { name: "Canvas", use: "Achtergrond, en logo-inkt op donkere vlakken." },
      terracotta: { name: "Terracotta", use: "De twee streepjes in het logo; kleine accenten." },
      moss: { name: "Moss", use: "Links, focusranden en bevestigingen." },
    },
  },
  type: {
    index: "E / Letters",
    title: "Lettertypes",
    lead: "Alle vier zijn opensource-lettertypes onder de SIL Open Font License, en worden vanaf deze site zelf geladen.",
    rows: [
      ["Inter", "Het logo (vet woordmerk, medium ondertitel) en lopende tekst."],
      ["Instrument Serif", "Koppen."],
      ["JetBrains Mono", "Labels, nummering en technische waarden."],
      ["Caveat", "Handgeschreven kanttekeningen, zelden gebruikt."],
    ],
  },
  rules: {
    index: "F / Gebruik",
    title: "Het logo gebruiken",
    doTitle: "Wel",
    dos: [
      "Gebruik de bestanden van deze pagina, ongewijzigd.",
      "Laat rond het logo minstens één streepdikte van het monogram vrij.",
      "Gebruik de donkere versie op lichte achtergronden en de lichte versie op donkere.",
      "Houd het volledige logo minstens 120 px of 30 mm breed, en het monogram minstens 16 px of 5 mm.",
    ],
    dontTitle: "Niet",
    donts: [
      "Uitrekken, draaien, omlijnen of anders kleuren, of schaduwen en effecten toevoegen.",
      "De naam in een ander lettertype naast het monogram zetten.",
      "Het op een drukke foto plaatsen zonder voldoende contrast.",
      "Het gebruiken op een manier die een samenwerking of aanbeveling suggereert die er niet is.",
    ],
  },
  contact: {
    index: "G / Contact",
    title: "Persvragen",
    body: "Vragen, een interviewverzoek of een formaat dat hier ontbreekt: schrijf naar het adres hieronder. Je krijgt antwoord van de oprichter, niet van een bureau.",
    contactLabel: "Open de contactpagina",
  },
};

const fr: PressDict = {
  metaTitle: "Presse & kit de marque — delplanche.cloud",
  metaDescription:
    "Téléchargez le logo de delplanche.cloud en SVG ou PNG, avec les couleurs, les polices, une description prête à citer et les règles d'utilisation.",
  footerLabel: "Presse & marque",
  index: "Presse / Kit de marque",
  title: "Presse & kit de marque",
  lead: "Tout ce qu'il faut pour écrire sur delplanche.cloud ou montrer son logo : le logo en vectoriel et en haute résolution, les couleurs, les polices, les faits et une description que vous pouvez reprendre.",
  downloads: {
    index: "A / Logo",
    title: "Télécharger le logo",
    lead: "Le logo est dessiné en géométrie pure : droites, arcs de cercle et contours de lettres. Les versions ci-dessous sont les mêmes formes que celles affichées dans l'en-tête de ce site ; elles restent nettes à toutes les tailles.",
    kitLabel: "Télécharger le kit complet (.zip)",
    kitNote:
      "Les deux marques, dans les deux teintes, en SVG et en PNG transparent, avec un court fichier texte des règles.",
    downloadAria: "Télécharger {name} en {format}",
    assets: {
      logoDark: { name: "Logo complet, foncé", note: "Pour les fonds clairs. Premier choix." },
      logoLight: { name: "Logo complet, clair", note: "Pour les fonds foncés et les photos." },
      monogramDark: { name: "Monogramme, foncé", note: "Pour les formats carrés ou très petits." },
      monogramLight: { name: "Monogramme, clair", note: "La même marque pour les fonds foncés." },
    },
  },
  naming: {
    index: "B / Nom",
    title: "Le nom et comment le décrire",
    lead: "De courts textes que vous pouvez reprendre tels quels.",
    rows: [
      ["Graphie", "delplanche.cloud : toujours en minuscules, toujours avec le point."],
      ["Pas", "Delplanche Cloud, DelplancheCloud, delplanche cloud."],
      ["À l'oral", "« Delplanche point cloud »."],
      ["En début de phrase", "Gardez le d minuscule, ou reformulez la phrase."],
    ],
    shortLabel: "En une phrase",
    short:
      "delplanche.cloud est un bureau d'infrastructure pour le cloud suisse souverain : hébergement, VPS et kSuite sélectionnés, publié en anglais, néerlandais et français.",
    longLabel: "En un paragraphe",
    long: "delplanche.cloud est un bureau d'infrastructure pour le cloud suisse souverain, dirigé depuis Bruxelles par Jona Zeno Delplanche. Il documente et sélectionne l'hébergement, les VPS et kSuite sur l'infrastructure suisse d'Infomaniak, alimentée par l'hydroélectricité, sous la loi suisse sur la protection des données (LPD). Le site est publié en anglais, néerlandais et français, ne dépose aucun cookie de suivi et ne charge aucun outil d'analyse tiers. Une seule personne responsable le gère, sans agence intermédiaire, et ses liens d'affiliation sont déclarés ouvertement.",
  },
  copy: { idle: "Copier", done: "Copié", failed: "Échec de la copie" },
  facts: {
    index: "C / Faits",
    title: "Les faits en bref",
    rows: [
      ["Nom", "delplanche.cloud"],
      [
        "Ce que c'est",
        "Un bureau d'infrastructure pour le cloud suisse souverain : hébergement, VPS et kSuite.",
      ],
      ["Éditeur", "Jona Zeno Delplanche (J.Z.D.), sous le nom Delplanche"],
      ["Établi à", "Bruxelles, Belgique"],
      ["Partenaire d'infrastructure", "Infomaniak Network SA, Genève, Suisse"],
      ["Langues", "Anglais, néerlandais et français"],
      ["Projet frère", "ROUT (rout.be), du même fondateur"],
      ["Contact presse", PRESS_EMAIL],
    ],
  },
  colours: {
    index: "D / Couleur",
    title: "Quatre couleurs",
    lead: "Ebony et Canvas portent presque tout. Terracotta et Moss sont des accents, utilisés avec parcimonie.",
    items: {
      ebony: { name: "Ebony", use: "Encre du logo et texte." },
      canvas: { name: "Canvas", use: "Fond, et encre du logo sur les surfaces foncées." },
      terracotta: { name: "Terracotta", use: "Les deux traits du logo ; petits accents." },
      moss: { name: "Moss", use: "Liens, contours de focus et confirmations." },
    },
  },
  type: {
    index: "E / Typo",
    title: "Polices",
    lead: "Les quatre sont des polices open source sous licence SIL Open Font License, servies par ce site lui-même.",
    rows: [
      ["Inter", "Le logo (nom en gras, sous-titre en medium) et le texte courant."],
      ["Instrument Serif", "Titres."],
      ["JetBrains Mono", "Libellés, numérotation et valeurs techniques."],
      ["Caveat", "Notes manuscrites en marge, rarement utilisées."],
    ],
  },
  rules: {
    index: "F / Usage",
    title: "Utiliser le logo",
    doTitle: "À faire",
    dos: [
      "Utilisez les fichiers de cette page, sans modification.",
      "Laissez autour du logo un espace au moins égal à l'épaisseur d'un trait du monogramme.",
      "Utilisez la version foncée sur fond clair et la version claire sur fond foncé.",
      "Gardez le logo complet à 120 px ou 30 mm de large au minimum, et le monogramme à 16 px ou 5 mm.",
    ],
    dontTitle: "À éviter",
    donts: [
      "L'étirer, le pivoter, le détourer ou le recolorer, ou y ajouter des ombres et des effets.",
      "Réécrire le nom dans une autre police à côté du monogramme.",
      "Le placer sur une photo chargée sans contraste suffisant.",
      "L'utiliser d'une manière qui suggère un partenariat ou une recommandation qui n'existe pas.",
    ],
  },
  contact: {
    index: "G / Contact",
    title: "Questions de presse",
    body: "Une question, une demande d'interview ou un format manquant : écrivez à l'adresse ci-dessous. C'est le fondateur qui vous répond, pas une agence.",
    contactLabel: "Ouvrir la page de contact",
  },
};

export const pressDictionaries: Record<Locale, PressDict> = { en, nl, fr };

export function getPressDict(locale: Locale): PressDict {
  return pressDictionaries[locale];
}
