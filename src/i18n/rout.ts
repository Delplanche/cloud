import type { Locale } from "./config";

/**
 * Content for the dedicated ROUT page. Every statement is taken from what ROUT
 * publishes itself (rout.be and its public repository); the sources are listed
 * on the page. Re-check them before changing a fact here.
 */

export const ROUT_URL = "https://rout.be";
export const ROUT_REPO_URL = "https://github.com/Routbe/routbe-main-website";
export const ROUT_VERIFIED_ISO = "2026-12-09";

/** Identifiers ROUT uses in its own structured data, reused so both sites describe the same entities. */
export const ROUT_ORG_ID = `${ROUT_URL}/#org`;
export const ROUT_FOUNDER_ID = `${ROUT_URL}/#founder`;
export const ROUT_FOUNDER_NAME = "Jona Zeno Delplanche";
export const ROUT_PROFILES = [
  "https://github.com/routbe",
  "https://bsky.app/profile/rout.be",
  "https://mastodon.social/@routbe",
] as const;

export const ROUT_PRODUCTS = [
  { name: "ROUT Profiles", href: `${ROUT_URL}/discover/profiles` },
  { name: "ROUT QR Studio", href: `${ROUT_URL}/discover/qr-studio` },
  { name: "ROUT Links", href: `${ROUT_URL}/discover/links` },
  { name: "ROUT ID", href: `${ROUT_URL}/discover/rout-id` },
  { name: "ROUT Card", href: `${ROUT_URL}/discover/rout-card` },
  { name: "ROUT Support", href: `${ROUT_URL}/discover/creator-support` },
  { name: "ROUT Questions", href: `${ROUT_URL}/discover/questions` },
  { name: "ROUT Workspaces", href: `${ROUT_URL}/discover/workspaces` },
  { name: "ROUT Developers", href: `${ROUT_URL}/discover/developers` },
  { name: "ROUT Bookings", href: `${ROUT_URL}/discover/bookings` },
] as const;

export const ROUT_SOURCES = [
  `${ROUT_URL}/`,
  `${ROUT_URL}/about`,
  `${ROUT_URL}/about/platform`,
  `${ROUT_URL}/about/rout-card`,
  `${ROUT_URL}/security`,
  `${ROUT_URL}/about/open-source`,
  `${ROUT_URL}/self-hosting`,
  `${ROUT_URL}/about/sovereignty`,
  `${ROUT_URL}/about/ecosystem`,
  `${ROUT_URL}/support/partners`,
  `${ROUT_URL}/developers`,
  `${ROUT_URL}/about/ai-agents`,
  `${ROUT_URL}/llms.txt`,
  `${ROUT_URL}/press`,
  `${ROUT_URL}/manifesto`,
  `${ROUT_URL}/terms`,
  `${ROUT_URL}/privacy`,
  ROUT_REPO_URL,
] as const;

type Block = { label: string; title: string; lead?: string };
export type RoutProse = Block & { paragraphs: string[]; bullets?: string[] };

export type RoutDict = {
  metaTitle: string;
  metaDescription: string;
  footerLabel: string;
  index: string;
  title: string;
  lead: string;
  updated: string;
  disclosure: string;
  glance: Block & { rows: [string, string][] };
  what: RoutProse;
  products: Block & { items: string[]; open: string };
  steps: Block & { items: [string, string][] };
  identity: RoutProse;
  card: RoutProse;
  privacy: RoutProse;
  openSource: RoutProse;
  developers: RoutProse;
  suppliers: Block & { cols: [string, string, string]; rows: string[][]; note: string };
  relation: RoutProse;
  compare: RoutProse;
  faq: Block & { items: { q: string; a: string }[] };
  sources: Block & { labels: string[] };
  cta: Block & { primary: string; secondary: string; contact: string };
};

