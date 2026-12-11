# Plan: logo in pure code, perspagina en afwerking tot topniveau

## Wat ik heb nagekeken

- Het logo is één plaatje van 706 × 160 beeldpunten met rafelige randen. Op een scherpe telefoon wordt het uitgerekt en oogt het wazig. Er bestaat geen vectorversie.
- Het pictogram in het browsertabblad is een plaatje van 64 beeldpunten; er is geen schaalbare versie.
- De deelafbeeldingen (63 stuks) plakken datzelfde lage-resolutielogo erin.
- Er is geen perspagina.
- `security.txt` verwijst naar `/nl/security`; die pagina bestaat niet (het juiste adres is `/nl/beveiliging`).
- De site stuurt nog geen Content-Security-Policy mee; de andere beveiligingskoppen staan er wel.
- De gegevens voor zoekmachines noemen het logo met een foute breedte (702 in plaats van 706) en de app-beschrijving is alleen Nederlands terwijl Engels de standaardtaal is.
- De codecontrole meldt 36 opmaakfouten in bestaande, geïmporteerde bestanden.
- De automatische kwaliteitsmeting (Lighthouse) dekt de ROUT-pagina's en de nieuwe perspagina niet.
- Open punt dat op jou wacht: de Brevo- en kChat-gegevens voor het contactformulier.

## Over Rust

Niet doen, en dat is geen gemakzucht. Deze site bestaat uit pagina's die op de server worden opgebouwd en als gewone HTML naar de bezoeker gaan. Zoekmachines en AI-assistenten beoordelen die HTML, de snelheid en de betrouwbaarheid van de inhoud, niet de taal waarin de server geschreven is. Een herbouw in Rust levert de bezoeker en de vindbaarheid niets meetbaars op, kan in dit project niet draaien of gepubliceerd worden, en zou de drie talen, de tests en de Vercel-uitrol opnieuw laten bouwen met kans op achteruitgang. De winst zit in de punten hieronder.

## Stap 1 — Logo volledig in code

Keuze: hetzelfde ontwerp behouden (D-monogram, woordmerk, roestkleurige dubbele schuine streep, "CLOUD SOLUTIONS"), maar wiskundig exact opnieuw getekend. Geen nieuw ontwerp; als je dat wel wil, zeg het en dan pas ik deze stap aan.

- Het monogram opnieuw opbouwen uit zuivere geometrie: rechte lijnen en echte cirkelbogen op een vast raster, gelijke lijndiktes en tussenruimtes, gecontroleerd door het over het huidige plaatje te leggen.
- Het woordmerk omzetten naar contouren uit het eigen Inter-lettertype, zodat het er overal identiek uitziet, ook voordat lettertypes geladen zijn.
- Eén logocomponent in de site met varianten: volledig logo, alleen monogram, donker op licht en licht op donker. De kleur volgt de sitekleuren.
- De kop, de voet en de foutpagina's gebruiken die component; het oude plaatje verdwijnt uit de pagina's.
- Toegankelijk: één duidelijke naam voor schermlezers, geen dubbele voorleestekst.

## Stap 2 — Alle pictogrammen opnieuw uit die ene bron

- Een script dat uit de vectorbron alles genereert: schaalbaar tabbladpictogram (met aangepaste kleur in donkere modus), `favicon.ico`, Apple-pictogram 180, app-pictogrammen 192 en 512, en een versie met veilige marge voor Android.
- De verwijzingen in de paginakop en het app-manifest bijwerken; het manifest krijgt Engelse standaardtekst.
- De 63 deelafbeeldingen opnieuw genereren met het scherpe logo.

## Stap 3 — Perspagina in drie talen

Adres: `/en/press`, `/nl/pers`, `/fr/presse`.

