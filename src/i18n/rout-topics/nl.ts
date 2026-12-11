import type { RoutTopic, RoutTopicKey } from "../rout-topics";

/** Nederlandse teksten van de verdiepende ROUT-pagina's. Houd ze gelijk met en.ts en fr.ts. */
export const topics: Record<RoutTopicKey, RoutTopic> = {
  identity: {
    metaTitle: "Inloggen met ROUT: passkeys en OpenID Connect uitgelegd",
    metaDescription:
      "Hoe Inloggen met ROUT werkt: passkeys in plaats van wachtwoorden, OpenID Connect met PKCE, een aparte code per app, privé-doorstuuradressen en toestemming per gegeven.",
    eyebrow: "ROUT ID",
    title: "Inloggen met ROUT",
    lead: "ROUT ID is één account voor ROUT zelf en voor andere apps. Deze pagina legt uit hoe het inloggen werkt, wat een app wel en niet over je te weten komt, en waar ROUT zelf zijn grenzen trekt.",
    answer:
      "Inloggen met ROUT is de inlogdienst van ROUT (rout.be). Je meldt je aan met een passkey in plaats van een wachtwoord, en andere apps kunnen je ROUT ID aanvaarden via de open standaard OpenID Connect. Elke app krijgt een eigen code voor jou en alleen de gegevens die je op het toestemmingsscherm goedkeurt.",
    facts: [
      "Inloggen vertrekt van passkeys, die steunen op de beveiliging van je eigen toestel.",
      "Andere apps sluiten aan via standaard OpenID Connect, met de Authorization Code-flow en PKCE.",
      "Elke app krijgt een eigen code voor jou, zodat twee apps je niet aan elkaar kunnen koppelen.",
      "Jij kiest welk e-mailadres een app krijgt: je echte adres of een privé-doorstuuradres.",
      "Een app ziet nooit je andere accounts, de andere apps die je gebruikt, je betaalsleutels, documenten of aliassen.",
      "Onder Account & Beveiliging zie je welke apps gekoppeld zijn en kun je ze loskoppelen.",
    ],
    sections: [
      {
        id: "how-it-works",
        title: "Hoe het inloggen werkt",
        paragraphs: [
          "Een passkey staat op je toestel of in je wachtwoordbeheerder en ontgrendel je met je vingerafdruk, gezicht of toestelcode. Er is geen wachtwoord dat kan lekken of via phishing gestolen kan worden. Voor onomkeerbare wijzigingen, zoals accounts samenvoegen of je tweestapsinstellingen aanpassen, vraagt ROUT bovenop je sessie een eenmalige code van zes cijfers per e-mail.",
          "Je kunt ook Google, Apple, Bluesky, Mastodon en andere accounts koppelen als extra manier om in te loggen. Een account waarvan het e-mailadres niet door de aanbieder is bevestigd, wordt pas gekoppeld nadat je een e-mailcode invoert, zodat niemand een account kan overnemen door jouw adres in te typen.",
        ],
        steps: [
          ["Maak je passkey", "Eén bevestiging met je vingerafdruk of gezicht."],
          ["Kies Inloggen met ROUT", "In elke app die ROUT ondersteunt."],
          ["Deel alleen wat nodig is", "Vink aan wat de app mag zien. De rest blijft bij jou."],
        ],
      },
      {
        id: "what-apps-see",
        title: "Wat een app wel en niet ziet",
        paragraphs: [
          "De eerste keer dat je met ROUT inlogt bij een app, toont een toestemmingsscherm welke gegevens de app vraagt. Een app krijgt nooit meer dan je toestaat, en je kunt de toegang later intrekken.",
        ],
        table: {
          cols: ["Een app kan krijgen", "Een app krijgt nooit"],
          rows: [
            ["Een eigen code voor jou, alleen geldig bij die app", "Je code bij een andere app"],
            [
              "Je naam en profielfoto, als je dat toestaat",
              "Je andere accounts, zoals Google of GitHub",
            ],
            [
              "Het e-mailadres dat je kiest: echt of privé-doorstuuradres",
              "Welke andere apps je gebruikt",
            ],
            [
              "Extra bewijs zoals 'dit is een echt mens', alleen als je dat apart goedkeurt",
              "Je betaalsleutels, documenten of anonieme aliassen",
            ],
          ],
        },
      },
      {
        id: "pairwise-identifiers",
        title: "Een aparte code per app",
        paragraphs: [
          "ROUT gebruikt wat OpenID Connect pairwise subject identifiers noemt. De code die een app krijgt is aan die app gebonden. Ze is elders dus waardeloos, en twee apps kunnen hun gegevens niet naast elkaar leggen om dezelfde persoon te herkennen.",
          "Hetzelfde idee geldt voor e-mail. Per app kies je tussen je echte adres en een privé-doorstuuradres. Wijzig je later je adres, dan meldt ROUT dat alleen aan de apps die je aanvinkt, en een doorstuuradres wordt nooit stilzwijgend vervangen door je echte adres.",
        ],
      },
      {
        id: "graduated-consent",
        title: "Pas meer vragen wanneer het nodig is",
        paragraphs: [
          "ROUT raadt apps aan klein te beginnen en gevoelige gegevens pas te vragen op het moment dat ze die echt nodig hebben. Het toestemmingsscherm toont dan alleen wat nieuw is. Elke gevoelige vrijgave wordt vastgelegd, zodat leden kunnen zien wie wat heeft gekregen.",
        ],
        table: {
          cols: ["Scope", "Wat de app krijgt", "Vereist"],
          rows: [
            ["sybil:verify", "Bewijs dat dit één echt mens is", "Verificatieniveau 1 of 2"],
            ["identity:legal_name", "Wettelijke naam", "Verificatieniveau 2"],
            [
              "identity:national_id",
              "Nationaal identificatienummer",
              "Niveau 2, een vertrouwde KYC-partner en een verse extra bevestiging",
            ],
          ],
        },
      },
      {
        id: "blind-hash-matching",
        title: "Een bestaande klant herkennen zonder lijsten te delen",
        paragraphs: [
          "Een app kent een klant misschien al via een e-mailadres of een GitHub-id. Met wat ROUT Blind Hash Matching noemt, vraagt de app nooit aan ROUT welke accounts iemand heeft. Ze stuurt hashes van wat ze al weet, in het deel van het adres na de # dat nooit naar servers wordt gestuurd. De browser van het lid vergelijkt ze lokaal, en alleen de ene identiteit die het lid bevestigt, komt terug.",
          "De app krijgt geen lijst van gekoppelde accounts, geen signaal dat een hash niet overeenkwam en geen overeenkomst zonder toestemming.",
        ],
      },
    ],
    limits: [
      "ROUT is geen blinde identiteitsdienst. Aanmeldverzoeken, sessies, toestemming en de uitgifte van tokens zijn zichtbaar voor ROUT; aparte codes per app beperken het koppelen door apps, niet door ROUT.",
      "De developerpagina van ROUT over OpenID Connect beschrijft een implementatie in fase 1 en zegt dat een beschrijving van het protocol geen garantie op beschikbaarheid is.",
      "Tokens worden ondertekend met ES256, dat geen post-quantumalgoritme is; ROUT zegt dat hybride post-quantumondertekening momenteel uit staat.",
      "Een account herstellen en een versleuteld logboek ontsleutelen zijn verschillende dingen. Zonder bruikbare sleutel kan oudere inhoud onleesbaar blijven.",
      "Een sessie bij ROUT is niet automatisch een sessie in een andere app; die app voert nog altijd haar eigen controles uit.",
    ],
    faq: [
      {
        q: "Wat als ik mijn telefoon verlies?",
        a: "ROUT zegt dat je meerdere passkeys, een authenticator-app en herstelcodes kunt instellen. Gevoelige acties vragen altijd een verse bevestiging. ROUT waarschuwt ook om je laatste bruikbare inlogmethode niet te verwijderen zonder een werkend alternatief te controleren.",
      },
      {
        q: "Kunnen apps mij over sites heen volgen met mijn ROUT ID?",
        a: "Nee. Elke app krijgt een eigen code voor jou, dus twee apps kunnen je via ROUT niet aan elkaar koppelen.",
      },
      {
        q: "Ziet ROUT welke apps ik gebruik?",
        a: "ROUT ziet de apps waar je met ROUT inlogt, omdat het die aanmelding uitgeeft. Ze staan in je overzicht, zodat je ze kunt intrekken. Apps zelf komen nooit te weten welke andere apps je gebruikt.",
      },
      {
        q: "Krijgen apps mijn echte e-mailadres?",
        a: "Alleen als jij daarvoor kiest. Anders krijgt de app een privé-doorstuuradres dat naar jou doorstuurt.",
      },
      {
        q: "Is Inloggen met ROUT een vervanger voor Auth0?",
        a: "ROUT stelt het voor als alternatief en voegt eraan toe dat het geen ongecontroleerde, kant-en-klare vervanger is: protocolondersteuning, beveiligingsonderhoud, datalocatie en herstelprocedures moet je eerst zelf nagaan.",
      },
    ],
  },

  card: {
    metaTitle: "ROUT Card en Wallet: drie passen, uitgelegd",
    metaDescription:
      "Hoe de ROUT Card werkt: een kaart met twee kanten, drie aparte passen in Apple of Google Wallet, codes die binnen minuten vervallen en wat nog op goedkeuring wacht.",
    eyebrow: "ROUT Card",
    title: "De ROUT Card en Wallet",
    lead: "ROUT houdt je visitekaartje en je sleutel uit elkaar. Deze pagina legt de drie passen uit, wat elke kant van de kaart doet, wat er gebeurt als je ze verliest en wat nog niet beschikbaar is.",
    answer:
      "De ROUT Card is de beveiligde kaart van ROUT voor betalingen en toegang. Ze staat naast twee gewone profielkaarten in Apple of Google Wallet, zodat een visitekaartje en een betaalsleutel nooit één pas delen. Alleen geverifieerde leden kunnen kaarten aanmaken, en ROUT meldt dat de beveiligde kaart nog wacht op NFC-goedkeuring van Google en Apple.",
    facts: [
      "Drie passen: de ROUT-kaart (Sovereign Key), een publieke profielkaart en een alias-profielkaart.",
      "De grote QR op de voorkant opent een profiel. Hij geeft nooit toegang en kan niet betalen.",
      "Bij een publiek profiel eindigt de QR op de voorkant op zes cijfers die elke 10 minuten veranderen.",
      "De kleine QR op de achterkant is een lange, eenmalige beveiligde code die elke minuut vervalt en nooit naar een profiel leidt.",
      "In Apple Wallet werkt de ROUT-kaart alleen met NFC; in Google Wallet toont ze ook een QR die elke minuut vernieuwt.",
      "Eén knop bevriest de kaart; alle QR- en live-codes werken dan niet meer tot je ze weer vrijgeeft.",
    ],
    sections: [
      {
        id: "two-sides",
        title: "Twee kanten, twee taken",
        paragraphs: [
          "Elke kant van de kaart heeft een eigen taak. De voorkant toont wie je bent; de achterkant dient voor betalingen en toegang. Bij een publiek profiel eindigt de link op de voorkant op zes cijfers die elke 10 minuten veranderen, zodat een doorgestuurde foto van je kaart snel verouderd is. Een partner zoals een zwembad of een vervoerder kan nagaan of de code nog vers is; gewone bezoekers komen gewoon op je profiel terecht.",
        ],
        table: {
          cols: ["Kant", "Wat het is", "Wie mag scannen"],
          rows: [
            [
              "Voorkant, grote QR",
              "Opent het profiel dat je koos: publiek of alias",
              "Iedereen. Geeft nooit toegang, kan niet betalen",
            ],
            [
              "Achterkant, kleine QR en NFC",
              "Je beveiligde betaal- en toegangscode",
              "Alleen een geverifieerde lezer of kassa",
            ],
          ],
        },
      },
      {
        id: "three-passes",
        title: "Drie passen in je wallet",
        paragraphs: [
          "Onder Wallet in een ROUT-account staan drie aparte kaarten. Ze zijn bewust gescheiden: de ROUT-kaart bevat geen profielgegevens, en profielkaarten hebben nooit NFC en kunnen nooit betalen.",
        ],
        table: {
          cols: ["Pas", "Doel", "NFC", "QR-code"],
          rows: [
            [
              "ROUT-kaart (Sovereign Key)",
              "Betalingen en toegang",
              "Ja",
              "Google Wallet: verandert elke minuut, werkt één keer. Apple Wallet: geen",
            ],
            ["Publieke profielkaart", "Je visitekaartje", "Nee", "Naar je publieke profiel"],
            ["Alias-profielkaart", "Visitekaartje voor je alias", "Nee", "Naar je aliasprofiel"],
          ],
        },
      },
      {
        id: "availability",
        title: "Wat vandaag beschikbaar is",
        paragraphs: [
          "ROUT is duidelijk over de stand van de kaart. Profielkaarten werken zodra de uitgifte bij Apple en Google voor ROUT is ingesteld. De beveiligde ROUT-kaart wordt beschikbaar zodra Google (Smart Tap) en Apple de NFC-functie goedkeuren; tot dan toont het Wallet-scherm 'Nog niet beschikbaar'. De fysieke kaart volgt later.",
          "Op zijn homepage voegt ROUT eraan toe dat betalingen in de app momenteel in een gecontroleerde pilot zitten, in afwachting van goedkeuring door de betaalnetwerken.",
        ],
      },
      {
        id: "privacy-of-the-card",
        title: "Kaartnummer en privacy",
        paragraphs: [
          "Het kaartnummer wordt afgeleid met een geheime sleutel. Het verraadt je interne account-id niet, en kaarten voor je hoofdprofiel en je aliassen kunnen niet aan elkaar gekoppeld worden. Het serienummer blijft hetzelfde wanneer je je gebruikersnaam wijzigt.",
          "Jij kiest waar de voorkant naartoe leidt: je publieke profiel of je aliasprofiel. ROUT merkt op dat zolang de alias gekozen is, iedereen die je kaart scant kan zien dat die alias van jou is.",
        ],
      },
      {
        id: "lost-or-stolen",
        title: "Verloren, gewijzigd of verwijderd",
        paragraphs: [
          "Verlies je je telefoon of kaart, dan bevries je de ROUT-kaart in je account en werken alle codes meteen niet meer. Een vinder kan er niet mee betalen en niet zien van wie ze is, behalve het profiel dat je publiek deelt. Een pas uit je Wallet-app verwijderen, verwijdert alleen die kopie; je account en je kaarten in ROUT blijven bestaan. Omdat een opgeslagen pas een oudere toestand kan tonen, controleert elke scan de actuele status bij ROUT.",
        ],
      },
    ],
    limits: [
      "De beveiligde ROUT-kaart is nog niet algemeen beschikbaar: ze wacht op NFC-goedkeuring van Google (Smart Tap) en Apple, en de fysieke kaart volgt later.",
      "Betalingen in de app zitten volgens ROUT in een gecontroleerde pilot, in afwachting van goedkeuring door de betaalnetwerken.",
      "ROUT zegt dat een Wallet-pas niet automatisch een identiteitsbewijs is.",
      "Zonder geverifieerd profiel kun je geen walletkaarten toevoegen, en de privékaart vereist tweestapsverificatie.",
      "Leidt de QR op de voorkant naar je alias, dan kan wie de kaart scant zien dat die alias van jou is.",
    ],
    faq: [
      {
        q: "Wat gebeurt er als iemand mijn ROUT-kaart scant?",
        a: "De grote QR op de voorkant opent het profiel dat je koos, en niets meer. De kleine code op de achterkant is geen webadres: alleen een ROUT-lezer of kassa kan ze controleren, en elke code werkt één keer en vervalt na een minuut.",
      },
      {
        q: "Waarom zijn er drie aparte kaarten?",
        a: "Zodat je visitekaartje en je sleutel nooit één pas delen. Een profielkaart zien geeft geen toegang, en de beveiligde kaart bevat geen profielgegevens.",
      },
      {
        q: "Werkt de ROUT-kaart in Apple Wallet?",
        a: "De profielkaarten wel. De beveiligde kaart werkt bij Apple alleen met NFC, omdat Apple geen veranderende QR-code toelaat, en ze wacht nog op de NFC-goedkeuring van Apple.",
      },
      {
        q: "Wie kan een ROUT-kaart krijgen?",
        a: "Alleen geverifieerde leden kunnen kaarten aanmaken. De productpagina van ROUT voegt eraan toe dat voor de privékaart tweestapsverificatie aan moet staan.",
      },
      {
        q: "Wat doe ik als ik mijn kaart verlies?",
        a: "Bevries ze in je ROUT-account. Alle QR- en live-codes werken meteen niet meer, en je kunt ze weer vrijgeven als je de kaart terugvindt.",
      },
    ],
  },

  profiles: {
    metaTitle: "ROUT-profielhub: link in bio met doelgroepen en aliassen",
    metaDescription:
      "Wat een ROUT-profielhub is: één ontworpen pagina voor links, socials, media en boekingen, met aparte doelgroepen, een privacy-alias, koppelingen en je eigen domein.",
    eyebrow: "ROUT Profiles",
    title: "De ROUT-profielhub",
    lead: "Een profielhub brengt je links, gekoppelde accounts en gekozen informatie samen op één adres. Deze pagina behandelt wat je kunt tonen, wie het ziet en hoe namen en domeinen werken.",
    answer:
      "Een ROUT-profielhub is een ontworpen pagina op rout.be/@jouwnaam die je links, sociale accounts, media, boekingen en contactmogelijkheden bundelt. Je bepaalt per blok en per koppeling wie het ziet, en je kunt een aparte aliaspagina toevoegen die niet aan je echte naam gekoppeld is. ROUT zegt dat het gratis is voor persoonlijk gebruik.",
    facts: [
      "Je publieke profiel staat op rout.be/@jouwnaam; een privacy-alias staat op een apart /u/-adres.",
      "Blokken combineren links, media, koppelingen, een gastenboek en boekingen in één hub.",
      "Elke koppeling kan zich richten op een professioneel publiek, een sociaal publiek of beide.",
      "Een concept opslaan in de Studio is niet publiceren; publiceren is een aparte, uitdrukkelijke stap.",
      "Tokens van gekoppelde diensten worden versleuteld op de server bewaard en nooit naar de browser gestuurd.",
      "Na een DNS-controle kan je eigen domein je ROUT-profiel tonen.",
    ],
    sections: [
      {
        id: "what-it-is",
        title: "Meer dan een lijst met links",
        paragraphs: [
          "ROUT beschrijft de profielhub als blokken in plaats van een lijst met links. Je combineert links, media, gekoppelde accounts, een gastenboek en boekingen op één herkenbare pagina, bewerkt die in de Studio en controleert de publieke weergave voor je ze deelt.",
          "Live-blokken verschijnen alleen wanneer ze kloppen: muziek, een game of een nieuwe post is alleen te zien terwijl je echt actief bent of dat net was.",
        ],
      },
      {
        id: "audiences-and-aliases",
        title: "Twee doelgroepen en een privacy-alias",
        paragraphs: [
          "Gekoppelde accounts kunnen zich richten op een professioneel publiek, een sociaal publiek of beide, en je kiest per koppeling of ze überhaupt verschijnt. Een gekoppeld account geeft ROUT geen algemene toestemming om alles van die aanbieder te publiceren.",
          "Een alias is een aparte pagina op een /u/-adres die niet aan je echte naam gekoppeld is. Hoofdprofielen, privacy-aliassen en workspaces zijn gescheiden ruimtes, en keuzes voor je persoonlijke profiel wijzigen niet automatisch die van je alias.",
        ],
      },
      {
        id: "integrations",
        title: "Wat je kunt koppelen",
        paragraphs: [
          "In de Connections Hub koppel je de plekken waar je actief bent. ROUT zegt dat je totale bereik alleen accounts telt die je echt gekoppeld hebt, zonder geschatte of opgeblazen cijfers. Bezoekers zien gecachte kaarten, zodat hun IP-adres niet bij de externe dienst terechtkomt, en loskoppelen trekt de toegang in en verwijdert de gegevens.",
        ],
        table: {
          cols: ["Categorie", "Voorbeelden die ROUT noemt"],
          rows: [
            ["Muziek en video", "Spotify (nu aan het luisteren), YouTube-kanaalkaart"],
            [
              "Sociaal",
              "Bluesky, Mastodon, Snapchat, Instagram, TikTok, X, LinkedIn, Discord, Twitch",
            ],
            ["Code en werk", "GitHub, GitLab, WakaTime"],
            ["Gaming en leren", "Chess.com, Lichess, Duolingo"],
            ["Publiceren en betalingen", "RSS, Lightning, Monero, Ethereum"],
          ],
        },
      },
      {
        id: "names-and-domains",
        title: "Namen, workspaces en je eigen domein",
        paragraphs: [
          "Een persoonlijke naam, een workspace en een eigen domein hebben verschillende eigenaars en verantwoordelijkheden. Geverifieerde leden, Early Believers en betalende leden kunnen ook een doorstuuradres krijgen in de vorm jouwnaam@rout.be; berichten komen aan in je bestaande mailbox, ROUT bewaart geen kopie als mailbox, en je echte adres wordt nooit getoond.",
        ],
        table: {
          cols: ["Keuze", "Context", "Let op"],
          rows: [
            ["@naam", "Persoonlijke identiteit", "Gebruikersnaam en zichtbaarheid van het profiel"],
            ["w/bedrijf", "Organisatie", "Eigenaarschap en rechten van leden"],
            ["Eigen domein", "Je eigen webadres", "DNS-verificatie, certificaat en routering"],
          ],
        },
      },
      {
        id: "compared-with-link-in-bio-tools",
        title: "Vergeleken met andere link-in-bio-tools",
        paragraphs: [
          "ROUT stelt zijn profielhub voor als alternatief voor diensten zoals Linktree, met een open AGPLv3-codebasis en een eigen ontwerprichting. De vergelijkingspagina is bewust voorzichtig: ze vraagt lezers om de actuele functies, trackinginstellingen en prijzen van beide aanbieders te vergelijken, en zegt dat ongecontroleerde beweringen over concurrenten niet in een eerlijke vergelijking horen. Wij volgen die regel en beschrijven alleen wat ROUT over zichzelf zegt.",
        ],
      },
    ],
    limits: [
      "Een gebruikersnaam die je zelf intypt is niet hetzelfde als een identiteit die door een aanbieder is bevestigd.",
      "Een domein bezitten is geen bewijs van een geverifieerde persoon of een bedrijfsregistratie.",
      "Een gebruikersnaam of domein wijzigen kan bestaande links, QR-codes en externe bio's breken; ROUT raadt af om op een permanente doorverwijzing te vertrouwen zonder ze te testen.",
      "De beschikbaarheid verschilt per koppeling: een link, een publieke kaart en een geverifieerde koppeling betekenen niet hetzelfde.",
      "Een privacyvriendelijk ontwerp ontslaat je niet van de plicht om de externe embeds en links die je zelf toevoegt te beoordelen.",
    ],
    faq: [
      {
        q: "Is ROUT een alternatief voor Linktree?",
        a: "Volgens ROUT wel, en het gaat verder: doelgroepen, live-blokken, een alias, verificatie en een kaart zitten erbij, gratis voor persoonlijk gebruik. ROUT vraagt ook om de actuele functies en prijzen zelf te vergelijken.",
      },
      {
        q: "Wie ziet mijn gekoppelde accounts?",
        a: "Alleen wat je aanzet. Een dienst koppelen laat ROUT niet alles ervan tonen, en je kiest per koppeling welk publiek ze ziet.",
      },
      {
        q: "Kan ik mijn eigen domein gebruiken voor mijn ROUT-profiel?",
        a: "Ja. Na een DNS-controle die bewijst dat het domein van jou is, kan je domein je ROUT-profiel tonen.",
      },
      {
        q: "Wat is een ROUT-alias?",
        a: "Een aparte profielpagina op een /u/-adres die niet aan je echte naam gekoppeld is. Ze toont nooit je wettelijke naam, al kun je er wel een badge 'echt mens' op tonen.",
      },
      {
        q: "Blaast ROUT volgersaantallen op?",
        a: "ROUT zegt dat het totale bereik alleen accounts telt die je echt gekoppeld hebt, en dat er geen geschatte of opgeblazen cijfers worden getoond.",
      },
    ],
  },

  "qr-links": {
    metaTitle: "ROUT QR-codes en korte links: statisch of dynamisch",
    metaDescription:
      "Hoe QR-codes en korte links van ROUT werken: statische codes uit je eigen browser, dynamische codes die je na het drukken kunt omleiden, en statistieken zonder cookies.",
    eyebrow: "ROUT QR Studio en ROUT Links",
    title: "QR-codes en korte links",
    lead: "ROUT maakt QR-codes en korte links voor drukwerk en campagnes. Deze pagina legt het verschil uit tussen statische en dynamische codes, wat er gemeten wordt en waar een dynamische code van afhangt.",
    answer:
      "ROUT maakt twee soorten QR-codes. Een statische code bevat haar inhoud rechtstreeks, wordt in je eigen browser getekend en blijft werken zonder ROUT. Een dynamische code verwijst naar een korte ROUT-link waarvan je de bestemming later kunt wijzigen, met gebruiksstatistieken die zonder cookies werken.",
    facts: [
      "Statische QR-codes worden volledig in de browser gemaakt; ROUT zegt dat de inhoud zijn servers nooit bereikt.",
      "Voor een statische code heb je geen account nodig; voor een dynamische code wel.",
      "Mogelijke inhoud: URL, vCard, wifi, e-mail, sms, WhatsApp, EPC-betaling en PDF.",
      "Je exporteert als SVG, PNG of PDF, en een batch-engine maakt codes voor een hele lijst.",
      "Korte links kunnen een eigen alias krijgen op rout.be of op je eigen domein.",
      "Statistieken blijven beperkt tot tijdstip, land en soort toestel; een link verwijderen wist ook haar statistieken.",
    ],
    sections: [
      {
        id: "static-or-dynamic",
        title: "Statisch of dynamisch",
        paragraphs: [
          "De keuze bepaalt waar je drukwerk van afhangt. Een statische code verandert nooit meer nadat ze gedrukt is en heeft geen dienst nodig om te werken. Een dynamische code bevat een korte link, bijvoorbeeld rout.be/xyz, die doorverwijst naar de eindbestemming die je in de Studio beheert.",
        ],
        table: {
          cols: ["", "Statische QR-code", "Dynamische QR-code"],
          rows: [
            [
              "Wat het beeld bevat",
              "De inhoud zelf: een URL, contactkaart of wifi-sleutel",
              "Een korte ROUT-link",
            ],
            ["Waar ze gemaakt wordt", "In je eigen browser", "In je ROUT-account"],
            ["Account nodig", "Nee", "Ja"],
            ["Bestemming later wijzigen", "Nee", "Ja, zonder opnieuw te drukken"],
            ["Hangt af van ROUT om te blijven werken", "Nee", "Ja"],
          ],
        },
      },
      {
        id: "design-and-print",
        title: "Een code ontwerpen die nog scant",
        paragraphs: [
          "In de QR Studio stel je de vorm van de punten, de hoeken, de kleuren en een logo in, met een contrastcontrole die de code leesbaar houdt. Het advies van ROUT is praktisch: test de export met meerdere telefoons op de grootte die je echt gaat gebruiken, houd een duidelijke rustzone rond de code, vermijd laag contrast en laat een logo de code niet onleesbaar maken. SVG is geschikt voor schaalbaar drukwerk; een rasterexport is handig voor documenten en berichten.",
        ],
      },
      {
        id: "short-links",
        title: "Korte links",
        paragraphs: [
          "Een korte link heeft een eigen alias, op rout.be of op je eigen domein, en een eigen bestemming en levenscyclus naast je profiel. Je kunt de bestemming wijzigen wanneer je wilt, terwijl de link dezelfde blijft. UTM-parameters houden bronnen en campagnes uit elkaar.",
        ],
      },
      {
        id: "statistics-without-cookies",
        title: "Statistieken zonder cookies",
        paragraphs: [
          "Het privacybeleid van ROUT beschrijft de scangegevens als grof en geanonimiseerd: een tijdstip, een locatie op landniveau en het soort toestel. Volledige IP-adressen van bezoekers worden nooit gelogd of bewaard, browserfingerprinting staat uit en er is geen reclameprofilering of tracking over sites heen. Statistieken hangen vast aan de levensduur van de link: een link verwijderen wist haar samengevoegde statistieken.",
          "ROUT is ook open over de transportlaag. Het oplossen van een dynamische link loopt noodzakelijk via netwerkknooppunten, waar het IP-adres en de User-Agent in het geheugen verwerkt worden voor de routering en de bescherming tegen aanvallen, zonder langdurige bewaring.",
        ],
      },
    ],
    limits: [
      "Een dynamische code blijft alleen werken zolang de korte link, je rechten, het domein en de routeringsdienst beschikbaar blijven. ROUT zegt zelf dat 'vervalt nooit' geen correcte garantie is.",
      "Verwijderde links, verlopen domeinen en onbeschikbare routering kunnen drukwerk onbruikbaar maken.",
      "'Zonder cookies' betekent niet automatisch dat er geen persoonsgegevens verwerkt worden; ROUT geeft geen algemene AVG-garantie voor de statistieken.",
      "ROUT merkt op dat AGPLv3 over de softwarelicentie gaat, niet automatisch over AVG-naleving.",
      "Voor de batch-engine en de API wordt geen onbeperkte enterprise-capaciteit beloofd.",
    ],
    faq: [
      {
        q: "Heb ik een account nodig om een QR-code te maken met ROUT?",
        a: "Niet voor een statische code: die maak en download je zonder account. Voor een dynamische code waarvan je de bestemming later wilt wijzigen, heb je wel een account nodig.",
      },
      {
        q: "Vervalt mijn ROUT QR-code?",
        a: "Een statische code niet: ze bevat haar inhoud rechtstreeks en werkt zonder ROUT. Een dynamische code werkt zolang haar link in je account bestaat en de routering erachter beschikbaar is.",
      },
      {
        q: "Wordt de inhoud van mijn QR-code naar een server gestuurd?",
        a: "Bij statische codes niet. ROUT zegt dat ze volledig in je browser gemaakt worden en dat URL's, contactkaarten, wifi-sleutels en IBAN's zijn servers nooit bereiken. Alleen wat je opslaat gaat naar je account.",
      },
      {
        q: "Wat meet ROUT precies bij een scan?",
        a: "Aantallen kliks en scans met een tijdstip, land en soort toestel, en bij campagnes de bron. Geen persoonlijke profielen, geen volledige IP-adressen en geen fingerprinting.",
      },
      {
        q: "Is ROUT een alternatief voor Bitly?",
        a: "ROUT stelt het voor als Europees alternatief zonder trackingcookies, en vraagt je om broncode, bewaartermijnen, doorverwijzingen, eigen domeinen en de actuele voorwaarden van beide diensten te bekijken.",
      },
    ],
  },

  verification: {
    metaTitle: "ROUT-verificatie en badges: wat elk ervan bewijst",
    metaDescription:
      "De twee verificatieniveaus van ROUT, echt mens en wettelijke identiteit, de vier badges en hun betekenis, en wat een badge of credential uitdrukkelijk niet bewijst.",
    eyebrow: "Vertrouwenssignalen",
    title: "Verificatie en badges",
    lead: "Een badge zegt iets specifieks. Deze pagina legt de twee niveaus van bevestiging in ROUT uit, de vier badges en wat elk ervan volgens ROUT niet bewijst.",
    answer:
      "ROUT kent twee niveaus van bevestiging. 'Echt mens' bewijst dat je één unieke persoon bent zonder je naam te onthullen; 'wettelijke identiteit' bevestigt je wettelijke naam op basis van een officieel document zoals een paspoort of eID. Vier badges tonen het resultaat, en ROUT benadrukt dat geen enkele ervan een reden is om iemand blind te vertrouwen.",
    facts: [
      "Echt mens: bevestigd door een verificatiedienst of een handmatige controle, zonder je naam te onthullen.",
      "Wettelijke identiteit: bevestigd met een paspoort of eID, bijvoorbeeld via itsme; dat bevestigt meteen ook dat je een echt mens bent.",
      "Een hoofdprofiel toont na wettelijke verificatie het blauwe vinkje en de wettelijke naam; een alias toont nooit een wettelijke naam.",
      "Vier badges: wit zegel (gekoppeld aan een mens), blauw (publieke identiteit), roze (creator) en zwart (geverifieerd bedrijf).",
      "Fooienpagina's en walletkaarten zijn alleen beschikbaar voor geverifieerde leden.",
      "Credentials van apps bestaan in drie soorten: badge, certificaat en diploma.",
    ],
    sections: [
      {
        id: "two-levels",
        title: "Twee niveaus van bevestiging",
        paragraphs: [
          "Jij kiest wat je wilt laten controleren. ROUT behandelt menselijke verificatie en verificatie van de wettelijke identiteit als verschillende signalen, niet als dezelfde belofte.",
        ],
        table: {
          cols: ["Niveau", "Wat het bewijst", "Hoe"],
          rows: [
            [
              "Echt mens",
              "Je bent één unieke persoon, zonder je naam te onthullen",
              "Een verificatiedienst of handmatige controle",
            ],
            [
              "Wettelijke identiteit",
              "Je wettelijke naam, uit een officieel document",
              "Paspoort of eID, bijvoorbeeld via itsme",
            ],
          ],
        },
      },
      {
        id: "four-badges",
        title: "Vier badges, vier betekenissen",
        paragraphs: [
          "ROUT vraagt lezers om niet alleen naar de kleur te kijken: de betekenis en de bron horen samen.",
        ],
        table: {
          cols: ["Badge", "Wat ze zegt", "Wat ze niet zegt"],
          rows: [
            [
              "Wit zegel",
              "Deze alias is gekoppeld aan een geverifieerd mens, zonder de wettelijke naam te tonen",
              "Dat berichten kloppen; het is geen reputatiescore",
            ],
            [
              "Blauw vinkje",
              "De publieke identiteit van het hoofdprofiel is geverifieerd",
              "Een beroepsvergunning, financiële garantie of aanbeveling door ROUT",
            ],
            [
              "Roze vinkje",
              "Creatorstatus, beheerd via een aanvraag",
              "Een garantie op kwaliteit van inhoud, bereik of samenwerkingen",
            ],
            [
              "Zwart vinkje",
              "De bedrijfsidentiteit is geverifieerd",
              "Een aanbeveling van producten, of dat iemand namens dat bedrijf mag handelen",
            ],
          ],
        },
      },
      {
        id: "credentials",
        title: "Eigen badges en credentials",
        paragraphs: [
          "Een eigen badge kan een club, familie, organisatie of andere uitgever voorstellen. Een diploma of certificaat is een verklaring van die uitgever en heeft niet de betekenis van een identiteitsbadge van ROUT. Op een publiek profiel staan gepubliceerde credentials gegroepeerd onder de naam van de app die ze uitgaf, zodat hun herkomst herkenbaar blijft.",
          "Publiceren is een aparte keuze: een ontvangen item verschijnt pas publiek na aanvaarding, op een publiek profiel, in een gepubliceerde app-sectie en met actieve toestemming voor de app. Ingetrokken items blijven buiten de publieke weergave.",
        ],
      },
      {
        id: "how-to-read-a-profile",
        title: "Hoe je een profiel beoordeelt",
        paragraphs: [
          "ROUT geeft drie stappen om een profiel te lezen, en herinnert eraan dat je bij gevoelige transacties altijd het domein, de context en de bevoegdheid van de contactpersoon controleert.",
        ],
        steps: [
          [
            "Lees de betekenis",
            "Open de uitleg bij de badge. Een naamcontrole, een koppeling aan een mens en eigenaarschap van een account zijn verschillende controles.",
          ],
          [
            "Controleer de bron",
            "Bij een eigen badge moet de herkomst duidelijk zijn. Een naam die op een officiële instantie lijkt, is geen bewijs van een band.",
          ],
          [
            "Controleer de context",
            "Gebruik een badge niet in plaats van een contract, diplomacontrole, leeftijdscontrole of betaalbeveiliging.",
          ],
        ],
      },
    ],
    limits: [
      "Een badge is nooit een reden om iemand blind te vertrouwen; het is geen reputatiescore, vergunning of aanbeveling door ROUT.",
      "Badges gelden niet voor altijd: intrekking, wijzigingen aan een account en nieuwe controles kunnen een signaal beïnvloeden.",
      "De huidige structuur voor app-credentials is geen volledige implementatie van W3C Verifiable Credentials.",
      "ROUT zegt dat een externe uitgifte-API en volledige aanvaardingscontroles nog niet beschikbaar zijn als geverifieerde dienst.",
      "Een titel en een mooi icoon bewijzen geen accreditatie; een visuele badge is niet automatisch een cryptografisch controleerbaar credential.",
    ],
    faq: [
      {
        q: "Kan ik mezelf een officieel vinkje geven op ROUT?",
        a: "Nee. Een profielveld, afbeelding of eigen badge kan geen officiële verificatiestatus geven. Die status wordt apart gecontroleerd.",
      },
      {
        q: "Waarom toont mijn alias niet dezelfde naam als mijn hoofdprofiel?",
        a: "Een alias kan er net zijn om je wettelijke naam privé te houden. Een koppeling aan een mens kan zichtbaar zijn zonder die naam te publiceren.",
      },
      {
        q: "Zijn ROUT-badges voor altijd geldig?",
        a: "Nee. Status en context kunnen veranderen. ROUT raadt aan de actuele uitleg te bekijken in plaats van een oude schermafbeelding.",
      },
      {
        q: "Bewijst een badge dat iemand uniek is?",
        a: "Niet elke badge. Het niveau 'echt mens' gaat over één unieke persoon zijn; andere badges zeggen iets over identiteit, creatorstatus of een bedrijf.",
      },
      {
        q: "Wat is er publiek te zien na wettelijke verificatie?",
        a: "Op je hoofdprofiel: het blauwe vinkje en je wettelijke naam. Op een alias: nooit je wettelijke naam.",
      },
    ],
  },

  creators: {
    metaTitle: "ROUT-boekingen, steunpagina's en anonieme vragen",
    metaDescription:
      "Hoe ROUT omgaat met boekingen met versleutelde gastgegevens, fooienpagina's die rechtstreeks naar je bank betalen en anonieme vragen met duidelijke grenzen.",
    eyebrow: "ROUT Bookings, Support en Questions",
    title: "Boekingen, steun en vragen",
    lead: "Drie hulpmiddelen maken van een profiel een plek waar mensen je kunnen boeken, bedanken en iets vragen. Deze pagina legt uit hoe elk werkt en waar de bescherming volgens ROUT ophoudt.",
    answer:
      "ROUT geeft creators en freelancers drie hulpmiddelen op hun profiel: een boekingspagina, een steunpagina voor fooien en een inbox voor anonieme vragen. Gastgegevens bij boekingen worden versleuteld in de browser van de gast, fooien gaan zonder commissie rechtstreeks naar je eigen bankrekening, en de afzender van een vraag wordt nooit aan de ontvanger getoond.",
    facts: [
      "Boekingen: bezoekers hebben geen account nodig, zien tijden in hun eigen tijdzone en houden een gekozen tijd 5 minuten vast.",
      "Naam, e-mail, notitie en antwoorden van de gast worden in de browser van de gast versleuteld met ML-KEM-1024 en X25519.",
      "Uit gekoppelde agenda's bewaart ROUT alleen wanneer je bezet bent, nooit titels, plaatsen of deelnemers.",
      "Steunpagina's tonen een SEPA-QR-code en je IBAN; ROUT heeft geen tussenrekening en neemt geen commissie.",
      "Anonieme vragen ontvangen staat standaard uit; de eigenaar kiest iedereen, leden of geverifieerde leden.",
      "Een vraag telt hoogstens 300 tekens; een antwoord hoogstens 1.000.",
    ],
    sections: [
      {
        id: "bookings",
        title: "Boekingen",
        paragraphs: [
          "Je maakt een afspraaktype met een duur, een plaats (video, adres of telefoon) en de keuze of je elk verzoek eerst zelf bevestigt. Je stelt werkuren en uitzonderingen in, en kunt je eigen agenda koppelen via een agendalink (ICS) of CalDAV. Bezoekers zien een maandkalender met vrije tijden, gegroepeerd per ochtend, middag en avond, in hun eigen tijdzone.",
          "Tot je regels horen pauzes voor en na afspraken, een minimale termijn vooraf, hoe ver vooruit mensen kunnen boeken en een maximum per dag, week of maand. Groepssessies hebben een vast aantal plaatsen, en in een workspace kan een afspraak naar één teamlid gaan, naar wie het eerst vrij is of naar alle leden samen. Elke boeking wordt gecontroleerd op het moment dat ze gemaakt wordt, zodat niemand dubbel geboekt wordt.",
        ],
      },
      {
        id: "encrypted-guest-details",
        title: "Versleutelde gastgegevens",
        paragraphs: [
          "ROUT beschrijft precies wat wel en niet verborgen blijft voor zijn eigen server. Elke versleutelde kopie wordt aangevuld tot 1, 4 of 16 KiB, zodat de grootte niet verraadt hoeveel iemand schreef. Omdat ROUT het e-mailadres van de gast niet kent, stuurt het geen bevestigingsmail; de gast krijgt een bevestigingspagina met een knop om de afspraak aan zijn agenda toe te voegen.",
        ],
        table: {
          cols: ["Versleuteld in de browser van de gast", "Zichtbaar voor de server"],
          rows: [
            ["Naam", "De gekozen tijd"],
            ["E-mailadres", "Het afspraaktype"],
            ["Notitie", "De tijdzone van de gast"],
            [
              "Elk antwoord op je vragen",
              "Status, betaalstatus en technische gegevens zoals een IP-adres",
            ],
          ],
        },
      },
      {
        id: "support-pages",
        title: "Steun- en betaalpagina's",
        paragraphs: [
          "ROUT verplaatst zelf nooit geld. Een steunpagina toont een EPC/SEPA-QR-code en je IBAN als tekst; een bezoeker scant die met zijn bankapp en bevestigt. Voor kaartbetalingen kun je je eigen Stripe- of Mollie-account koppelen. ROUT bewaart de sleutel versleuteld en gebruikt hem alleen op het moment van betaling, en voor Stripe aanvaardt het alleen beperkte sleutels.",
          "Om te voorkomen dat iemand betalingen omleidt via een gratis alias, vereist een steunpagina een geverifieerd account, en moet de naam van de rekeninghouder overeenkomen met je bevestigde wettelijke of goedgekeurde bedrijfsnaam.",
        ],
      },
      {
        id: "anonymous-questions",
        title: "Anonieme vragen",
        paragraphs: [
          "Je kunt vragen ontvangen via een blok op je profiel of een aparte vragenpagina. Ook als een account vereist is om te schrijven, worden accountgegevens nooit aan de ontvanger getoond. Een ontvangen vraag is niet automatisch publiek: ze verschijnt pas wanneer je ze samen met een antwoord publiceert. Je kunt een afzender dempen zonder te weten wie het is.",
          "Ghost Mode is optionele hulp voor de afzender: op verzoek stelt het een neutralere formulering voor, die de afzender naleest, aanpast of weggooit voor het verzenden. Voor leden jonger dan 16 vraagt ROUT toestemming aan een ouder of voogd, en de ouder kiest wie berichten mag sturen.",
        ],
        bullets: [
          "Berichten: hoogstens vijf per minuut en twintig per uur per IP-adres.",
          "Herschrijven met Ghost Mode: hoogstens drie per minuut en twintig per uur per IP-adres.",
          "Een verzendbevestiging is geen bewijs van aflevering of lezen.",
        ],
      },
    ],
    limits: [
      "ROUT zegt dat een echte boeking op de live site met deze versleuteling nog niet bevestigd is.",
      "De publieke sleutel van de host komt van de server van ROUT; zoals bij elke versleuteling in een webbrowser vertrouw je erop dat de server de juiste sleutel levert.",
      "Korte boekingsverzoeken van voor november 2026 blijven onversleuteld bewaard.",
      "Anoniem is niet onopspoorbaar: tekst, context en tijdstip kunnen iemand verraden, en limieten per IP-adres en een gehashte toestelcookie bestaan om misbruik te stoppen.",
      "Ghost Mode verbergt je identiteit niet en garandeert geen anonimiteit; herschrijven stuurt de tekst naar de ingestelde AI-dienst, standaard Infomaniak AI Tools.",
      "De vragen-inbox is geen noodkanaal en wordt niet beschreven als een end-to-end versleutelde berichtendienst.",
    ],
    faq: [
      {
        q: "Hebben bezoekers een ROUT-account nodig om een afspraak te boeken?",
        a: "Nee. Ze kiezen een tijd, vullen hun gegevens in en kunnen de afspraak aan hun eigen agenda toevoegen.",
      },
      {
        q: "Kan ROUT de gegevens lezen die gasten bij het boeken invullen?",
        a: "ROUT zegt dat naam, e-mail, notitie en antwoorden in de browser van de gast versleuteld worden en dat de server alleen versleutelde tekst bewaart. De tijd, het afspraaktype, de tijdzone en de status blijven leesbaar.",
      },
      {
        q: "Houdt ROUT een deel van mijn fooien?",
        a: "Nee. Het geld gaat van de bezoeker rechtstreeks naar je bankrekening, of naar je eigen Stripe- of Mollie-account. ROUT is geen tussenrekening en neemt geen commissie.",
      },
      {
        q: "Kan ik zien wie mij een anonieme vraag stuurde?",
        a: "Nee. ROUT toont de afzender nooit aan de ontvanger. Het waarschuwt afzenders wel dat de inhoud van een bericht hen nog herkenbaar kan maken.",
      },
      {
        q: "Kan ik Cal.com of Calendly blijven gebruiken?",
        a: "Ja. Je kunt op je profiel een kaart tonen met een boekingslink van Cal.com of Calendly; die dienst regelt dan de afspraken en bevestigingen.",
      },
    ],
  },

  workspaces: {
    metaTitle: "ROUT-workspaces en prijzen: plannen, rollen en domeinen",
    metaDescription:
      "Wat ROUT kost en hoe workspaces werken: gratis voor personen, vier workspaceplannen van € 0 tot € 19,99 per maand, vijf teamrollen en geverifieerde eigen domeinen.",
    eyebrow: "ROUT Workspaces",
    title: "Workspaces en prijzen",
    lead: "ROUT is gratis voor personen en vraagt organisaties te betalen voor gedeelde omgevingen. Deze pagina toont de plannen die ROUT publiceert, de vijf teamrollen en hoe een eigen domein geverifieerd wordt.",
    answer:
      "ROUT is gratis voor personen. Organisaties gebruiken workspaces: een aparte omgeving met een eigen pagina op rout.be/w/naam, een eigen ontwerp, QR-codes, teamrollen en eventueel een geverifieerd domein. ROUT noemt vier workspaceplannen, van Starter voor € 0 tot Max voor € 19,99 per maand.",
    facts: [
      "De homepage van ROUT beschrijft persoonlijk gebruik als 100% gratis, voor altijd.",
      "Vier workspaceplannen: Starter € 0, Core € 3,99, Pro € 7,99 en Max € 19,99 per maand.",
      "Wie jaarlijks betaalt, betaalt tien maandbedragen voor twaalf maanden.",
      "Verbruik telt per workspace, niet per persoon; je persoonlijke omgeving heeft eigen, aparte limieten.",
      "Vijf rollen: Eigenaar, Admin, Developer, Editor en Viewer, bij elke actie op de server gecontroleerd.",
      "Een eigen domein wordt geverifieerd met een TXT-record en kan maar bij één workspace tegelijk horen.",
    ],
    sections: [
      {
        id: "what-a-workspace-is",
        title: "Wat een workspace is",
        paragraphs: [
          "ROUT gebruikt een beeld om het uit te leggen: je persoonlijke identiteit is de sleutel, en een workspace is een gebouw waar je toegang toe hebt. Elke omgeving heeft eigen leden en eigen bestanden, QR-codes en apps. Van omgeving wisselen verandert niet wie je bent, en teamleden werken in de workspace zonder elkaars persoonlijke accounts te zien.",
          "ROUT raadt workspaces aan voor bureaus, creators met een merk en kleine bedrijven, bijvoorbeeld één workspace per klant.",
        ],
      },
      {
        id: "plans",
        title: "De plannen die ROUT publiceert",
        paragraphs: [
          "Een upgrade geldt meteen voor de hele workspace: alle leden krijgen de hogere limieten. Pro en Max geven daarnaast een workspace-adres zonder willekeurige toevoeging. Is de opslag vol, dan weigert ROUT nieuwe uploads tot je bestanden opruimt of een groter plan kiest.",
        ],
        table: {
          cols: ["Plan", "Prijs per maand", "Opslag", "QR-codes", "OAuth-apps"],
          rows: [
            ["Starter", "€ 0", "Geen", "5", "1"],
            ["Core", "€ 3,99", "5 GB", "50", "3"],
            ["Pro", "€ 7,99", "50 GB", "Onbeperkt", "10"],
            ["Max", "€ 19,99", "250 GB", "Onbeperkt", "Onbeperkt"],
          ],
        },
      },
      {
        id: "team-roles",
        title: "Vijf rollen, één regelset",
        paragraphs: [
          "Elke persoon in een workspace heeft precies één rol. Rollen wijzigen en leden verwijderen vraagt een extra bevestiging van je identiteit, en de laatste eigenaar kan niet verwijderd of gedegradeerd worden. Nodig je iemand uit via @gebruikersnaam, dan zie je nooit het e-mailadres van die persoon.",
        ],
        table: {
          cols: ["Rol", "Wat ze kan"],
          rows: [
            [
              "Eigenaar",
              "Eindverantwoordelijke: facturatie, eigenaarschap overdragen en de workspace verwijderen",
            ],
            [
              "Admin",
              "Dagelijks beheer: leden, rollen (behalve eigenaar), naam, eigen domein en developer-tools",
            ],
            [
              "Developer",
              "Developer Console: API-sleutels, webhooks en OAuth-apps van de workspace",
            ],
            ["Editor", "Onderhoudt de profielhub en maakt QR-codes en korte links"],
            ["Viewer", "Kan de profielhub en instellingen bekijken, niet bewerken"],
          ],
        },
      },
      {
        id: "custom-domains",
        title: "Je eigen domein verifiëren",
        paragraphs: [
          "Met een geverifieerd domein toont de workspacepagina jullie domein als officiële link en bewijs je bezoekers dat de workspace echt van jullie bedrijf is. Alleen een Eigenaar of Admin kan een domein koppelen. De verificatiewaarde is cryptografisch aan jullie workspace gebonden, zodat een andere workspace hetzelfde record niet kan hergebruiken.",
        ],
        steps: [
          [
            "Vul het domein in",
            "In Workspace, Instellingen, Domein, bijvoorbeeld link.bedrijf.be.",
          ],
          [
            "Kopieer het TXT-record",
            "ROUT toont een recordnaam (_rout.jouwdomein) en een unieke waarde.",
          ],
          ["Zet het bij je DNS-provider", "Maak een TXT-record met exact die naam en waarde."],
          ["Verifieer", "ROUT leest het record; klopt het, dan staat het domein als geverifieerd."],
        ],
      },
      {
        id: "keys-belong-to-the-workspace",
        title: "Sleutels horen bij de workspace",
        paragraphs: [
          "Een API-sleutel of OAuth-app die je maakt terwijl een workspace actief is, hoort bij die workspace, niet bij de persoon die hem maakte. Een integratie blijft daardoor zichtbaar en beheersbaar voor het team wanneer een developer vertrekt. ROUT raadt toch aan om sleutels bij vertrek te vervangen: maak een vervanger, werk je servers bij, test, en trek pas dan de oude sleutel in.",
        ],
      },
    ],
    limits: [
      "ROUT zegt dat betaalde limieten pas starten na een bevestigde betaling, en dat afrekenen vanuit de app nog niet live is.",
      "Het plan dat je kiest bij het maken van een workspace wordt bewaard als voorkeur; het activeert geen betaalde rechten.",
      "QR-codes en korte links zijn nog niet per rol afgeschermd: elk lid van een workspace kan ze maken.",
      "Eigen webhook-adressen registreren in de console wordt nog voorbereid.",
      "Volledig white-label QR-codes en korte links op je eigen domein horen bij de hogere plannen en hangen af van actieve rechten.",
      "De prijzen zijn die welke ROUT publiceerde toen we ze laatst controleerden; de eigen pagina's van ROUT zijn de referentie.",
    ],
    faq: [
      {
        q: "Is ROUT gratis?",
        a: "Voor personen wel: ROUT beschrijft persoonlijk gebruik als 100% gratis, voor altijd. Workspaces voor teams hebben een gratis Starter-plan en betaalde plannen vanaf € 3,99 per maand.",
      },
      {
        q: "Wat kost een ROUT-workspace?",
        a: "ROUT noemt Starter voor € 0, Core voor € 3,99, Pro voor € 7,99 en Max voor € 19,99 per maand. Betaal je jaarlijks, dan betaal je tien maandbedragen voor twaalf maanden.",
      },
      {
        q: "Ziet mijn team mijn persoonlijke profiel?",
        a: "Nee. Een workspace en een persoonlijk account zijn gescheiden omgevingen, en bij het wisselen worden tijdelijk bewaarde gegevens in je browser gewist.",
      },
      {
        q: "Wie kan het plan van een workspace wijzigen?",
        a: "Facturatie hoort bij de eigenaar van de workspace.",
      },
      {
        q: "Wat gebeurt er met API-sleutels als een developer vertrekt?",
        a: "Sleutels die in de workspace gemaakt zijn, blijven in de lijst van de workspace staan. ROUT raadt aan ze bij vertrek te vervangen, zodat de vertrokken persoon ze niet meer kan gebruiken.",
      },
    ],
  },

  developers: {
    metaTitle: "ROUT voor developers en AI-agents: OIDC, webhooks, MCP",
    metaDescription:
      "Hoe developers ROUT integreren: OpenID Connect met PKCE, ondertekende webhooks, een MCP-server voor AI-agents, llms.txt en machineleesbare profielen, met de grenzen.",
    eyebrow: "ROUT Developers",
    title: "Developers en AI-agents",
    lead: "ROUT documenteert zijn interfaces openlijk en is gebouwd om door machines gelezen te worden. Deze pagina vat de inlogintegratie, webhooks, de MCP-server en de regels voor AI-agents samen.",
    answer:
      "Developers voegen Inloggen met ROUT toe met eender welke standaardbibliotheek voor OpenID Connect, via de Authorization Code-flow met PKCE. ROUT ondertekent ook zijn webhooks, publiceert een OpenAPI-beschrijving en een llms.txt-gids, en draait een MCP-server op rout.be/api/mcp waarmee AI-agents publieke profielen kunnen lezen of een workspace kunnen voorbereiden die een mens moet opeisen.",
    facts: [
      "Een SDK is niet nodig: elke standaardbibliotheek voor OpenID Connect werkt.",
      "De discovery staat op rout.be/.well-known/openid-configuration; ROUT documenteert ES256-handtekeningen en de challenge-methode S256.",
      "Herken een gebruiker aan issuer en subject, nooit aan een e-mailadres.",
      "Webhooks dragen een header X-Rout-Signature: HMAC-SHA256 over het tijdstip en de ruwe body.",
      "De MCP-server staat op rout.be/api/mcp; een publiek profiel lezen vraagt geen aanmelding.",
      "Een profiel publiceren en identiteit verifiëren blijven altijd menselijke stappen.",
    ],
    sections: [
      {
        id: "sign-in-integration",
        title: "Inloggen met ROUT integreren",
        paragraphs: [
          "Je registreert je app in de ROUT Console met een herkenbare naam en exacte callback-adressen. ROUT is de issuer en jouw app de relying party. Een client-id is een herkenningsteken, geen geheim; een client secret hoort alleen op een vertrouwde server, en browser- of mobiele apps steunen op PKCE.",
        ],
        steps: [
          ["Ontdek de issuer", "Lees /.well-known/openid-configuration van de echte issuer."],
          [
            "Start het verzoek",
            "Genereer per verzoek een state, een nonce en een PKCE-verifier, met de S256-challenge.",
          ],
          [
            "Verwerk de callback",
            "Controleer de state en wissel de eenmalige code in met de oorspronkelijke verifier.",
          ],
          [
            "Valideer het token",
            "Controleer issuer, audience, nonce, handtekening en geldigheid, en maak dan je eigen sessie.",
          ],
        ],
      },
      {
        id: "scopes",
        title: "Scopes en claims",
        paragraphs: [
          "ROUT raadt aan om alleen de gegevens te vragen die een app echt nodig heeft, en aparte clientregistraties te gebruiken voor test en productie.",
        ],
        table: {
          cols: ["Scope", "Betekenis", "Regel voor je integratie"],
          rows: [
            [
              "openid",
              "De OpenID Connect-identiteit",
              "Verplicht; gebruik issuer plus subject als externe sleutel",
            ],
            [
              "profile",
              "Toegestane profielinformatie",
              "Behandel naam en avatar als veranderlijke weergave",
            ],
            [
              "email",
              "Het gedeelde adres en de verificatiestatus",
              "Het kan een alias of doorstuuradres zijn; ga niet uit van een hoofdadres",
            ],
          ],
        },
      },
      {
        id: "webhooks",
        title: "Ondertekende webhooks",
        paragraphs: [
          "Kiest een lid een nieuw e-mailadres, dan kan ROUT dat melden aan de apps die het lid uitdrukkelijk selecteert. Het bericht bevat de app-specifieke code van het lid, dus je koppelt daarop en nooit op e-mail. De header X-Rout-Signature bevat een tijdstip en een HMAC-SHA256-handtekening, berekend met je webhookgeheim over het tijdstip, een punt en de ruwe body; controleer die op de ruwe body voor je ze verwerkt.",
          "Een webhook-adres moet https op poort 443 gebruiken, zonder inloggegevens in het adres, en mag niet naar localhost, interne namen of private IP-adressen wijzen. ROUT volgt geen doorverwijzingen.",
        ],
      },
      {
        id: "mcp-and-agents",
        title: "De MCP-server en AI-agents",
        paragraphs: [
          "ROUT draait een Model Context Protocol-server op rout.be/api/mcp. Agents handelen alleen voor een mens die toestemming gaf: een lid kent scopes toe op rout.be/connect, en een toegangstoken met agent-scopes is hoogstens één uur geldig. De basisregel van ROUT voor agents is om een gebruiker nooit namens ROUT om een wachtwoord of e-mailadres te vragen.",
          "Een agent kan ook zonder account een volledige workspace voorbereiden, in een sandbox: hij lost een proof-of-work-opgave op, ontwerpt een profielconcept en bereidt tot drie login-apps voor. Niets is publiek tot een mens de workspace opeist met een claimlink, QR-code of claimcode.",
        ],
        table: {
          cols: ["MCP-tool", "Wat ze doet", "Vereist"],
          rows: [
            [
              "rout_read_profile",
              "Geeft publieke JSON-LD van een profiel terug",
              "Geen aanmelding",
            ],
            [
              "rout_generate_qr",
              "Maakt een gevolgde QR-code of korte link binnen de planlimieten",
              "Scope assets:write",
            ],
            [
              "rout_create_draft",
              "Bereidt een ongepubliceerd Studio-concept voor",
              "Scope profile:draft",
            ],
            [
              "rout_provision_workspace",
              "Maakt een workspace zonder eigenaar met een eenmalig claimadres",
              "Scope assets:write",
            ],
          ],
        },
      },
      {
        id: "machine-readable",
        title: "Machineleesbaar van opzet",
        paragraphs: [
          "ROUT publiceert meerdere documenten voor tools en assistenten, en elk publiek profieladres dat je opvraagt met de header Accept: application/json geeft schema.org JSON-LD terug in plaats van HTML. Dashboards, de Studio-editor en interne interfaces zijn uitgesloten in robots.txt; privacy-aliassen staan niet in de sitemap.",
        ],
        bullets: [
          "Gids voor assistenten: rout.be/llms.txt en rout.be/llms-full.txt",
          "OpenID-configuratie: rout.be/.well-known/openid-configuration",
          "OpenAPI-beschrijving: rout.be/.well-known/openapi.json",
          "Instructies voor agents: rout.be/.well-known/rout-agent.json",
        ],
      },
    ],
    limits: [
      "De OpenID Connect-pagina van ROUT beschrijft een implementatie in fase 1 en zegt dat een beschrijving van het protocol geen garantie op beschikbaarheid is; ze vraagt developers om met een echt account te testen voor ze live gaan.",
      "De verzending van e-mailwebhooks is 'best effort', met een time-out van vijf seconden en geen bewezen duurzame wachtrij voor nieuwe pogingen; een verstuurd bericht bewijst geen ontvangst.",
      "Het label ai_ready op documentatie is metadata, geen machtiging: het geeft geen toegang tot privégegevens.",
      "Er is nog geen gemachtigd eindpunt om vanuit een app credentials uit te geven.",
      "Een niet-opgeëiste agent-workspace wordt automatisch verwijderd: de agentgids van ROUT zegt na 24 uur, de pagina over AI-agents zegt 48 uur.",
      "ROUT zegt zelf geen ongecontroleerde, kant-en-klare vervanger voor Auth0 te zijn.",
    ],
    faq: [
      {
        q: "Heb ik een SDK van ROUT nodig?",
        a: "Nee. Elke standaardbibliotheek voor OpenID Connect werkt. ROUT raadt aan een onderhouden bibliotheek te gebruiken in plaats van zelf tokens te valideren.",
      },
      {
        q: "Krijg ik de echte e-mailadressen van gebruikers?",
        a: "Alleen als de gebruiker daarvoor kiest. Anders krijg je een privé-doorstuuradres; gebruik e-mail dus nooit als sleutel voor een account.",
      },
      {
        q: "Kan een AI-agent een ROUT-account aanmaken?",
        a: "Een agent kan in een sandbox een workspace voorbereiden, met een profielontwerp en tot drie login-apps. Een mens eist die daarna op met een code en wordt eigenaar. Publiceren en identiteit verifiëren blijven menselijke stappen.",
      },
      {
        q: "Hoe controleer ik een webhook van ROUT?",
        a: "Bereken HMAC-SHA256 met je webhookgeheim over het tijdstip, een punt en de ruwe body van het verzoek, vergelijk die in constante tijd met de v1-waarde in X-Rout-Signature en weiger oude tijdstippen.",
      },
      {
        q: "Waar staat de MCP-server van ROUT?",
        a: "Op rout.be/api/mcp. Publieke profielen lezen vraagt geen aanmelding; schrijfacties vragen een token met de juiste scope, toegekend door een mens.",
      },
    ],
  },

  privacy: {
    metaTitle: "ROUT-privacy en beveiliging: wat bewaard en versleuteld is",
    metaDescription:
      "Wat ROUT zegt over privacy en beveiliging: geen reclametrackers, gegevens in de EER, versleutelde boekingen, de leveranciers die het noemt en de grenzen van zijn claims.",
    eyebrow: "Vertrouwen en veiligheid",
    title: "Privacy en beveiliging",
    lead: "ROUT publiceert een privacybeleid, een trustcenter en een reeks veiligheidsartikelen. Deze pagina bundelt wat daarin staat over wat bewaard wordt, wat versleuteld is, waar gegevens staan en wat onbewezen blijft.",
    answer:
      "ROUT zegt dat het geen reclametrackers gebruikt en geen persoonsgegevens verkoopt. Statische QR-codes worden volledig in de browser gemaakt, accountgegevens staan op beheerde PostgreSQL binnen de Europese Economische Ruimte, en specifieke gegevens zoals gastgegevens bij boekingen worden versleuteld voor ze de server bereiken. ROUT is even duidelijk dat het geen blinde infrastructuur is en dat niets hiervan een externe audit is.",
    facts: [
      "Verwerkingsverantwoordelijke: een individuele maker gevestigd in Brussel, België; privacycontact contact@rout.be.",
      "Toezichthouder: de Belgische Gegevensbeschermingsautoriteit (GBA/APD) in Brussel.",
      "Het privacybeleid van ROUT plaatst primaire databases, automatische back-ups en routeringsproxy's binnen de EER.",
      "Sleutels van gekoppelde externe diensten worden versleuteld bewaard met AES-256-GCM.",
      "Uit gekoppelde agenda's blijven alleen anonieme vrij/bezet-blokken over, nooit titels, deelnemers of locaties.",
      "Verzoeken van betrokkenen worden binnen één kalendermaand beantwoord.",
    ],
    sections: [
      {
        id: "what-is-stored",
        title: "Wat ROUT bewaart en wat niet",
        paragraphs: [
          "Het trustcenter van ROUT somt per domein op wat bewaard wordt en wat niet. Afbeeldingen van derden op publieke pagina's lopen via de eigen proxy van ROUT, zodat het IP-adres van een bezoeker die diensten niet bereikt.",
        ],
        table: {
          cols: ["Domein", "Bewaard", "Niet bewaard"],
          rows: [
            [
              "Agenda",
              "Begin en einde van bezette blokken, een gehashte afspraak-id",
              "Titels, beschrijvingen, deelnemers, locaties en vergaderlinks",
            ],
            [
              "Inloggen",
              "Je account en de scopes die je goedkeurde, versleutelde koppelsleutels",
              "Reclame- of trackingprofielen, gegevens buiten goedgekeurde scopes",
            ],
            [
              "Donaties",
              "Niets van het geld zelf",
              "Kopieën van gedoneerd geld; betalingen gaan per EPC-QR rechtstreeks naar de bank van de creator",
            ],
            [
              "Teams",
              "Je rol per workspace, bestanden met hun eigen bereik",
              "Gedeelde caches tussen persoonlijk en workspace",
            ],
          ],
        },
      },
      {
        id: "encryption",
        title: "Wat versleuteld is, en hoe",
        paragraphs: [
          "Gastgegevens bij boekingen worden in de browser van de gast versleuteld voor de boekingssleutel van de host met ML-KEM-1024 samen met X25519; de server bewaart alleen versleutelde tekst en weigert onversleutelde gastgegevens.",
          "Het optionele versleutelde logboek gebruikt sleutels die in de browser gemaakt worden: RSA-OAEP met sleutels van 3072 bits beschermt de envelop en AES-256-GCM beschermt de inhoud. De server bewaart publieke sleutels en versleutelde gegevens, nooit een onversleutelde privésleutel. Een logboeksleutel verliezen mag het account niet blokkeren, al kan oudere inhoud dan onleesbaar blijven.",
        ],
      },
      {
        id: "where-data-lives",
        title: "Waar gegevens staan en welke leveranciers ROUT noemt",
        paragraphs: [
          "Het privacybeleid verbindt zich ertoe primaire databases, back-ups en routeringsproxy's binnen de Europese Economische Ruimte te houden, en versleutelde boekingsverzoeken staan in de opslag van Scaleway in Parijs. ROUT publiceert ook de infrastructuur waarvoor het betaalt en noemt dat betaalde leveranciers, geen partnerschappen.",
        ],
        table: {
          cols: ["Leverancier", "Rol", "Zetel, zoals ROUT die vermeldt"],
          rows: [
            ["Infomaniak", "E-mail", "Zwitserland"],
            ["Scaleway", "Bestandsopslag", "Frankrijk"],
            ["Brevo", "E-mail", "Frankrijk"],
            ["bunq", "Bankrekening", "Nederland"],
            ["Didit", "Identiteitscontroles", "Spanje"],
            ["Neon", "Database", "Verenigde Staten"],
          ],
        },
      },
      {
        id: "evidence",
        title: "Het bewijs dat ROUT publiceert",
        paragraphs: [
          "In plaats van een certificaat publiceert ROUT de stand van zijn eigen controles, met telkens ernaast wat nog openstaat.",
        ],
        bullets: [
          "Databaseregels: 1.170 van de 1.210 bewijsverplichtingen bewezen met de Z3-solver; 10 bewust vrijgegeven, 30 op de servergrens en 0 onbewezen.",
          "Tijdmetingen: 1.000.000 metingen per bewerking voor X25519, ML-KEM-1024, vergelijking in constante tijd en AES-256-GCM, allemaal onder de drempel, met 4,08 als hoogste waarde.",
          "Serverfuncties: een automatische test faalt voor elke nieuwe functie die niet controleert wie het vraagt.",
        ],
      },
      {
        id: "your-rights",
        title: "Je rechten en gegevens verwijderen",
        paragraphs: [
          "Het privacybeleid beschrijft de export van een machineleesbare kopie van je gegevens, het zelf verwijderen van accounts en links, het recht op beperking of bezwaar, en het recht om klacht in te dienen bij de Belgische autoriteit. Je kunt elke gekoppelde dienst loskoppelen in de Studio, waarna de tokens verwijderd worden.",
        ],
      },
    ],
    limits: [
      "In de woorden van ROUT zelf: een geslaagde test is geen garantie, en niets hiervan is een externe audit.",
      "Een gewone aanmelding is zichtbaar voor ROUT. Opgeslagen inhoud versleutelen maakt de infrastructuur niet blind voor het verkeer dat ze verwerkt.",
      "RSA-OAEP en ES256 zijn geen post-quantumalgoritmes; alleen de versleuteling van gastgegevens bij boekingen is hybride.",
      "De compliancepagina van ROUT zegt dat ze een beoordelingskader is, geen certificaat of algemene verklaring van volledige naleving.",
      "ROUT merkt op dat een Europese regio alleen geen naleving of volledige onafhankelijkheid bewijst, en zijn leverancierslijst vermeldt de Verenigde Staten als zetel van zijn databaseleverancier.",
      "Een account verwijderen is meer dan één rij uit een database wissen: bestanden, externe diensten en back-ups volgen een eigen proces, dat volgens ROUT nog onafhankelijk bevestigd moet worden.",
    ],
    faq: [
      {
        q: "Verkoopt ROUT mijn gegevens of gebruikt het trackers?",
        a: "ROUT zegt dat er geen reclametrackers zijn, geen reclameprofilering en geen verkoop van persoonsgegevens. Functionele sessiecookies blijven nodig om in te loggen.",
      },
      {
        q: "Waar bewaart ROUT gegevens?",
        a: "Volgens het privacybeleid op beheerde PostgreSQL binnen de Europese Economische Ruimte, met back-ups en routeringsproxy's ook in de EER. Bestanden staan bij Scaleway in Frankrijk.",
      },
      {
        q: "Voldoet ROUT aan de AVG?",
        a: "Het privacybeleid van ROUT is opgebouwd rond de AVG: het noemt de verwerkingsverantwoordelijke, de rechtsgronden en de Belgische toezichthouder. De compliancepagina voegt eraan toe dat ROUT geen certificaat of algemene verklaring van volledige naleving geeft.",
      },
      {
        q: "Is ROUT post-quantumveilig?",
        a: "Niet in zijn geheel. ROUT zegt dat de versleuteling van gastgegevens bij boekingen ML-KEM-1024 combineert met X25519, terwijl inlogtokens ES256 gebruiken, dat niet post-quantumveilig is.",
      },
      {
        q: "Is ROUT extern geaudit?",
        a: "Volgens ROUT niet: het publiceert zijn eigen tests en formele bewijzen en zegt dat niets hiervan een externe audit is.",
      },
    ],
  },

  "open-source": {
    metaTitle: "ROUT is open source: AGPL-3.0 en zelf hosten uitgelegd",
    metaDescription:
      "ROUT is open source onder AGPL-3.0-or-later. Wat netwerk-copyleft betekent, wat er in de openbare repository staat en wat een eigen installatie vraagt.",
    eyebrow: "Open source",
    title: "Open source en zelf hosten",
    lead: "ROUT publiceert zijn code en beschrijft hoe je die zelf draait. Deze pagina legt de licentie uit, de stappen om zelf te hosten en wat ROUT onder soevereiniteit verstaat.",
    answer:
      "ROUT is open source onder de GNU Affero General Public License, versie 3 of later (AGPL-3.0-or-later). Iedereen kan de code lezen in de openbare repository, en wie een aangepaste versie als netwerkdienst draait, moet die aanpassingen publiceren. ROUT beschrijft ook hoe je een eigen installatie draait op je eigen domein en database.",
    facts: [
      "Licentie: AGPL-3.0-or-later, een licentie met netwerk-copyleft.",
      "Broncode: github.com/Routbe/routbe-main-website.",
      "Zelf hosten vraagt Node.js 18 of nieuwer of Bun 1.0 of nieuwer, een Postgres-database en een domein met toegang tot de DNS.",
      "Een statische QR-code blijft werken, zelfs als de dienst verdwijnt.",
      "Je kunt je eigen identiteitsdienst meebrengen, zoals Keycloak, Authentik of Authelia.",
      "ROUT is opgericht door Jona Zeno Delplanche en wordt beheerd vanuit Brussel, België.",
    ],
    sections: [
      {
        id: "the-licence",
        title: "Wat AGPL-3.0-or-later betekent",
        paragraphs: [
          "De AGPL is een copyleft-licentie met een netwerkclausule. Je mag de code lezen, gebruiken en aanpassen, en als je een aangepaste versie via een netwerk aan anderen aanbiedt, moet je hun de bijbehorende broncode aanbieden. ROUT zegt het zo: elke gehoste afsplitsing moet haar aanpassingen publiceren, zodat de garanties met de code meereizen.",
          "ROUT voegt twee kanttekeningen toe: de eigenlijke licentietekst gaat voor op elke samenvatting, en zijn pagina is geen juridisch advies.",
        ],
      },
      {
        id: "self-hosting",
        title: "Je eigen installatie draaien",
        paragraphs: [
          "ROUT noemt zelf hosten een volwaardige weg, geen bijzaak: jouw domein, jouw database, jouw gegevens. De gids telt zeven stappen.",
        ],
        steps: [
          [
            "Kloon de repository",
            "Haal de broncode op en installeer de afhankelijkheden met Bun of npm.",
          ],
          ["Maak een database", "Een Postgres-compatibel project met zijn verbindingsadres."],
          [
            "Stel de omgeving in",
            "Geheimen voor de server horen bij je host, nooit in de repository.",
          ],
          [
            "Voer de migraties uit",
            "Pas de SQL-bestanden in de map db toe voor tabellen, beveiliging per rij en rechten.",
          ],
          ["Start de ontwikkelserver", "De app draait lokaal en herlaadt bij wijzigingen."],
          ["Zet live", "Bouw de productieversie en laat je eigen domein ernaar wijzen."],
          [
            "Houd je afsplitsing in orde",
            "Publiceer de broncode van je aangepaste versie en behoud de naamsvermelding en licentie.",
          ],
        ],
      },
      {
        id: "sovereignty",
        title: "Wat ROUT onder soevereiniteit verstaat",
        paragraphs: [
          "Voor ROUT hoort bij controle ook de mogelijkheid om van leverancier te veranderen. Open protocollen maken verzoeken van apps en gedeelde gegevens uitdrukkelijk; toegang tot de broncode ondersteunt nakijken en verhuizen; en gescheiden verantwoordelijkheden voor database, opslag en hosting beperken afhankelijkheid.",
          "De soevereiniteitsnota noemt vier pijlers: de QR-generator die lokaal in de browser draait, infrastructuur binnen de Europese Economische Ruimte, inloggen met passkeys en eventueel je eigen identiteitsdienst, en de AGPL-licentie.",
        ],
      },
      {
        id: "ecosystem",
        title: "ROUT en delplanche.cloud",
        paragraphs: [
          "ROUT en delplanche.cloud hebben dezelfde oprichter, Jona Zeno Delplanche. ROUT noemt hem als oprichter in zijn eigen gestructureerde gegevens en verwijst naar delplanche.cloud als zijn website, en de ecosysteempagina noemt delplanche.cloud rechtstreeks: de gedeelde visie kiest voor open protocollen en onafhankelijke hosting.",
          "De voorwaarden van ROUT beschrijven het als een onafhankelijk infrastructuurproject voor developers, beheerd door een natuurlijke persoon gevestigd in Brussel, België. De twee projecten hebben een andere taak: delplanche.cloud is een infrastructuurdesk voor Zwitserse hosting, en ROUT is de identiteitslaag.",
        ],
      },
    ],
    limits: [
      "De licentietekst gaat voor; de samenvatting van ROUT, en deze pagina, zijn geen juridisch advies.",
      "Openbare broncode is geen bewijs van een audit of een veiligheidscertificaat.",
      "Zelf hosten betekent zelf het beheer doen: updates, geheimen, databaserechten, opslag, mail, back-ups en incidenten.",
      "Geen onafhankelijkheid is absoluut: domeinregistrars, hosting en optionele inlogaanbieders blijven afhankelijkheden.",
      "ROUT merkt op dat zijn band met delplanche.cloud niet bewijst dat elke onderliggende leverancier dezelfde juridische of technische eigenschappen heeft.",
    ],
    faq: [
      {
        q: "Is ROUT open source?",
        a: "Ja. ROUT heeft de licentie AGPL-3.0-or-later en de broncode staat openbaar op GitHub.",
      },
      {
        q: "Kan ik ROUT zelf hosten?",
        a: "Ja. ROUT publiceert een gids om zelf te hosten. Je hebt Node.js 18 of nieuwer of Bun 1.0 of nieuwer nodig, een Postgres-database en een domein met toegang tot de DNS, en je neemt het beheer zelf op je.",
      },
      {
        q: "Wat moet ik doen als ik ROUT aanpas en voor anderen draai?",
        a: "Onder de AGPL moet je de broncode publiceren van de aangepaste versie die je via een netwerk aanbiedt, en de naamsvermelding en licentie van ROUT behouden. De licentietekst zelf is de referentie.",
      },
      {
        q: "Betekent open source dat ROUT geaudit is?",
        a: "Nee. ROUT zegt dat openbare broncode geen bewijs is van een audit of een veiligheidscertificaat.",
      },
      {
        q: "Wie zit er achter ROUT?",
        a: "ROUT is opgericht door Jona Zeno Delplanche en wordt beheerd vanuit Brussel, België, als onafhankelijk project van een natuurlijke persoon. Hij geeft ook delplanche.cloud uit.",
      },
    ],
  },
};