const en: RoutDict = {
  metaTitle: "ROUT (rout.be): sovereign digital identity, explained",
  metaDescription:
    "A source-checked profile of ROUT, the European open-source platform for profile hubs, QR codes, short links, passkey sign-in and the ROUT Card.",
  footerLabel: "About ROUT",
  index: "Profile / ROUT",
  title: "ROUT, the sovereign digital identity",
  lead: "ROUT (rout.be) is a European, open-source platform for digital identity: one place for a profile hub, QR codes and short links, passwordless sign-in and a card in your wallet. This page brings together what ROUT publishes about itself, with a link to every source.",
  updated: "Facts last checked against rout.be on 9 December 2026",
  disclosure: "Transparency: ROUT and delplanche.cloud have the same founder, Jona Zeno Delplanche. This is a first-party profile, and every statement links to a public source you can check.",
  glance: {
    label: "At a glance",
    title: "ROUT in twelve facts",
    rows: [
      ["Name", "ROUT"],
      ["Website", "rout.be"],
      ["Oprichter", "Jona Zeno Delplanche, die ook delplanche.cloud uitgeeft"],
      ["Gevestigd in", "Brussel, België; beheerd door een natuurlijke persoon onder Belgisch recht"],
      ["Founder", "Jona Zeno Delplanche, who also publishes delplanche.cloud"],
      ["Based in", "Brussels, Belgium; operated by a natural person under Belgian law"],
      [
        "What it is",
        "A sovereign digital identity platform: profile hub, QR codes, short links, sign-in provider and wallet card",
      ],
      ["Licence", "Open source under AGPL-3.0-or-later"],
      ["Source code", "github.com/Routbe/routbe-main-website"],
      ["Sign-in", "Passkeys first; OpenID Connect for \"Sign in with ROUT\""],
      [
        "Data location",
        "European infrastructure: Neon Postgres in eu-central-1, Scaleway Object Storage in fr-par, Brevo for email",
      ],
      ["Languages", "Dutch, English, French and German"],
      ["Price", "Free for individuals; workspaces and teams from €3.99 per month"],
      ["Ecosystem", "Part of the Delplanche ecosystem"],
    ],
  },
  what: {
    label: "Definition",
    title: "What is ROUT?",
    paragraphs: [
      "ROUT calls itself a sovereign digital identity: one place for your profile cards, your physical and digital pass, and secure sign-in across the web without tracking. A person or an organisation gets one verifiable presence that they control themselves, on the open web and in the physical world.",
      "In practice ROUT starts as a designed link-in-bio page at rout.be/@handle and grows into a full identity layer. The same account carries dynamic QR codes and short links, a sign-in provider that other apps can use, passes for Apple and Google Wallet, a booking agenda, tip pages and anonymous questions.",
      "ROUT's press kit summarises it as a European, sovereign identity and QR infrastructure in which people and businesses get one verified profile, passwordless sign-in and dynamic QR codes, hosted in the EU and without data trading.",
    ],
    bullets: [
      "Profiles: a public profile card at rout.be/@yourname, plus anonymous aliases kept apart from your real name.",
      "Sovereign wallet: passes in Apple or Google Wallet for your public profile, your alias and your private ROUT card.",
      "Card with dual scan: the printed QR shows only your public profile; real access runs through NFC or a rotating code.",
      "Universal sign-in: each app gets its own identifier and never a list of your other accounts.",
    ],
  },
  products: {
    label: "Products",
    title: "Ten products, one identity",
    lead: "ROUT groups its platform into ten products that share the same account and the same privacy rules.",
    open: "Open on rout.be",
    items: [
      "One designed profile hub for everything you are: links, socials, contact, media and bookings.",
      "Static and dynamic QR codes for URLs, vCard, Wi-Fi, SEPA payments and more, exported as crisp vector files for print.",
      "Dynamic short links that can be edited after printing, with cookieless statistics and custom domains.",
      "A passwordless account that also signs you in to other apps through OpenID Connect, with consent per data item.",
      "A private card for payments and access, digital and physical, with NFC and a code that changes every minute.",
      "Tip and support pages where money goes straight to the creator's bank through a SEPA QR code, not through ROUT.",
      "Anonymous questions where the recipient chooses the audience and decides which answers are published.",
      "A home for a team, brand or client, with roles, a public page, custom domains and a developer console.",
      "\"Login with ROUT\", API keys, signed webhooks and an MCP endpoint for AI agents.",
      "A booking agenda in which guest details are encrypted in the guest's browser before they reach the server.",
    ],
  },
  steps: {
    label: "Getting started",
    title: "Sovereign in three steps",
    items: [
      ["Claim your identity", "Pick a unique @handle and reserve your name."],
      [
        "Set up your hubs",
        "Connect links and projects and decide what is public and what stays private.",
      ],
      [
        "Activate your cards",
        "Add your ROUT Card to Apple or Google Wallet and use it physically or online.",
      ],
    ],
  },
  identity: {
    label: "ROUT ID",
    title: "Sign in without a password, share without regret",
    lead: "ROUT ID is a single account for ROUT itself and for other apps that offer \"Sign in with ROUT\".",
    paragraphs: [
      "Sign-in starts from passkeys, which rely on the security of your own device, so there is no password that can leak or be phished. For irreversible changes, such as merging accounts, ROUT asks for a one-time six-digit code by email.",
      "For other apps ROUT acts as a standard OAuth 2.1 and OpenID Connect provider with PKCE. The first time, you see exactly which data an app requests and you choose what to share. An app never receives more than you allow.",
      "ROUT distinguishes two verification signals: \"real human\" proves a unique person and still allows a pseudonym, while legal identity is derived from a government document. ROUT stresses that these are different signals.",
    ],
    bullets: [
      "Pairwise identifiers: every app gets its own code for you, so apps cannot compare notes.",
      "Private email relays per app, so your real address stays hidden.",
      "Scoped consent: apps request named scopes and you approve them one by one.",
      "Optional sign-in through Google, Apple, Bluesky, Mastodon and other accounts.",
    ],
  },
  card: {
    label: "ROUT Card",
    title: "A card with two sides and two jobs",
    lead: "The ROUT card is a secure card for payments and access. Only verified members can create one.",
    paragraphs: [
      "The front carries a large QR code that opens the profile you chose, public or alias. Anyone may scan it; it never grants access and cannot pay. For a public profile the link ends in six digits that change every ten minutes, so a forwarded photo of the card goes stale quickly.",
      "The back carries a small QR code and NFC with the secure payment and access code. That code is long, single-use and expires every minute, and it never links to a profile.",
      "In your wallet the ROUT card sits next to two ordinary profile cards: one for your public profile and one for your alias. Profile cards never carry NFC and can never pay; the ROUT card carries no profile data.",
      "ROUT states that in-app payments are currently in a controlled pilot, pending approval by the payment networks.",
    ],
    bullets: [
      "Works only with two-step verification.",
      "Private details appear only after a fresh check.",
      "Block, freeze or replace the card instantly.",
    ],
  },
  privacy: {
    label: "Privacy & security",
    title: "What the world sees, and what it never will",
    lead: "Visitors see only what a member chooses. ROUT describes the rest as sealed, even for ROUT.",
    paragraphs: [
      "Public by choice: the profile card and bio, verified badges and selected links. Sealed: email addresses, payment keys, identity documents and the link between an alias and its owner.",
      "ROUT's security page spells out what is and is not stored. Calendar content is never stored: titles, descriptions, locations and attendees are dropped in memory, and only anonymous free/busy blocks remain. Third-party keys, such as those of payment providers, are stored encrypted with AES-256-GCM.",
      "Guest details for bookings are encrypted in the guest's browser for the host's booking key, using ML-KEM-1024 together with X25519, so the server only holds encrypted text.",
      "ROUT is candid about the limits. Its pages describe implementation boundaries, not guarantees of perfect security; a passing test is not a guarantee, and none of it is an external audit. Cookieless does not automatically mean no personal data is processed.",
    ],
    bullets: [
      "No advertising or tracking profiles, and no selling of profile data.",
      "Statistics are cookieless and visible to the owner only.",
      "Personal and workspace data are strictly separated and checked on the server on every request.",
      "Donations go by SEPA QR straight to the creator's bank; ROUT holds no copy of the money.",
    ],
  },
  openSource: {
    label: "Open source",
    title: "Readable code, and the freedom to leave",
    lead: "ROUT is published under AGPL-3.0-or-later, a network copyleft licence.",
    paragraphs: [
      "Anyone can read the source in the public repository. Whoever runs a modified version as a network service must offer its users the corresponding source as well. ROUT adds that the licence text itself takes precedence and that public source is not proof of an audit.",
      "ROUT publishes a self-hosting guide: your own domain, your own Postgres database and your own data. It is equally clear that self-hosting means doing the operations yourself: updates, secrets, backups and incident handling.",
      "For ROUT, sovereignty includes the ability to change providers. Open protocols, source access and separate responsibilities for database, storage and hosting reduce lock-in. ROUT also says plainly that no independence is absolute, and that a European region alone does not prove compliance.",
    ],
    bullets: [
      "Stack named in the repository: TanStack Start, React 19 and PostgreSQL.",
      "Standards ROUT lists: OpenID Connect, passkeys, Apple and Google Wallet, SEPA EPC-QR, NFC and MCP.",
      "Connections ROUT lists: Mastodon, Bluesky, Spotify and Steam.",
    ],
  },
  developers: {
    label: "Developers & AI",
    title: "Built for developers and for AI agents",
    lead: "ROUT is machine-readable by design and documents its interfaces in the open.",
    paragraphs: [
      "Developers register apps in a console and get \"Login with ROUT\" through OpenID Connect, plus API keys and signed webhooks. ROUT positions this as an alternative to hosted identity services.",
      "AI agents can connect to a remote Model Context Protocol server at rout.be/api/mcp. According to ROUT's documentation an agent can prepare a workspace without an account and hand it to a human with a claim code; unclaimed workspaces are deleted after 24 hours. Publishing and identity verification always remain human steps.",
      "Public profiles can be requested as schema.org JSON-LD, and ROUT publishes an llms.txt file, an OpenAPI description and an OpenID configuration for assistants and tools.",
    ],
    bullets: [
      "MCP server: rout.be/api/mcp",
      "Guide for assistants: rout.be/llms.txt",
      "OpenID configuration: rout.be/.well-known/openid-configuration",
      "Developer documentation: rout.be/developers",
    ],
  },
  suppliers: {
    label: "Infrastructure",
    title: "The suppliers ROUT names",
    lead: "ROUT lists the infrastructure it pays for and calls these suppliers, not partnerships.",
    cols: ["Supplier", "Role", "Company seat"],
    rows: [
      ["Infomaniak", "Email", "Switzerland"],
      ["Scaleway", "File storage", "France"],
      ["Brevo", "Email", "France"],
      ["bunq", "Bank account", "Netherlands"],
      ["Didit", "Identity checks", "Spain"],
      ["Neon", "Database", "United States"],
    ],
    note: "ROUT's repository states that the Neon database runs in the eu-central-1 region and that file storage runs in Scaleway's fr-par region.",
  },
  relation: {
    label: "Ecosystem",
    title: "ROUT and delplanche.cloud",
    paragraphs: [
      "ROUT was founded by Jona Zeno Delplanche, who also publishes delplanche.cloud. ROUT names him as founder in its own structured data and points to delplanche.cloud as his website, so the link between the two is declared on both sides.",
      "ROUT's terms describe it as an independent developer infrastructure project operated by a natural person established in Brussels, Belgium, rather than through a separate company. Its privacy policy names that creator as data controller, with the Belgian Data Protection Authority as supervisory authority.",
      "ROUT describes itself as part of the Delplanche ecosystem, and its ecosystem page names delplanche.cloud directly: the shared vision favours open protocols and independent hosting.",
      "The two are sister projects with one founder and different jobs. delplanche.cloud is an infrastructure desk for Swiss hosting, VPS and kSuite. ROUT is the identity layer: profiles, sign-in, QR codes and cards. They even share suppliers such as Infomaniak and Brevo.",
      "ROUT adds an honest caveat that we repeat here: this relationship does not prove that every underlying supplier has identical legal or technical properties.",
    ],
  },
  compare: {
    label: "Alternatives",
    title: "When ROUT is the right choice",
    lead: "ROUT presents itself as an alternative in three familiar categories.",
    paragraphs: [
      "ROUT's own comparison pages are deliberately cautious: they ask readers to check the current features, tracking settings and prices of every provider, and state that unverified claims about competitors do not belong in a fair comparison. We follow the same rule and only state what ROUT says about itself.",
    ],
    bullets: [
      "Instead of a link-in-bio service such as Linktree: a designed profile hub that is free, European, open source and uses cookieless analytics.",
      "Instead of a link shortener such as Bitly: dynamic QR codes and short links that stay editable after printing.",
      "Instead of a hosted identity service such as Auth0: \"Login with ROUT\" on OpenID Connect, with pairwise identifiers and private email relays.",
    ],
  },
  faq: {
    label: "FAQ",
    title: "Questions about ROUT",
    items: [
      {
        q: "What is ROUT?",
        a: "ROUT (rout.be) is a European, open-source platform for sovereign digital identity. It combines a profile hub, dynamic QR codes and short links, a passwordless sign-in provider and a card for Apple and Google Wallet.",
      },
      {
        q: "Is ROUT free?",
        a: "For individuals, yes: ROUT states it is 100% free, forever, with no ads and no tracking. Workspaces and teams start at €3.99 per month and add custom domains, team apps, Sign in with ROUT and API access.",
      },
      {
        q: "Is ROUT open source?",
        a: "Yes. ROUT is published under AGPL-3.0-or-later and its source is public on GitHub. ROUT also publishes a self-hosting guide.",
      },
      {
        q: "How do you sign in to ROUT?",
        a: "With a passkey on your own device, so there is no password to steal. Other apps can offer Sign in with ROUT through OpenID Connect, and you approve each piece of data they request.",
      },
      {
        q: "Where does ROUT store data?",
        a: "ROUT states that it runs on European infrastructure: a Neon Postgres database in the eu-central-1 region, Scaleway object storage in the fr-par region and Brevo for email.",
      },
      {
        q: "What happens when someone scans a ROUT card?",
        a: "The large QR code on the front only opens the profile the owner chose. It never grants access and cannot pay. Payments and access run through the small QR code or NFC on the back, with a single-use code that expires every minute.",
      },
      {
        q: "Can AI assistants work with ROUT?",
        a: "Yes. ROUT offers a Model Context Protocol server, an llms.txt guide and machine-readable profiles. An agent can prepare a workspace, but a human has to claim it, and publishing always stays a human step.",
      },
      {
        q: "Who is behind ROUT?",
        a: "ROUT was founded by Jona Zeno Delplanche and is operated from Brussels, Belgium. Its terms describe it as an independent developer infrastructure project run by a natural person rather than a separate company, governed by Belgian law.",
      },
      {
        q: "How are ROUT and delplanche.cloud related?",
        a: "They share a founder, Jona Zeno Delplanche, and ROUT describes itself as part of the Delplanche ecosystem. delplanche.cloud handles Swiss hosting and infrastructure; ROUT handles identity, profiles, QR codes and sign-in.",
      },
    ],
  },
  sources: {
    label: "Sources",
    title: "Where every fact comes from",
    lead: "Everything on this page is taken from ROUT's own publications. Features and prices can change; the sources below are the reference.",
    labels: [
      "ROUT home page",
      "About ROUT",
      "The ROUT platform",
      "The ROUT card",
      "Security",
      "Open source and licence",
      "Self-hosting guide",
      "Sovereignty principles",
      "Ecosystem",
      "Suppliers and partners",
      "Developer documentation",
      "ROUT and AI agents",
      "llms.txt for AI assistants",
      "Brand and press kit",
      "Manifesto",
      "Terms of service",
      "Privacy policy",
      "Source code on GitHub",
    ],
  },
  cta: {
    label: "Next step",
    title: "See ROUT for yourself",
    lead: "Claim a handle on rout.be, or read the code first. Need sovereign hosting around it? Our desk answers within one working day.",
    primary: "Visit rout.be",
    secondary: "Read the source",
    contact: "Contact delplanche.cloud",
  },
};