- Korte omschrijving van delplanche.cloud in één zin, één alinea en een langere versie, om over te nemen.
- Kerngegevens: naam en juiste schrijfwijze, oprichter, vestigingsplaats, wat het doet, zusterproject ROUT.
- Logo's om te downloaden: volledig logo en monogram, donker en licht, elk als SVG en als PNG in hoge resolutie, plus één zip met alles.
- Kleuren met hun codes en een knop om te kopiëren; de lettertypes.
- Gebruiksregels: vrije ruimte rond het logo, minimale grootte, wat mag en wat niet, met voorbeelden.
- Perscontact.
- Alles wat een nieuwe pagina hier vereist: adres in de paginalijst, zoekmachinecontrole, deelafbeelding, sitemap, link in de voet, gegevens voor zoekmachines (organisatie met het nieuwe logo) en een vermelding in `llms.txt`.

De downloadbestanden worden gegenereerd door hetzelfde script als in stap 2, zodat site en perskit nooit uit elkaar lopen.

## Stap 4 — Afwerking van wat de controle opleverde

- `security.txt` laten verwijzen naar de bestaande beveiligingspagina.
- Een Content-Security-Policy toevoegen die alleen de eigen bronnen toelaat, zonder de voorvertoning te breken.
- De logogegevens voor zoekmachines corrigeren en naar de vectorversie laten wijzen.
- De 36 opmaakfouten in de geïmporteerde bestanden wegwerken, zodat de codecontrole volledig groen is.
- De kwaliteitsmeting uitbreiden met de ROUT-overzichtspagina, een ROUT-verdiepingspagina en de perspagina.

## Stap 5 — Controle

- Tests voor het logo (varianten, toegankelijke naam), de perspagina (adres per taal, alle downloadbestanden bestaan) en de pictogrammen.
- In de browser op computer en telefoon: kop en voet met het nieuwe logo, sterk ingezoomd om de scherpte te bevestigen, de perspagina in drie talen, en elke download echt ophalen.
- Zoekmachinecontrole over alle adressen, inclusief de drie nieuwe.

## Technische details

- Bron van waarheid: `src/components/site/Logo.tsx` (inline SVG, `currentColor`, vaste `viewBox`) plus `scripts/generate-brand.py`, dat dezelfde paden wegschrijft naar `public/brand/*.svg|png|zip`, `public/favicon.svg`, `public/favicon.ico` en de pictogrammen. Woordmerkcontouren via fontTools uit `public/fonts/inter-latin.woff2` (vereist `pip install brotli`, net als `generate-og.py`).
- `BrandMark` in `TopNav.tsx` rendert `Logo` in plaats van `<img src="/logo.png">`; `scripts/generate-og.py` rastert de SVG in plaats van `logo.png` te schalen. `public/logo.png` blijft als hoge-resolutie-export bestaan voor bestaande externe verwijzingen.
- Nieuwe `PageKey` `press` met slugs `press`/`pers`/`presse` in `src/i18n/config.ts`, tekst in `src/i18n/press.ts`, component `src/components/pages/PressPage.tsx`, case in `src/routes/$lang.$slug.tsx`, slug in `scripts/seo-validate.mjs`, entry in `generate-og.py`, prioriteit in de sitemap.
- CSP in `securityHeadersMiddleware` (`src/start.ts`): `default-src 'self'`, inline JSON-LD en hydratatiescripts toegestaan via nonce of hash, geen `frame-ancestors` (voorvertoning draait in een kader).
- `bunx eslint . --fix` voor de Prettier-meldingen; de 13 fast-refresh-waarschuwingen blijven, die raken alleen het ontwikkelgemak.
- `lighthouserc.json`: `/en/rout`, `/en/rout/sign-in-with-rout`, `/en/press` toevoegen.
- AGENTS.md: regel dat logo en pictogrammen alleen via `Logo.tsx` + `generate-brand.py` ontstaan.

## Wat op jou wacht

- De Brevo- en kChat-gegevens, anders verstuurt het contactformulier niets.
- Het perscontactadres: ik gebruik `core@delplanche.cloud` tot je een ander adres geeft.