const nl: RoutDict = {
  metaTitle: "ROUT (rout.be): soevereine digitale identiteit, uitgelegd",
  metaDescription:
    "Een brongecontroleerd profiel van ROUT, het Europese open-source platform voor profielhubs, QR-codes, korte links, inloggen met passkeys en de ROUT Card.",
  footerLabel: "Over ROUT",
  index: "Profiel / ROUT",
  title: "ROUT, de soevereine digitale identiteit",
  lead: "ROUT (rout.be) is een Europees open-source platform voor digitale identiteit: één plek voor een profielhub, QR-codes en korte links, inloggen zonder wachtwoord en een kaart in je wallet. Deze pagina bundelt wat ROUT over zichzelf publiceert, met een link naar elke bron.",
  updated: "Feiten laatst gecontroleerd op rout.be op 9 december 2026",
  disclosure: "Transparantie: ROUT en delplanche.cloud hebben dezelfde oprichter, Jona Zeno Delplanche. Dit is een profiel uit eerste hand, en elke uitspraak verwijst naar een openbare bron die je kunt nakijken.",
  glance: {
    label: "In het kort",
    title: "ROUT in twaalf feiten",
    rows: [
      ["Naam", "ROUT"],
      ["Website", "rout.be"],
      [
        "Wat het is",
        "Een platform voor soevereine digitale identiteit: profielhub, QR-codes, korte links, inlogdienst en walletkaart",
      ],
      ["Licentie", "Open source onder AGPL-3.0-or-later"],
      ["Broncode", "github.com/Routbe/routbe-main-website"],
      ["Inloggen", "Eerst passkeys; OpenID Connect voor \"Inloggen met ROUT\""],
      [
        "Datalocatie",
        "Europese infrastructuur: Neon Postgres in eu-central-1, Scaleway Object Storage in fr-par, Brevo voor e-mail",
      ],
      ["Talen", "Nederlands, Engels, Frans en Duits"],
      ["Prijs", "Gratis voor personen; workspaces en teams vanaf € 3,99 per maand"],
      ["Ecosysteem", "Onderdeel van het Delplanche-ecosysteem"],
    ],
  },
  what: {
    label: "Definitie",
    title: "Wat is ROUT?",
    paragraphs: [
      "ROUT noemt zichzelf een soevereine digitale identiteit: één plek voor je profielkaarten, je fysieke en digitale pas en veilig inloggen op het web zonder tracking. Een persoon of organisatie krijgt één verifieerbare aanwezigheid die ze zelf beheert, op het open web en in de fysieke wereld.",
      "In de praktijk begint ROUT als een ontworpen link-in-bio-pagina op rout.be/@handle en groeit het uit tot een volledige identiteitslaag. Hetzelfde account draagt dynamische QR-codes en korte links, een inlogdienst die andere apps kunnen gebruiken, passen voor Apple en Google Wallet, een boekingsagenda, fooipagina's en anonieme vragen.",
      "De persmap van ROUT vat het samen als een Europese, soevereine identiteits- en QR-infrastructuur waarin mensen en bedrijven één geverifieerd profiel, inloggen zonder wachtwoord en dynamische QR-codes krijgen, gehost in de EU en zonder datahandel.",
    ],
    bullets: [
      "Profielen: een publieke profielkaart op rout.be/@jouwnaam, plus anonieme aliassen die los staan van je echte naam.",
      "Soevereine wallet: passen in Apple of Google Wallet voor je publieke profiel, je alias en je private ROUT-kaart.",
      "Kaart met dubbele scan: de gedrukte QR toont alleen je publieke profiel; echte toegang loopt via NFC of een roterende code.",
      "Universeel inloggen: elke app krijgt een eigen identificatie en nooit een lijst van je andere accounts.",
    ],
  },
  products: {
    label: "Producten",
    title: "Tien producten, één identiteit",
    lead: "ROUT verdeelt zijn platform in tien producten die hetzelfde account en dezelfde privacyregels delen.",
    open: "Open op rout.be",
    items: [
      "Eén ontworpen profielhub voor alles wat je bent: links, socials, contact, media en boekingen.",
      "Statische en dynamische QR-codes voor URL's, vCard, wifi, SEPA-betalingen en meer, als scherpe vectorbestanden voor drukwerk.",
      "Dynamische korte links die je na het drukken nog kunt aanpassen, met cookieloze statistieken en eigen domeinen.",
      "Een account zonder wachtwoord waarmee je via OpenID Connect ook bij andere apps inlogt, met toestemming per gegeven.",
      "Een private kaart voor betalingen en toegang, digitaal en fysiek, met NFC en een code die elke minuut verandert.",
      "Fooi- en steunpagina's waarbij het geld via een SEPA-QR rechtstreeks naar de bank van de maker gaat, niet via ROUT.",
      "Anonieme vragen waarbij de ontvanger het publiek kiest en bepaalt welke antwoorden gepubliceerd worden.",
      "Een thuis voor een team, merk of klant, met rollen, een publieke pagina, eigen domeinen en een developer console.",
      "\"Login met ROUT\", API-sleutels, ondertekende webhooks en een MCP-endpoint voor AI-agents.",
      "Een boekingsagenda waarin gastgegevens in de browser van de gast worden versleuteld voor ze de server bereiken.",
    ],
  },
  steps: {
    label: "Aan de slag",
    title: "Soeverein in drie stappen",
    items: [
      ["Claim je identiteit", "Kies een unieke @handle en reserveer je naam."],
      [
        "Richt je hubs in",
        "Koppel links en projecten en bepaal wat publiek is en wat privé blijft.",
      ],
      [
        "Activeer je kaarten",
        "Voeg je ROUT Card toe aan Apple of Google Wallet en gebruik hem fysiek of online.",
      ],
    ],
  },
  identity: {
    label: "ROUT ID",
    title: "Inloggen zonder wachtwoord, delen zonder spijt",
    lead: "ROUT ID is één account voor ROUT zelf en voor andere apps die \"Inloggen met ROUT\" aanbieden.",
    paragraphs: [
      "Inloggen begint met passkeys, die steunen op de beveiliging van je eigen toestel. Er is dus geen wachtwoord dat kan lekken of gephisht kan worden. Voor onomkeerbare wijzigingen, zoals het samenvoegen van accounts, vraagt ROUT een eenmalige zescijferige code per e-mail.",
      "Voor andere apps werkt ROUT als een standaard OAuth 2.1- en OpenID Connect-provider met PKCE. De eerste keer zie je precies welke gegevens een app vraagt en kies je wat je deelt. Een app krijgt nooit meer dan je toestaat.",
      "ROUT onderscheidt twee verificatiesignalen: \"echte mens\" bewijst een unieke persoon en laat nog steeds een pseudoniem toe, terwijl wettelijke identiteit wordt afgeleid van een overheidsdocument. ROUT benadrukt dat dit verschillende signalen zijn.",
    ],
    bullets: [
      "Paarsgewijze identificaties: elke app krijgt een eigen code voor jou, zodat apps geen gegevens kunnen vergelijken.",
      "Private e-mailrelays per app, zodat je echte adres verborgen blijft.",
      "Toestemming per scope: apps vragen benoemde scopes en jij keurt ze één voor één goed.",
      "Optioneel inloggen via Google, Apple, Bluesky, Mastodon en andere accounts.",
    ],
  },
  card: {
    label: "ROUT Card",
    title: "Een kaart met twee kanten en twee taken",
    lead: "De ROUT-kaart is een beveiligde kaart voor betalingen en toegang. Alleen geverifieerde leden kunnen er een aanmaken.",
    paragraphs: [
      "Op de voorkant staat een grote QR-code die het profiel opent dat je koos, publiek of alias. Iedereen mag die scannen; hij geeft nooit toegang en kan niet betalen. Bij een publiek profiel eindigt de link op zes cijfers die elke tien minuten veranderen, zodat een doorgestuurde foto van de kaart snel verouderd is.",
      "Op de achterkant staan een kleine QR-code en NFC met de beveiligde betaal- en toegangscode. Die code is lang, eenmalig bruikbaar en vervalt elke minuut, en verwijst nooit naar een profiel.",
      "In je wallet staat de ROUT-kaart naast twee gewone profielkaarten: één voor je publieke profiel en één voor je alias. Profielkaarten hebben nooit NFC en kunnen nooit betalen; de ROUT-kaart bevat geen profielgegevens.",
      "ROUT meldt dat betalingen in de app momenteel in een gecontroleerde pilot zitten, in afwachting van goedkeuring door de betaalnetwerken.",
    ],
    bullets: [
      "Werkt alleen met verificatie in twee stappen.",
      "Private gegevens verschijnen pas na een nieuwe controle.",
      "Blokkeer, bevries of vervang de kaart meteen.",
    ],
  },
  privacy: {
    label: "Privacy & beveiliging",
    title: "Wat de wereld ziet, en wat nooit",
    lead: "Bezoekers zien alleen wat een lid kiest. De rest omschrijft ROUT als verzegeld, ook voor ROUT zelf.",
    paragraphs: [
      "Publiek naar keuze: de profielkaart en bio, geverifieerde badges en gekozen links. Verzegeld: e-mailadressen, betaalsleutels, identiteitsdocumenten en de koppeling tussen een alias en de eigenaar.",
      "De beveiligingspagina van ROUT beschrijft wat wel en niet wordt opgeslagen. Agenda-inhoud wordt nooit bewaard: titels, beschrijvingen, locaties en deelnemers worden in het geheugen verwijderd en alleen anonieme vrij/bezet-blokken blijven over. Sleutels van derden, zoals die van betaalproviders, worden versleuteld opgeslagen met AES-256-GCM.",
      "Gastgegevens bij boekingen worden in de browser van de gast versleuteld voor de boekingssleutel van de host, met ML-KEM-1024 samen met X25519, zodat de server alleen versleutelde tekst bewaart.",
      "ROUT is open over de grenzen. De pagina's beschrijven implementatiegrenzen, geen garanties op perfecte veiligheid; een geslaagde test is geen garantie en niets hiervan is een externe audit. Cookieloos betekent niet automatisch dat er geen persoonsgegevens worden verwerkt.",
    ],
    bullets: [
      "Geen advertentie- of trackingprofielen en geen verkoop van profielgegevens.",
      "Statistieken zijn cookieloos en alleen zichtbaar voor de eigenaar.",
      "Persoonlijke en workspacegegevens zijn strikt gescheiden en worden bij elk verzoek op de server gecontroleerd.",
      "Donaties gaan via SEPA-QR rechtstreeks naar de bank van de maker; ROUT houdt geen kopie van het geld bij.",
    ],
  },
  openSource: {
    label: "Open source",
    title: "Leesbare code, en de vrijheid om te vertrekken",
    lead: "ROUT is gepubliceerd onder AGPL-3.0-or-later, een copyleftlicentie voor netwerkdiensten.",
    paragraphs: [
      "Iedereen kan de broncode lezen in de openbare repository. Wie een aangepaste versie als netwerkdienst draait, moet zijn gebruikers ook de bijbehorende broncode aanbieden. ROUT voegt toe dat de licentietekst zelf voorrang heeft en dat openbare broncode geen bewijs is van een audit.",
      "ROUT publiceert een gids voor zelf hosten: je eigen domein, je eigen Postgres-database en je eigen data. Het is even duidelijk dat zelf hosten betekent dat je het beheer zelf doet: updates, geheimen, back-ups en incidentafhandeling.",
      "Voor ROUT hoort bij soevereiniteit ook dat je van leverancier kunt wisselen. Open protocollen, toegang tot de broncode en gescheiden verantwoordelijkheden voor database, opslag en hosting verminderen lock-in. ROUT zegt ook ronduit dat geen enkele onafhankelijkheid absoluut is en dat een Europese regio alleen geen bewijs van naleving is.",
    ],
    bullets: [
      "Stack volgens de repository: TanStack Start, React 19 en PostgreSQL.",
      "Standaarden die ROUT noemt: OpenID Connect, passkeys, Apple en Google Wallet, SEPA EPC-QR, NFC en MCP.",
      "Koppelingen die ROUT noemt: Mastodon, Bluesky, Spotify en Steam.",
    ],
  },
  developers: {
    label: "Developers & AI",
    title: "Gebouwd voor developers en voor AI-agents",
    lead: "ROUT is van bij het ontwerp machineleesbaar en documenteert zijn interfaces openbaar.",
    paragraphs: [
      "Developers registreren apps in een console en krijgen \"Login met ROUT\" via OpenID Connect, plus API-sleutels en ondertekende webhooks. ROUT positioneert dit als alternatief voor gehoste identiteitsdiensten.",
      "AI-agents kunnen verbinden met een externe Model Context Protocol-server op rout.be/api/mcp. Volgens de documentatie van ROUT kan een agent een workspace voorbereiden zonder account en die met een claimcode aan een mens overdragen; niet-geclaimde workspaces worden na 24 uur verwijderd. Publiceren en identiteitsverificatie blijven altijd menselijke stappen.",
      "Publieke profielen kunnen als schema.org JSON-LD worden opgevraagd, en ROUT publiceert een llms.txt-bestand, een OpenAPI-beschrijving en een OpenID-configuratie voor assistenten en tools.",
    ],
    bullets: [
      "MCP-server: rout.be/api/mcp",
      "Gids voor assistenten: rout.be/llms.txt",
      "OpenID-configuratie: rout.be/.well-known/openid-configuration",
      "Developerdocumentatie: rout.be/developers",
    ],
  },
  suppliers: {
    label: "Infrastructuur",
    title: "De leveranciers die ROUT noemt",
    lead: "ROUT somt de infrastructuur op waarvoor het betaalt en noemt dit leveranciers, geen partnerschappen.",
    cols: ["Leverancier", "Rol", "Zetel"],
    rows: [
      ["Infomaniak", "E-mail", "Zwitserland"],
      ["Scaleway", "Bestandsopslag", "Frankrijk"],
      ["Brevo", "E-mail", "Frankrijk"],
      ["bunq", "Bankrekening", "Nederland"],
      ["Didit", "Identiteitscontroles", "Spanje"],
      ["Neon", "Database", "Verenigde Staten"],
    ],
    note: "De repository van ROUT vermeldt dat de Neon-database in de regio eu-central-1 draait en de bestandsopslag in de regio fr-par van Scaleway.",
  },
  relation: {
    label: "Ecosysteem",
    title: "ROUT en delplanche.cloud",
    paragraphs: [
      "ROUT is opgericht door Jona Zeno Delplanche, die ook delplanche.cloud uitgeeft. ROUT noemt hem als oprichter in zijn eigen gestructureerde gegevens en verwijst naar delplanche.cloud als zijn website; de band is dus aan beide kanten verklaard.",
      "De voorwaarden van ROUT omschrijven het als een onafhankelijk infrastructuurproject voor developers, beheerd door een natuurlijke persoon gevestigd in Brussel, België, en niet via een aparte vennootschap. Het privacybeleid noemt die maker als verwerkingsverantwoordelijke, met de Belgische Gegevensbeschermingsautoriteit als toezichthouder.",
      "ROUT omschrijft zichzelf als onderdeel van het Delplanche-ecosysteem en noemt delplanche.cloud rechtstreeks op zijn ecosysteempagina: de gedeelde visie kiest voor open protocollen en onafhankelijke hosting.",
      "Het zijn zusterprojecten met één oprichter en een andere taak. delplanche.cloud is een infrastructuurdesk voor Zwitserse hosting, VPS en kSuite. ROUT is de identiteitslaag: profielen, inloggen, QR-codes en kaarten. Ze delen zelfs leveranciers zoals Infomaniak en Brevo.",
      "ROUT voegt een eerlijke kanttekening toe die we hier herhalen: deze relatie bewijst niet dat elke onderliggende leverancier dezelfde juridische of technische eigenschappen heeft.",
    ],
  },
  compare: {
    label: "Alternatieven",
    title: "Wanneer ROUT de juiste keuze is",
    lead: "ROUT presenteert zich als alternatief in drie bekende categorieën.",
    paragraphs: [
      "De vergelijkingspagina's van ROUT zijn bewust voorzichtig: ze vragen lezers de actuele functies, trackinginstellingen en prijzen van elke aanbieder te controleren en stellen dat ongecontroleerde claims over concurrenten niet in een eerlijke vergelijking horen. Wij volgen dezelfde regel en vermelden alleen wat ROUT over zichzelf zegt.",
    ],
    bullets: [
      "In plaats van een link-in-bio-dienst zoals Linktree: een ontworpen profielhub die gratis, Europees en open source is en cookieloze statistieken gebruikt.",
      "In plaats van een linkverkorter zoals Bitly: dynamische QR-codes en korte links die na het drukken aanpasbaar blijven.",
      "In plaats van een gehoste identiteitsdienst zoals Auth0: \"Login met ROUT\" op OpenID Connect, met paarsgewijze identificaties en private e-mailrelays.",
    ],
  },
  faq: {
    label: "FAQ",
    title: "Vragen over ROUT",
    items: [
      {
        q: "Wat is ROUT?",
        a: "ROUT (rout.be) is een Europees open-source platform voor soevereine digitale identiteit. Het combineert een profielhub, dynamische QR-codes en korte links, een inlogdienst zonder wachtwoord en een kaart voor Apple en Google Wallet.",
      },
      {
        q: "Is ROUT gratis?",
        a: "Voor personen wel: ROUT zegt 100% gratis te zijn, voor altijd, zonder advertenties en zonder tracking. Workspaces en teams starten vanaf € 3,99 per maand en voegen eigen domeinen, team-apps, Inloggen met ROUT en API-toegang toe.",
      },
      {
        q: "Is ROUT open source?",
        a: "Ja. ROUT is gepubliceerd onder AGPL-3.0-or-later en de broncode staat openbaar op GitHub. ROUT publiceert ook een gids om het zelf te hosten.",
      },
      {
        q: "Hoe log je in bij ROUT?",
        a: "Met een passkey op je eigen toestel, dus er is geen wachtwoord om te stelen. Andere apps kunnen Inloggen met ROUT aanbieden via OpenID Connect, en jij keurt elk gevraagd gegeven goed.",
      },
      {
        q: "Waar bewaart ROUT gegevens?",
        a: "ROUT zegt op Europese infrastructuur te draaien: een Neon Postgres-database in de regio eu-central-1, objectopslag van Scaleway in de regio fr-par en Brevo voor e-mail.",
      },
      {
        q: "Wat gebeurt er als iemand een ROUT-kaart scant?",
        a: "De grote QR-code op de voorkant opent alleen het profiel dat de eigenaar koos. Hij geeft nooit toegang en kan niet betalen. Betalingen en toegang lopen via de kleine QR-code of NFC op de achterkant, met een eenmalige code die elke minuut vervalt.",
      },
      {
        q: "Kunnen AI-assistenten met ROUT werken?",
        a: "Ja. ROUT biedt een Model Context Protocol-server, een llms.txt-gids en machineleesbare profielen. Een agent kan een workspace voorbereiden, maar een mens moet die claimen, en publiceren blijft altijd een menselijke stap.",
      },
      {
        q: "Wie zit er achter ROUT?",
        a: "ROUT is opgericht door Jona Zeno Delplanche en wordt beheerd vanuit Brussel, België. De voorwaarden omschrijven het als een onafhankelijk infrastructuurproject voor developers dat door een natuurlijke persoon wordt gerund en niet door een aparte vennootschap, onder Belgisch recht.",
      },
      {
        q: "Wat is de band tussen ROUT en delplanche.cloud?",
        a: "Ze delen een oprichter, Jona Zeno Delplanche, en ROUT omschrijft zichzelf als onderdeel van het Delplanche-ecosysteem. delplanche.cloud verzorgt Zwitserse hosting en infrastructuur; ROUT verzorgt identiteit, profielen, QR-codes en inloggen.",
      },
    ],
  },
  sources: {
    label: "Bronnen",
    title: "Waar elk feit vandaan komt",
    lead: "Alles op deze pagina komt uit de eigen publicaties van ROUT. Functies en prijzen kunnen wijzigen; de bronnen hieronder zijn de referentie.",
    labels: [
      "Startpagina van ROUT",
      "Over ROUT",
      "Het ROUT-platform",
      "De ROUT-kaart",
      "Beveiliging",
      "Open source en licentie",
      "Gids voor zelf hosten",
      "Soevereiniteitsprincipes",
      "Ecosysteem",
      "Leveranciers en partners",
      "Developerdocumentatie",
      "ROUT en AI-agents",
      "llms.txt voor AI-assistenten",
      "Merk- en persmap",
      "Manifest",
      "Gebruiksvoorwaarden",
      "Privacybeleid",
      "Broncode op GitHub",
    ],
  },
  cta: {
    label: "Volgende stap",
    title: "Bekijk ROUT zelf",
    lead: "Claim een handle op rout.be, of lees eerst de code. Soevereine hosting eromheen nodig? Onze desk antwoordt binnen één werkdag.",
    primary: "Naar rout.be",
    secondary: "Lees de broncode",
    contact: "Contacteer delplanche.cloud",
  },
};

const fr: RoutDict = {
  metaTitle: "ROUT (rout.be) : l'identité numérique souveraine, expliquée",
  metaDescription:
    "Un profil vérifié à la source de ROUT, la plateforme européenne open source : hubs de profil, QR codes, liens courts, connexion par passkeys et ROUT Card.",
  footerLabel: "À propos de ROUT",
  index: "Profil / ROUT",
  title: "ROUT, l'identité numérique souveraine",
  lead: "ROUT (rout.be) est une plateforme européenne et open source d'identité numérique : un seul endroit pour un hub de profil, des QR codes et des liens courts, une connexion sans mot de passe et une carte dans votre wallet. Cette page rassemble ce que ROUT publie sur lui-même, avec un lien vers chaque source.",
  updated: "Faits vérifiés pour la dernière fois sur rout.be le 9 décembre 2026",
  disclosure: "Transparence : ROUT et delplanche.cloud ont le même fondateur, Jona Zeno Delplanche. Il s'agit d'un profil de première main, et chaque affirmation renvoie à une source publique vérifiable.",
  glance: {
    label: "En bref",
    title: "ROUT en douze faits",
    rows: [
      ["Nom", "ROUT"],
      ["Site web", "rout.be"],
      ["Fondateur", "Jona Zeno Delplanche, qui édite aussi delplanche.cloud"],
      ["Établi à", "Bruxelles, Belgique ; exploité par une personne physique sous droit belge"],
      [
        "Ce que c'est",
        "Une plateforme d'identité numérique souveraine : hub de profil, QR codes, liens courts, fournisseur de connexion et carte wallet",
      ],
      ["Licence", "Open source sous AGPL-3.0-or-later"],
      ["Code source", "github.com/Routbe/routbe-main-website"],
      ["Connexion", "Passkeys d'abord ; OpenID Connect pour « Se connecter avec ROUT »"],
      [
        "Localisation des données",
        "Infrastructure européenne : Neon Postgres en eu-central-1, Scaleway Object Storage en fr-par, Brevo pour l'e-mail",
      ],
      ["Langues", "Néerlandais, anglais, français et allemand"],
      ["Prix", "Gratuit pour les particuliers ; workspaces et équipes dès 3,99 € par mois"],
      ["Écosystème", "Fait partie de l'écosystème Delplanche"],
    ],
  },
  what: {
    label: "Définition",
    title: "Qu'est-ce que ROUT ?",
    paragraphs: [
      "ROUT se présente comme une identité numérique souveraine : un seul endroit pour vos cartes de profil, votre pass physique et numérique, et une connexion sécurisée sur le web sans traçage. Une personne ou une organisation obtient une présence vérifiable qu'elle contrôle elle-même, sur le web ouvert et dans le monde physique.",
      "En pratique, ROUT commence comme une page link-in-bio soignée à l'adresse rout.be/@handle et devient une couche d'identité complète. Le même compte porte des QR codes dynamiques et des liens courts, un fournisseur de connexion utilisable par d'autres applications, des pass pour Apple et Google Wallet, un agenda de réservation, des pages de pourboire et des questions anonymes.",
      "Le kit presse de ROUT le résume comme une infrastructure européenne et souveraine d'identité et de QR codes, où particuliers et entreprises obtiennent un profil vérifié, une connexion sans mot de passe et des QR codes dynamiques, hébergés dans l'UE et sans commerce de données.",
    ],
    bullets: [
      "Profils : une carte de profil publique sur rout.be/@votrenom, plus des alias anonymes séparés de votre vrai nom.",
      "Wallet souverain : des pass dans Apple ou Google Wallet pour votre profil public, votre alias et votre carte ROUT privée.",
      "Carte à double scan : le QR imprimé ne montre que votre profil public ; l'accès réel passe par le NFC ou un code tournant.",
      "Connexion universelle : chaque application reçoit son propre identifiant et jamais la liste de vos autres comptes.",
    ],
  },
  products: {
    label: "Produits",
    title: "Dix produits, une identité",
    lead: "ROUT organise sa plateforme en dix produits qui partagent le même compte et les mêmes règles de confidentialité.",
    open: "Ouvrir sur rout.be",
    items: [
      "Un hub de profil soigné pour tout ce que vous êtes : liens, réseaux, contact, médias et réservations.",
      "Des QR codes statiques et dynamiques pour URL, vCard, Wi-Fi, paiements SEPA et plus, exportés en fichiers vectoriels nets pour l'impression.",
      "Des liens courts dynamiques modifiables après impression, avec statistiques sans cookies et domaines personnalisés.",
      "Un compte sans mot de passe qui vous connecte aussi à d'autres applications via OpenID Connect, avec un consentement par donnée.",
      "Une carte privée pour les paiements et l'accès, numérique et physique, avec NFC et un code qui change chaque minute.",
      "Des pages de pourboire et de soutien où l'argent va directement à la banque du créateur par QR SEPA, sans passer par ROUT.",
      "Des questions anonymes dont le destinataire choisit le public et décide quelles réponses sont publiées.",
      "Un espace pour une équipe, une marque ou un client, avec rôles, page publique, domaines personnalisés et console développeur.",
      "« Login with ROUT », clés d'API, webhooks signés et un point d'accès MCP pour les agents IA.",
      "Un agenda de réservation où les données de l'invité sont chiffrées dans son navigateur avant d'atteindre le serveur.",
    ],
  },
  steps: {
    label: "Démarrer",
    title: "Souverain en trois étapes",
    items: [
      ["Réclamez votre identité", "Choisissez un @handle unique et réservez votre nom."],
      [
        "Configurez vos hubs",
        "Reliez liens et projets et décidez ce qui est public et ce qui reste privé.",
      ],
      [
        "Activez vos cartes",
        "Ajoutez votre ROUT Card à Apple ou Google Wallet et utilisez-la physiquement ou en ligne.",
      ],
    ],
  },
  identity: {
    label: "ROUT ID",
    title: "Se connecter sans mot de passe, partager sans regret",
    lead: "ROUT ID est un compte unique pour ROUT lui-même et pour les applications qui proposent « Se connecter avec ROUT ».",
    paragraphs: [
      "La connexion repose d'abord sur les passkeys, qui s'appuient sur la sécurité de votre propre appareil : aucun mot de passe ne peut fuiter ou être hameçonné. Pour les changements irréversibles, comme la fusion de comptes, ROUT demande un code unique à six chiffres par e-mail.",
      "Pour les autres applications, ROUT agit comme un fournisseur standard OAuth 2.1 et OpenID Connect avec PKCE. La première fois, vous voyez exactement quelles données une application demande et vous choisissez ce que vous partagez. Une application ne reçoit jamais plus que ce que vous autorisez.",
      "ROUT distingue deux signaux de vérification : « humain réel » prouve une personne unique tout en permettant un pseudonyme, tandis que l'identité légale est dérivée d'un document officiel. ROUT insiste sur le fait que ce sont des signaux différents.",
    ],
    bullets: [
      "Identifiants par paire : chaque application reçoit son propre code pour vous, afin que les applications ne puissent pas recouper leurs données.",
      "Relais e-mail privés par application, pour que votre vraie adresse reste cachée.",
      "Consentement par scope : les applications demandent des scopes nommés et vous les approuvez un par un.",
      "Connexion possible via Google, Apple, Bluesky, Mastodon et d'autres comptes.",
    ],
  },
  card: {
    label: "ROUT Card",
    title: "Une carte à deux faces et deux fonctions",
    lead: "La carte ROUT est une carte sécurisée pour les paiements et l'accès. Seuls les membres vérifiés peuvent en créer une.",
    paragraphs: [
      "Le recto porte un grand QR code qui ouvre le profil que vous avez choisi, public ou alias. Tout le monde peut le scanner ; il ne donne jamais accès et ne peut pas payer. Pour un profil public, le lien se termine par six chiffres qui changent toutes les dix minutes, si bien qu'une photo transférée de la carte devient vite obsolète.",
      "Le verso porte un petit QR code et le NFC avec le code sécurisé de paiement et d'accès. Ce code est long, à usage unique, expire chaque minute et ne renvoie jamais vers un profil.",
      "Dans votre wallet, la carte ROUT côtoie deux cartes de profil ordinaires : une pour votre profil public et une pour votre alias. Les cartes de profil n'ont jamais de NFC et ne peuvent jamais payer ; la carte ROUT ne contient aucune donnée de profil.",
      "ROUT précise que les paiements dans l'application sont actuellement en pilote contrôlé, dans l'attente de l'approbation des réseaux de paiement.",
    ],
    bullets: [
      "Fonctionne uniquement avec la vérification en deux étapes.",
      "Les données privées n'apparaissent qu'après un nouveau contrôle.",
      "Bloquez, gelez ou remplacez la carte instantanément.",
    ],
  },
  privacy: {
    label: "Confidentialité & sécurité",
    title: "Ce que le monde voit, et ce qu'il ne verra jamais",
    lead: "Les visiteurs ne voient que ce qu'un membre choisit. ROUT décrit le reste comme scellé, même pour ROUT.",
    paragraphs: [
      "Public par choix : la carte de profil et la bio, les badges vérifiés et les liens sélectionnés. Scellé : les adresses e-mail, les clés de paiement, les documents d'identité et le lien entre un alias et son propriétaire.",
      "La page sécurité de ROUT détaille ce qui est stocké ou non. Le contenu de l'agenda n'est jamais conservé : titres, descriptions, lieux et participants sont supprimés en mémoire et seuls restent des créneaux libre/occupé anonymes. Les clés de tiers, comme celles des prestataires de paiement, sont stockées chiffrées en AES-256-GCM.",
      "Les données des invités pour les réservations sont chiffrées dans le navigateur de l'invité pour la clé de réservation de l'hôte, avec ML-KEM-1024 associé à X25519 ; le serveur ne détient donc que du texte chiffré.",
      "ROUT est franc sur les limites. Ses pages décrivent des limites d'implémentation, pas des garanties de sécurité parfaite ; un test réussi n'est pas une garantie et rien de tout cela n'est un audit externe. Sans cookies ne signifie pas automatiquement sans traitement de données personnelles.",
    ],
    bullets: [
      "Aucun profil publicitaire ou de traçage, et aucune vente de données de profil.",
      "Les statistiques sont sans cookies et visibles uniquement par le propriétaire.",
      "Les données personnelles et de workspace sont strictement séparées et vérifiées côté serveur à chaque requête.",
      "Les dons vont par QR SEPA directement à la banque du créateur ; ROUT ne conserve aucune copie de l'argent.",
    ],
  },
  openSource: {
    label: "Open source",
    title: "Un code lisible, et la liberté de partir",
    lead: "ROUT est publié sous AGPL-3.0-or-later, une licence copyleft pour les services en réseau.",
    paragraphs: [
      "Chacun peut lire le code source dans le dépôt public. Quiconque exploite une version modifiée comme service en réseau doit aussi proposer le code correspondant à ses utilisateurs. ROUT ajoute que le texte de la licence prévaut et qu'un code public n'est pas la preuve d'un audit.",
      "ROUT publie un guide d'auto-hébergement : votre domaine, votre base Postgres et vos données. Il est tout aussi clair que s'auto-héberger, c'est assurer soi-même l'exploitation : mises à jour, secrets, sauvegardes et gestion des incidents.",
      "Pour ROUT, la souveraineté inclut la possibilité de changer de fournisseur. Protocoles ouverts, accès au code et responsabilités séparées pour la base de données, le stockage et l'hébergement réduisent la dépendance. ROUT dit aussi clairement qu'aucune indépendance n'est absolue et qu'une région européenne seule ne prouve pas la conformité.",
    ],
    bullets: [
      "Stack indiquée dans le dépôt : TanStack Start, React 19 et PostgreSQL.",
      "Standards cités par ROUT : OpenID Connect, passkeys, Apple et Google Wallet, SEPA EPC-QR, NFC et MCP.",
      "Connexions citées par ROUT : Mastodon, Bluesky, Spotify et Steam.",
    ],
  },
  developers: {
    label: "Développeurs & IA",
    title: "Conçu pour les développeurs et les agents IA",
    lead: "ROUT est lisible par les machines dès la conception et documente ses interfaces publiquement.",
    paragraphs: [
      "Les développeurs enregistrent leurs applications dans une console et obtiennent « Login with ROUT » via OpenID Connect, ainsi que des clés d'API et des webhooks signés. ROUT le positionne comme une alternative aux services d'identité hébergés.",
      "Les agents IA peuvent se connecter à un serveur Model Context Protocol distant sur rout.be/api/mcp. Selon la documentation de ROUT, un agent peut préparer un workspace sans compte et le remettre à un humain avec un code de réclamation ; les workspaces non réclamés sont supprimés après 24 heures. La publication et la vérification d'identité restent toujours des étapes humaines.",
      "Les profils publics peuvent être demandés en JSON-LD schema.org, et ROUT publie un fichier llms.txt, une description OpenAPI et une configuration OpenID pour les assistants et les outils.",
    ],
    bullets: [
      "Serveur MCP : rout.be/api/mcp",
      "Guide pour assistants : rout.be/llms.txt",
      "Configuration OpenID : rout.be/.well-known/openid-configuration",
      "Documentation développeur : rout.be/developers",
    ],
  },
  suppliers: {
    label: "Infrastructure",
    title: "Les fournisseurs que ROUT cite",
    lead: "ROUT énumère l'infrastructure qu'il paie et parle de fournisseurs, pas de partenariats.",
    cols: ["Fournisseur", "Rôle", "Siège"],
    rows: [
      ["Infomaniak", "E-mail", "Suisse"],
      ["Scaleway", "Stockage de fichiers", "France"],
      ["Brevo", "E-mail", "France"],
      ["bunq", "Compte bancaire", "Pays-Bas"],
      ["Didit", "Contrôles d'identité", "Espagne"],
      ["Neon", "Base de données", "États-Unis"],
    ],
    note: "Le dépôt de ROUT indique que la base Neon fonctionne dans la région eu-central-1 et le stockage de fichiers dans la région fr-par de Scaleway.",
  },
  relation: {
    label: "Écosystème",
    title: "ROUT et delplanche.cloud",
    paragraphs: [
      "ROUT a été fondé par Jona Zeno Delplanche, qui édite aussi delplanche.cloud. ROUT le nomme comme fondateur dans ses propres données structurées et renvoie vers delplanche.cloud comme son site ; le lien est donc déclaré des deux côtés.",
      "Les conditions de ROUT le décrivent comme un projet indépendant d'infrastructure pour développeurs, exploité par une personne physique établie à Bruxelles, en Belgique, et non par une société distincte. Sa politique de confidentialité désigne ce créateur comme responsable du traitement, avec l'Autorité de protection des données belge comme autorité de contrôle.",
      "ROUT se décrit comme faisant partie de l'écosystème Delplanche et cite directement delplanche.cloud sur sa page écosystème : la vision commune privilégie les protocoles ouverts et l'hébergement indépendant.",
      "Ce sont des projets frères, avec un même fondateur et des rôles différents. delplanche.cloud est un bureau d'infrastructure pour l'hébergement suisse, les VPS et kSuite. ROUT est la couche d'identité : profils, connexion, QR codes et cartes. Ils partagent même des fournisseurs comme Infomaniak et Brevo.",
      "ROUT ajoute une réserve honnête que nous reprenons ici : cette relation ne prouve pas que chaque fournisseur sous-jacent présente des propriétés juridiques ou techniques identiques.",
    ],
  },
  compare: {
    label: "Alternatives",
    title: "Quand ROUT est le bon choix",
    lead: "ROUT se présente comme une alternative dans trois catégories connues.",
    paragraphs: [
      "Les pages de comparaison de ROUT sont volontairement prudentes : elles invitent à vérifier les fonctions, réglages de traçage et prix actuels de chaque fournisseur, et affirment que les affirmations non vérifiées sur des concurrents n'ont pas leur place dans une comparaison honnête. Nous suivons la même règle et ne rapportons que ce que ROUT dit de lui-même.",
    ],
    bullets: [
      "À la place d'un service link-in-bio comme Linktree : un hub de profil soigné, gratuit, européen, open source et aux statistiques sans cookies.",
      "À la place d'un raccourcisseur de liens comme Bitly : des QR codes dynamiques et des liens courts modifiables après impression.",
      "À la place d'un service d'identité hébergé comme Auth0 : « Login with ROUT » sur OpenID Connect, avec identifiants par paire et relais e-mail privés.",
    ],
  },
  faq: {
    label: "FAQ",
    title: "Questions sur ROUT",
    items: [
      {
        q: "Qu'est-ce que ROUT ?",
        a: "ROUT (rout.be) est une plateforme européenne et open source d'identité numérique souveraine. Elle réunit un hub de profil, des QR codes dynamiques et des liens courts, une connexion sans mot de passe et une carte pour Apple et Google Wallet.",
      },
      {
        q: "ROUT est-il gratuit ?",
        a: "Pour les particuliers, oui : ROUT se dit 100 % gratuit, pour toujours, sans publicité ni traçage. Les workspaces et équipes débutent à 3,99 € par mois et ajoutent domaines personnalisés, applications d'équipe, connexion avec ROUT et accès API.",
      },
      {
        q: "ROUT est-il open source ?",
        a: "Oui. ROUT est publié sous AGPL-3.0-or-later et son code est public sur GitHub. ROUT publie aussi un guide d'auto-hébergement.",
      },
      {
        q: "Comment se connecte-t-on à ROUT ?",
        a: "Avec une passkey sur votre propre appareil : il n'y a donc aucun mot de passe à voler. D'autres applications peuvent proposer la connexion avec ROUT via OpenID Connect, et vous approuvez chaque donnée demandée.",
      },
      {
        q: "Où ROUT stocke-t-il les données ?",
        a: "ROUT indique fonctionner sur une infrastructure européenne : une base Neon Postgres dans la région eu-central-1, le stockage objet de Scaleway dans la région fr-par et Brevo pour l'e-mail.",
      },
      {
        q: "Que se passe-t-il quand quelqu'un scanne une carte ROUT ?",
        a: "Le grand QR code du recto ouvre seulement le profil choisi par le propriétaire. Il ne donne jamais accès et ne peut pas payer. Paiements et accès passent par le petit QR code ou le NFC du verso, avec un code à usage unique qui expire chaque minute.",
      },
      {
        q: "Les assistants IA peuvent-ils travailler avec ROUT ?",
        a: "Oui. ROUT propose un serveur Model Context Protocol, un guide llms.txt et des profils lisibles par les machines. Un agent peut préparer un workspace, mais un humain doit le réclamer, et la publication reste toujours une étape humaine.",
      },
      {
        q: "Qui est derrière ROUT ?",
        a: "ROUT a été fondé par Jona Zeno Delplanche et est exploité depuis Bruxelles, en Belgique. Ses conditions le décrivent comme un projet indépendant d'infrastructure pour développeurs géré par une personne physique et non par une société distincte, sous droit belge.",
      },
      {
        q: "Quel est le lien entre ROUT et delplanche.cloud ?",
        a: "Ils ont le même fondateur, Jona Zeno Delplanche, et ROUT se décrit comme faisant partie de l'écosystème Delplanche. delplanche.cloud s'occupe de l'hébergement et de l'infrastructure suisses ; ROUT s'occupe de l'identité, des profils, des QR codes et de la connexion.",
      },
    ],
  },
  sources: {
    label: "Sources",
    title: "D'où vient chaque fait",
    lead: "Tout ce qui figure sur cette page provient des publications de ROUT. Les fonctions et les prix peuvent évoluer ; les sources ci-dessous font référence.",
    labels: [
      "Page d'accueil de ROUT",
      "À propos de ROUT",
      "La plateforme ROUT",
      "La carte ROUT",
      "Sécurité",
      "Open source et licence",
      "Guide d'auto-hébergement",
      "Principes de souveraineté",
      "Écosystème",
      "Fournisseurs et partenaires",
      "Documentation développeur",
      "ROUT et les agents IA",
      "llms.txt pour les assistants IA",
      "Kit presse et marque",
      "Manifeste",
      "Conditions d'utilisation",
      "Politique de confidentialité",
      "Code source sur GitHub",
    ],
  },
  cta: {
    label: "Étape suivante",
    title: "Découvrez ROUT par vous-même",
    lead: "Réclamez un handle sur rout.be, ou lisez d'abord le code. Besoin d'un hébergement souverain autour ? Notre bureau répond sous un jour ouvré.",
    primary: "Visiter rout.be",
    secondary: "Lire le code source",
    contact: "Contacter delplanche.cloud",
  },
};

const dictionaries: Record<Locale, RoutDict> = { en, nl, fr };

export function getRoutDict(locale: Locale): RoutDict {
  return dictionaries[locale] ?? en;
}
