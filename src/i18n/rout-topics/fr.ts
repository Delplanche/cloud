import type { RoutTopic, RoutTopicKey } from "../rout-topics";

/**
 * Textes français des pages détaillées sur ROUT. Chaque affirmation provient
 * des publications de ROUT listées dans ROUT_TOPIC_SOURCES ; à garder alignés
 * avec en.ts et nl.ts.
 */
export const topics: Record<RoutTopicKey, RoutTopic> = {
  identity: {
    metaTitle: "Se connecter avec ROUT : passkeys et OpenID Connect",
    metaDescription:
      "Comment fonctionne la connexion avec ROUT : passkeys au lieu de mots de passe, OpenID Connect avec PKCE, un identifiant par application et des relais e-mail privés.",
    eyebrow: "ROUT ID",
    title: "Se connecter avec ROUT",
    lead: "ROUT ID est un compte unique pour ROUT lui-même et pour d'autres applications. Cette page explique comment fonctionne la connexion, ce qu'une application peut ou ne peut pas apprendre sur vous, et où ROUT fixe ses propres limites.",
    answer:
      "Se connecter avec ROUT est le service de connexion de ROUT (rout.be). Vous vous connectez avec une passkey au lieu d'un mot de passe, et d'autres applications peuvent accepter votre ROUT ID grâce au standard ouvert OpenID Connect. Chaque application reçoit son propre identifiant pour vous et uniquement les données que vous approuvez sur l'écran de consentement.",
    facts: [
      "La connexion repose sur les passkeys, qui s'appuient sur la sécurité de votre propre appareil.",
      "Les autres applications se connectent via OpenID Connect standard, avec le flux Authorization Code et PKCE.",
      "Chaque application reçoit son propre identifiant pour vous : deux applications ne peuvent donc pas vous relier.",
      "Vous choisissez l'adresse e-mail qu'une application reçoit : votre adresse réelle ou un relais privé.",
      "Une application ne voit jamais vos autres comptes, les autres applications que vous utilisez, vos clés de paiement, vos documents ou vos alias.",
      "Vous pouvez consulter et déconnecter les applications connectées sous Compte et sécurité.",
    ],
    sections: [
      {
        id: "fonctionnement",
        title: "Comment fonctionne la connexion",
        paragraphs: [
          "Une passkey est enregistrée sur votre appareil ou dans votre gestionnaire de mots de passe et se déverrouille avec votre empreinte, votre visage ou le code de l'appareil. Il n'existe aucun mot de passe qui puisse fuiter ou être hameçonné. Pour les modifications irréversibles, comme la fusion de comptes ou le changement des réglages de double authentification, ROUT demande en plus de votre session un code à six chiffres à usage unique envoyé par e-mail.",
          "Vous pouvez aussi relier Google, Apple, Bluesky, Mastodon et d'autres comptes comme moyens de connexion supplémentaires. Un compte dont l'adresse e-mail n'a pas été vérifiée par son fournisseur n'est relié qu'après la saisie d'un code reçu par e-mail : personne ne peut donc s'emparer d'un compte en tapant votre adresse.",
        ],
        steps: [
          ["Créez votre passkey", "Une seule confirmation avec votre empreinte ou votre visage."],
          ["Choisissez Se connecter avec ROUT", "Dans toute application qui prend ROUT en charge."],
          [
            "Ne partagez que le nécessaire",
            "Cochez ce que l'application peut voir. Le reste demeure chez vous.",
          ],
        ],
      },
      {
        id: "ce-que-voient-les-applications",
        title: "Ce qu'une application peut voir ou non",
        paragraphs: [
          "La première fois que vous vous connectez à une application avec ROUT, un écran de consentement indique quelles données l'application demande. Une application ne reçoit jamais plus que ce que vous autorisez, et vous pouvez retirer l'accès par la suite.",
        ],
        table: {
          cols: ["Une application peut recevoir", "Une application ne reçoit jamais"],
          rows: [
            [
              "Son propre code pour vous, valable uniquement chez elle",
              "Votre code auprès d'une autre application",
            ],
            [
              "Votre nom et votre photo de profil, si vous l'autorisez",
              "Vos autres comptes, comme Google ou GitHub",
            ],
            [
              "L'adresse e-mail que vous choisissez : réelle ou relais privé",
              "Les autres applications que vous utilisez",
            ],
            [
              "Une preuve supplémentaire telle que « ceci est une personne réelle », uniquement si vous l'approuvez séparément",
              "Vos clés de paiement, vos documents ou vos alias anonymes",
            ],
          ],
        },
      },
      {
        id: "identifiants-par-application",
        title: "Un identifiant distinct par application",
        paragraphs: [
          "ROUT utilise ce qu'OpenID Connect appelle des identifiants de sujet par paire (pairwise). L'identifiant qu'une application reçoit est lié à cette application : il est inutilisable ailleurs, et deux applications ne peuvent pas recouper leurs données pour reconnaître la même personne.",
          "Le même principe vaut pour l'e-mail. Pour chaque application, vous choisissez entre votre adresse réelle et une adresse de relais privée. Si vous changez d'adresse plus tard, ROUT n'en informe que les applications que vous cochez, et un relais privé n'est jamais remplacé silencieusement par votre adresse réelle.",
        ],
      },
      {
        id: "consentement-progressif",
        title: "Ne demander davantage que lorsque c'est nécessaire",
        paragraphs: [
          "ROUT recommande aux applications de commencer petit et de ne demander les données sensibles qu'au moment où elles en ont besoin. L'écran de consentement n'affiche alors que ce qui est nouveau. Chaque divulgation sensible est journalisée, afin que les membres puissent voir qui a reçu quoi.",
        ],
        table: {
          cols: ["Scope", "Ce que l'application obtient", "Condition"],
          rows: [
            [
              "sybil:verify",
              "La preuve qu'il s'agit d'une seule personne réelle",
              "Niveau de vérification 1 ou 2",
            ],
            ["identity:legal_name", "Nom légal", "Niveau de vérification 2"],
            [
              "identity:national_id",
              "Numéro d'identification national",
              "Niveau 2, un partenaire KYC de confiance et une confirmation récente",
            ],
          ],
        },
      },
      {
        id: "correspondance-par-hachage",
        title: "Reconnaître un client existant sans partager de listes",
        paragraphs: [
          "Une application connaît parfois déjà un client par son e-mail ou son identifiant GitHub. Avec ce que ROUT appelle le Blind Hash Matching, l'application ne demande jamais à ROUT quels comptes possède une personne. Elle envoie des empreintes (hashes) de ce qu'elle connaît déjà, dans la partie de l'adresse située après le #, qui n'est jamais transmise aux serveurs. Le navigateur du membre les compare localement, et seule l'identité que le membre confirme est renvoyée.",
          "L'application n'obtient aucune liste de comptes liés, aucun signal indiquant qu'une empreinte ne correspondait pas, et aucune correspondance sans consentement.",
        ],
      },
    ],
    limits: [
      "ROUT n'est pas un fournisseur d'identité aveugle. Les demandes de connexion, les sessions, le consentement et l'émission des jetons sont visibles pour ROUT ; les identifiants par paire limitent le recoupement par les applications, pas par ROUT.",
      "La page de ROUT destinée aux développeurs sur OpenID Connect décrit une implémentation de phase 1 et précise qu'une description de protocole n'est pas une garantie de disponibilité.",
      "Les jetons sont signés avec ES256, qui n'est pas un algorithme post-quantique ; ROUT indique que la signature hybride post-quantique est actuellement désactivée.",
      "Récupérer un compte et déchiffrer un registre chiffré sont deux choses différentes. Sans clé de registre utilisable, les contenus plus anciens peuvent rester illisibles.",
      "Une session chez ROUT n'est pas automatiquement une session dans une autre application ; celle-ci effectue toujours ses propres contrôles.",
    ],
    faq: [
      {
        q: "Que se passe-t-il si je perds mon téléphone ?",
        a: "ROUT indique que vous pouvez configurer plusieurs passkeys, une application d'authentification et des codes de récupération. Les actions sensibles demandent toujours une nouvelle confirmation. ROUT conseille aussi de ne pas supprimer votre dernier moyen de connexion utilisable sans avoir vérifié une alternative qui fonctionne.",
      },
      {
        q: "Les applications peuvent-elles me suivre d'un site à l'autre avec mon ROUT ID ?",
        a: "Non. Chaque application reçoit son propre identifiant pour vous : deux applications ne peuvent donc pas vous relier entre elles via ROUT.",
      },
      {
        q: "ROUT voit-il quelles applications j'utilise ?",
        a: "ROUT voit les applications auxquelles vous vous connectez avec ROUT, puisqu'il délivre la connexion. Elles figurent dans votre aperçu pour que vous puissiez les révoquer. Les applications, elles, n'apprennent jamais quelles autres applications vous utilisez.",
      },
      {
        q: "Les applications reçoivent-elles ma véritable adresse e-mail ?",
        a: "Seulement si vous le choisissez. Sinon, l'application reçoit une adresse de relais privée qui vous transfère les messages.",
      },
      {
        q: "Se connecter avec ROUT remplace-t-il Auth0 ?",
        a: "ROUT le présente comme une alternative, et ajoute qu'il ne s'agit pas d'un équivalent interchangeable sans vérification : la prise en charge des protocoles, la maintenance de sécurité, la localisation des données et les procédures de récupération doivent d'abord être examinées.",
      },
    ],
  },

  card: {
    metaTitle: "ROUT Card et Wallet : les trois cartes expliquées",
    metaDescription:
      "Comment fonctionne la ROUT Card : deux faces, trois cartes distinctes dans Apple ou Google Wallet, des codes éphémères et ce qui attend encore une approbation.",
    eyebrow: "ROUT Card",
    title: "La ROUT Card et le Wallet",
    lead: "ROUT sépare votre carte de visite de votre clé. Cette page explique les trois cartes, le rôle de chaque face, ce qui se passe en cas de perte et ce qui n'est pas encore disponible.",
    answer:
      "La ROUT Card est la carte sécurisée de ROUT pour les paiements et les accès. Elle côtoie deux cartes de profil ordinaires dans Apple ou Google Wallet, de sorte qu'une carte de visite et une clé de paiement ne partagent jamais la même carte. Seuls les membres vérifiés peuvent créer des cartes, et ROUT précise que la carte sécurisée attend encore l'approbation NFC de Google et d'Apple.",
    facts: [
      "Trois cartes : la carte ROUT (Sovereign Key), une carte de profil public et une carte de profil alias.",
      "Le grand QR code au recto ouvre un profil. Il ne donne jamais d'accès et ne permet pas de payer.",
      "Pour un profil public, le QR du recto se termine par six chiffres qui changent toutes les 10 minutes.",
      "Le petit QR code au verso est un long code sécurisé à usage unique qui expire chaque minute et ne renvoie jamais à un profil.",
      "Dans Apple Wallet, la carte ROUT fonctionne uniquement en NFC ; dans Google Wallet, elle affiche aussi un QR code renouvelé chaque minute.",
      "Un seul bouton gèle la carte ; tous les QR codes et codes en direct cessent de fonctionner jusqu'au dégel.",
    ],
    sections: [
      {
        id: "deux-faces",
        title: "Deux faces, deux rôles",
        paragraphs: [
          "Chaque face de la carte a son propre rôle. Le recto sert à montrer qui vous êtes ; le verso sert aux paiements et aux accès. Pour un profil public, le lien du recto se termine par six chiffres qui changent toutes les 10 minutes : une photo transférée de votre carte devient donc vite périmée. Un partenaire, par exemple une piscine ou un opérateur de transport, peut demander si le code est encore récent ; les visiteurs ordinaires arrivent simplement sur votre profil.",
        ],
        table: {
          cols: ["Face", "Ce que c'est", "Qui peut la scanner"],
          rows: [
            [
              "Recto, grand QR code",
              "Ouvre le profil que vous avez choisi : public ou alias",
              "Tout le monde. Ne donne jamais d'accès, ne permet pas de payer",
            ],
            [
              "Verso, petit QR code et NFC",
              "Votre code sécurisé de paiement et d'accès",
              "Uniquement un lecteur ou une caisse vérifiés",
            ],
          ],
        },
      },
      {
        id: "trois-cartes",
        title: "Trois cartes dans votre wallet",
        paragraphs: [
          "Sous Wallet, un compte ROUT propose trois cartes distinctes. Elles sont volontairement séparées : la carte ROUT ne contient aucune donnée de profil, et les cartes de profil n'embarquent jamais de NFC et ne peuvent jamais payer.",
        ],
        table: {
          cols: ["Carte", "Usage", "NFC", "QR code"],
          rows: [
            [
              "Carte ROUT (Sovereign Key)",
              "Paiements et accès",
              "Oui",
              "Google Wallet : change chaque minute, fonctionne une fois. Apple Wallet : aucun",
            ],
            ["Carte de profil public", "Votre carte de visite", "Non", "Vers votre profil public"],
            [
              "Carte de profil alias",
              "Carte de visite de votre alias",
              "Non",
              "Vers votre profil alias",
            ],
          ],
        },
      },
      {
        id: "disponibilite",
        title: "Ce qui est disponible aujourd'hui",
        paragraphs: [
          "ROUT est explicite sur l'état de la carte. Les cartes de profil fonctionnent dès que l'émission Apple et Google est configurée pour ROUT. La carte ROUT sécurisée sera disponible lorsque Google (Smart Tap) et Apple auront approuvé la fonction NFC ; d'ici là, l'écran Wallet affiche « Pas encore disponible ». La carte physique suivra plus tard.",
          "Sur sa page d'accueil, ROUT ajoute que les paiements dans l'application sont actuellement en pilote contrôlé, dans l'attente de l'approbation des réseaux de paiement.",
        ],
      },
      {
        id: "numero-et-vie-privee",
        title: "Numéro de carte et vie privée",
        paragraphs: [
          "Le numéro de carte est dérivé à l'aide d'une clé secrète. Il ne révèle pas votre identifiant de compte interne, et les cartes de votre profil principal et de vos alias ne peuvent pas être reliées entre elles. Le numéro de série reste le même lorsque vous changez de nom d'utilisateur.",
          "Vous choisissez où mène le recto : votre profil public ou votre profil alias. ROUT signale que, tant que l'alias est sélectionné, toute personne qui scanne votre carte peut voir que cet alias vous appartient.",
        ],
      },
      {
        id: "perte-ou-vol",
        title: "Perdue, modifiée ou supprimée",
        paragraphs: [
          "Si vous perdez votre téléphone ou votre carte, vous gelez la carte ROUT dans votre compte et tous les codes cessent immédiatement de fonctionner. La personne qui la trouve ne peut ni payer avec, ni voir à qui elle appartient, au-delà du profil que vous partagez publiquement. Supprimer une carte de votre application Wallet ne supprime que cette copie ; votre compte et vos cartes dans ROUT subsistent. Comme une carte enregistrée peut afficher un état plus ancien, chaque scan vérifie le statut actuel auprès de ROUT.",
        ],
      },
    ],
    limits: [
      "La carte ROUT sécurisée n'est pas encore disponible pour tous : elle attend l'approbation NFC de Google (Smart Tap) et d'Apple, et la carte physique suivra plus tard.",
      "Les paiements dans l'application sont, selon les termes de ROUT, en pilote contrôlé dans l'attente de l'approbation des réseaux de paiement.",
      "ROUT précise qu'une carte Wallet n'est pas automatiquement une preuve d'identité.",
      "Sans profil vérifié, vous ne pouvez pas ajouter de cartes au wallet, et la carte privée exige la validation en deux étapes.",
      "Si le QR code du recto pointe vers votre alias, la personne qui scanne la carte peut voir que cet alias vous appartient.",
    ],
    faq: [
      {
        q: "Que se passe-t-il quand quelqu'un scanne ma carte ROUT ?",
        a: "Le grand QR code au recto ouvre le profil que vous avez choisi, et rien de plus. Le petit code au verso n'est pas une adresse web : seuls un lecteur ou une caisse ROUT peuvent le contrôler, et chaque code fonctionne une fois et expire après une minute.",
      },
      {
        q: "Pourquoi y a-t-il trois cartes distinctes ?",
        a: "Pour que votre carte de visite et votre clé ne partagent jamais la même carte. Voir une carte de profil ne donne aucun accès, et la carte sécurisée ne contient aucune donnée de profil.",
      },
      {
        q: "La carte ROUT fonctionne-t-elle dans Apple Wallet ?",
        a: "Les cartes de profil, oui. La carte sécurisée fonctionne uniquement en NFC chez Apple, car Apple n'autorise pas de QR code changeant, et elle attend encore l'approbation NFC d'Apple.",
      },
      {
        q: "Qui peut obtenir une carte ROUT ?",
        a: "Seuls les membres vérifiés peuvent créer des cartes. La page produit de ROUT ajoute que la carte privée exige l'activation de la validation en deux étapes.",
      },
      {
        q: "Que faire si je perds ma carte ?",
        a: "Gelez-la dans votre compte ROUT. Tous les QR codes et codes en direct cessent aussitôt de fonctionner, et vous pouvez la dégeler lorsque vous la retrouvez.",
      },
    ],
  },

  profiles: {
    metaTitle: "Hub de profil ROUT : link in bio, audiences et alias",
    metaDescription:
      "Le hub de profil ROUT : une page soignée pour vos liens, réseaux, médias et réservations, avec audiences distinctes, alias privé, intégrations et domaine propre.",
    eyebrow: "ROUT Profiles",
    title: "Le hub de profil ROUT",
    lead: "Un hub de profil réunit vos liens, vos comptes connectés et des informations choisies à une seule adresse. Cette page décrit ce que vous pouvez montrer, qui le voit et comment fonctionnent les noms et les domaines.",
    answer:
      "Un hub de profil ROUT est une page soignée à l'adresse rout.be/@votrenom qui rassemble vos liens, vos comptes sociaux, vos médias, vos réservations et vos moyens de contact. Vous décidez par bloc et par connexion qui la voit, et vous pouvez ajouter une page alias distincte qui n'est pas reliée à votre vrai nom. ROUT indique que l'usage personnel est gratuit.",
    facts: [
      "Votre profil public se trouve à rout.be/@votrenom ; un alias privé se trouve à une adresse /u/ distincte.",
      "Les blocs combinent liens, médias, connexions, livre d'or et réservations dans un seul hub.",
      "Chaque connexion peut viser une audience professionnelle, une audience sociale ou les deux.",
      "Enregistrer un brouillon dans le Studio n'est pas publier ; la publication est une étape distincte et explicite.",
      "Les jetons des services connectés sont stockés chiffrés sur le serveur et ne sont jamais envoyés au navigateur.",
      "Après une vérification DNS, votre propre domaine peut afficher votre profil ROUT.",
    ],
    sections: [
      {
        id: "definition",
        title: "Plus qu'une liste de liens",
        paragraphs: [
          "ROUT décrit le hub de profil comme des blocs plutôt qu'une liste de liens. Vous combinez liens, médias, comptes connectés, livre d'or et réservations dans une page reconnaissable, vous la modifiez dans le Studio et vous contrôlez la vue publique avant de la partager.",
          "Les blocs en direct n'apparaissent que lorsqu'ils sont vrais : une musique, un jeu ou une nouvelle publication ne s'affiche que si vous êtes réellement actif ou venez de l'être.",
        ],
      },
      {
        id: "audiences-et-alias",
        title: "Deux audiences et un alias privé",
        paragraphs: [
          "Les comptes connectés peuvent viser une audience professionnelle, une audience sociale ou les deux, et vous choisissez pour chaque connexion si elle apparaît. Un compte relié ne donne pas à ROUT la permission générale de publier tout ce qui vient de ce fournisseur.",
          "Un alias est une page distincte, à une adresse /u/, qui n'est pas reliée à votre vrai nom. Les profils principaux, les alias privés et les workspaces sont des espaces de présentation séparés, et les choix faits pour votre profil personnel ne modifient pas automatiquement ceux de votre alias.",
        ],
      },
      {
        id: "integrations",
        title: "Ce que vous pouvez connecter",
        paragraphs: [
          "Dans le Connections Hub, vous reliez les endroits où vous êtes actif. ROUT indique que votre portée totale ne compte que les comptes réellement connectés, sans chiffres estimés ni gonflés. Les visiteurs voient des cartes mises en cache : leur adresse IP n'aboutit donc pas chez le service tiers, et la déconnexion révoque l'accès et supprime les données.",
        ],
        table: {
          cols: ["Catégorie", "Exemples cités par ROUT"],
          rows: [
            ["Musique et vidéo", "Spotify (écoute en cours), carte de chaîne YouTube"],
            [
              "Réseaux sociaux",
              "Bluesky, Mastodon, Snapchat, Instagram, TikTok, X, LinkedIn, Discord, Twitch",
            ],
            ["Code et travail", "GitHub, GitLab, WakaTime"],
            ["Jeu et apprentissage", "Chess.com, Lichess, Duolingo"],
            ["Publication et paiements", "RSS, Lightning, Monero, Ethereum"],
          ],
        },
      },
      {
        id: "noms-et-domaines",
        title: "Noms, workspaces et domaine propre",
        paragraphs: [
          "Un nom personnel, un workspace et un domaine personnalisé ont des propriétaires et des responsabilités différents. Les membres vérifiés, les Early Believers et les membres payants peuvent aussi obtenir une adresse de transfert du type votrenom@rout.be ; les messages arrivent dans votre boîte existante, ROUT n'en conserve aucune copie comme boîte aux lettres, et votre adresse réelle n'est jamais affichée.",
        ],
        table: {
          cols: ["Choix", "Contexte", "À retenir"],
          rows: [
            ["@nom", "Identité personnelle", "Identifiant et visibilité du profil"],
            ["w/entreprise", "Organisation", "Propriété et droits des membres"],
            [
              "Domaine personnalisé",
              "Votre propre adresse web",
              "Vérification DNS, certificat et routage",
            ],
          ],
        },
      },
      {
        id: "comparaison-link-in-bio",
        title: "Par rapport aux autres outils link-in-bio",
        paragraphs: [
          "ROUT présente son hub de profil comme une alternative à des services tels que Linktree, avec un code ouvert sous AGPLv3 et sa propre ligne graphique. Sa page de comparaison est volontairement prudente : elle invite à comparer les fonctions, les réglages de suivi et les prix actuels des deux fournisseurs, et précise que des affirmations non vérifiées sur des concurrents n'ont pas leur place dans une comparaison équitable. Nous suivons cette règle et ne décrivons que ce que ROUT dit de lui-même.",
        ],
      },
    ],
    limits: [
      "Un nom d'utilisateur que vous avez saisi vous-même n'équivaut pas à une identité vérifiée par un fournisseur.",
      "Posséder un domaine ne prouve ni une personne vérifiée ni une immatriculation d'entreprise.",
      "Changer d'identifiant ou de domaine peut casser des liens, des QR codes et des bios externes existants ; ROUT conseille de ne pas compter sur une redirection permanente sans l'avoir testée.",
      "La disponibilité varie selon l'intégration : un lien, une carte publique et une connexion vérifiée ne signifient pas la même chose.",
      "Une conception axée sur la vie privée ne vous dispense pas d'examiner les contenus intégrés et les liens externes que vous ajoutez vous-même.",
    ],
    faq: [
      {
        q: "ROUT est-il une alternative à Linktree ?",
        a: "ROUT répond oui, et affirme aller plus loin : audiences, blocs en direct, alias, vérification et carte sont inclus, gratuitement pour un usage personnel. Il vous invite aussi à comparer vous-même les fonctions et les prix actuels.",
      },
      {
        q: "Qui voit mes comptes connectés ?",
        a: "Uniquement ce que vous activez. Connecter un service ne permet pas à ROUT d'en afficher tout le contenu, et vous choisissez pour chaque connexion quelle audience la voit.",
      },
      {
        q: "Puis-je utiliser mon propre domaine pour mon profil ROUT ?",
        a: "Oui. Après une vérification DNS prouvant que vous en êtes propriétaire, votre domaine peut afficher votre profil ROUT.",
      },
      {
        q: "Qu'est-ce qu'un alias ROUT ?",
        a: "Une page de profil distincte, à une adresse /u/, qui n'est pas reliée à votre vrai nom. Elle n'affiche jamais votre nom légal, même si vous pouvez choisir d'y afficher un badge « personne réelle ».",
      },
      {
        q: "ROUT gonfle-t-il le nombre d'abonnés ?",
        a: "ROUT indique que la portée totale ne compte que les comptes réellement connectés, et qu'aucun chiffre estimé ou gonflé n'est affiché.",
      },
    ],
  },

  "qr-links": {
    metaTitle: "QR codes et liens courts ROUT : sans cookies",
    metaDescription:
      "QR codes et liens courts ROUT : codes statiques créés dans votre navigateur, codes dynamiques redirigeables après impression et statistiques sans cookies.",
    eyebrow: "ROUT QR Studio et ROUT Links",
    title: "QR codes et liens courts",
    lead: "ROUT crée des QR codes et des liens courts pour l'impression et les campagnes. Cette page explique la différence entre codes statiques et dynamiques, ce qui est mesuré et ce dont dépend un code dynamique.",
    answer:
      "ROUT crée deux types de QR codes. Un code statique contient directement son contenu, est dessiné dans votre propre navigateur et continue de fonctionner sans ROUT. Un code dynamique pointe vers un lien court ROUT dont vous pouvez modifier la destination plus tard, avec des statistiques d'utilisation qui fonctionnent sans cookies.",
    facts: [
      "Les QR codes statiques sont générés entièrement dans le navigateur ; ROUT affirme que le contenu n'atteint jamais ses serveurs.",
      "Aucun compte n'est nécessaire pour créer et télécharger un code statique ; un code dynamique exige un compte.",
      "Types de contenu : URL, vCard, Wi-Fi, e-mail, SMS, WhatsApp, paiement EPC et PDF.",
      "Les exports sont disponibles en SVG, PNG et PDF, et un moteur par lots crée des codes pour toute une liste.",
      "Les liens courts peuvent utiliser un alias personnalisé sur rout.be ou sur votre propre domaine.",
      "Les statistiques se limitent à l'horodatage, au pays et à la famille d'appareil ; supprimer un lien efface ses statistiques.",
    ],
    sections: [
      {
        id: "statique-ou-dynamique",
        title: "Statique ou dynamique",
        paragraphs: [
          "Ce choix détermine ce dont dépendent vos supports imprimés. Un code statique ne change plus une fois imprimé et n'a besoin d'aucun service pour fonctionner. Un code dynamique contient un lien court, par exemple rout.be/xyz, qui redirige vers la destination finale que vous gérez dans le Studio.",
        ],
        table: {
          cols: ["", "QR code statique", "QR code dynamique"],
          rows: [
            [
              "Ce que contient l'image",
              "Le contenu lui-même : une URL, une carte de contact ou une clé Wi-Fi",
              "Un lien court ROUT",
            ],
            ["Où il est créé", "Dans votre propre navigateur", "Dans votre compte ROUT"],
            ["Compte nécessaire", "Non", "Oui"],
            ["Modifier la destination plus tard", "Non", "Oui, sans réimprimer"],
            ["Dépend de ROUT pour fonctionner", "Non", "Oui"],
          ],
        },
      },
      {
        id: "conception-et-impression",
        title: "Concevoir un code qui reste lisible",
        paragraphs: [
          "Le QR Studio permet de régler la forme des points, les coins, les couleurs et un logo, avec un contrôle de contraste qui préserve la lisibilité du code. Les conseils de ROUT sont pratiques : testez l'export avec plusieurs téléphones à la taille réellement utilisée, conservez une zone de silence nette autour du code, évitez les faibles contrastes et ne laissez pas un logo rendre le code illisible. Le SVG convient à l'impression à toute échelle ; un export matriciel est pratique pour les documents et les messages.",
        ],
      },
      {
        id: "liens-courts",
        title: "Liens courts",
        paragraphs: [
          "Un lien court possède un alias personnalisé, sur rout.be ou sur votre propre domaine, ainsi qu'une destination et un cycle de vie propres, à côté de votre profil. Vous pouvez changer la destination quand vous le souhaitez tandis que le lien reste identique. Les paramètres UTM distinguent les sources et les campagnes.",
        ],
      },
      {
        id: "statistiques-sans-cookies",
        title: "Statistiques sans cookies",
        paragraphs: [
          "La politique de confidentialité de ROUT décrit les données de scan comme grossières et anonymisées : un horodatage, une localisation au niveau du pays et la famille d'appareil. Les adresses IP complètes des visiteurs ne sont jamais journalisées ni stockées, l'empreinte de navigateur (fingerprinting) est désactivée et il n'y a ni profilage publicitaire ni suivi intersites. Les statistiques sont liées à la vie du lien : supprimer un lien efface ses statistiques agrégées.",
          "ROUT est également transparent sur la couche de transport. La résolution d'un lien dynamique passe nécessairement par des nœuds réseau, où l'adresse IP et le User-Agent sont traités en mémoire pour le routage et la protection contre les attaques, sans conservation à long terme.",
        ],
      },
    ],
    limits: [
      "Un code dynamique ne fonctionne que tant que le lien court, vos droits, le domaine et le service de routage restent disponibles. ROUT dit lui-même que « n'expire jamais » n'est pas une garantie correcte.",
      "Des liens supprimés, des domaines expirés et un routage indisponible peuvent rendre des supports imprimés inutilisables.",
      "« Sans cookies » ne signifie pas automatiquement qu'aucune donnée personnelle n'est traitée ; ROUT ne donne aucune garantie RGPD générale pour les statistiques.",
      "ROUT rappelle que l'AGPLv3 concerne la licence du logiciel, pas automatiquement la conformité au RGPD.",
      "Aucune capacité illimitée de niveau entreprise n'est promise pour le moteur par lots ou l'API.",
    ],
    faq: [
      {
        q: "Faut-il un compte pour créer un QR code avec ROUT ?",
        a: "Pas pour un code statique, que vous créez et téléchargez sans compte. Un compte est nécessaire pour un code dynamique dont vous voulez modifier la destination plus tard.",
      },
      {
        q: "Mon QR code ROUT va-t-il expirer ?",
        a: "Un code statique, non : il contient directement son contenu et fonctionne sans ROUT. Un code dynamique fonctionne tant que son lien existe dans votre compte et que le routage qui le sert est disponible.",
      },
      {
        q: "Le contenu de mon QR code est-il envoyé à un serveur ?",
        a: "Pour les codes statiques, non. ROUT affirme qu'ils sont générés entièrement dans votre navigateur et que les URL, cartes de contact, clés Wi-Fi et IBAN ne touchent jamais ses serveurs. Seul ce que vous enregistrez va dans votre compte.",
      },
      {
        q: "Que mesure exactement ROUT lors d'un scan ?",
        a: "Le nombre de clics et de scans avec un horodatage, le pays et la famille d'appareil, et pour les campagnes la source. Pas de profils personnels, pas d'adresses IP complètes et pas de fingerprinting.",
      },
      {
        q: "ROUT est-il une alternative à Bitly ?",
        a: "ROUT le présente comme une alternative européenne sans cookies de suivi, et vous invite à examiner le code source, la conservation, les redirections, les domaines personnalisés et les conditions actuelles des deux services.",
      },
    ],
  },

  verification: {
    metaTitle: "Vérification et badges ROUT : ce que chacun prouve",
    metaDescription:
      "Les deux niveaux de vérification de ROUT, personne réelle et identité légale, les quatre badges et leur sens, et ce qu'un badge ne prouve explicitement pas.",
    eyebrow: "Signaux de confiance",
    title: "Vérification et badges",
    lead: "Un badge dit quelque chose de précis. Cette page explique les deux niveaux de confirmation de ROUT, les quatre badges et ce que, selon ROUT, chacun ne prouve pas.",
    answer:
      "ROUT propose deux niveaux de confirmation. « Personne réelle » prouve que vous êtes une personne unique sans révéler votre nom ; « identité légale » confirme votre nom légal à partir d'un document officiel tel qu'un passeport ou une eID. Quatre badges affichent le résultat, et ROUT insiste : aucun n'est une raison de faire aveuglément confiance à quelqu'un.",
    facts: [
      "Personne réelle : confirmée par un service de vérification ou un examen manuel, sans révéler votre nom.",
      "Identité légale : confirmée à partir d'un passeport ou d'une eID, par exemple via itsme ; elle confirme aussi que vous êtes une personne réelle.",
      "Un profil principal affiche la coche bleue et le nom légal après la vérification légale ; un alias n'affiche jamais de nom légal.",
      "Quatre badges : sceau blanc (relié à une personne), bleu (identité publique), rose (créateur) et noir (entreprise vérifiée).",
      "Les pages de pourboire et les cartes wallet sont réservées aux membres vérifiés.",
      "Les attestations délivrées par des applications sont de trois types : badge, certificat et diplôme.",
    ],
    sections: [
      {
        id: "deux-niveaux",
        title: "Deux niveaux de confirmation",
        paragraphs: [
          "Vous choisissez ce que vous voulez faire contrôler. ROUT traite la vérification humaine et la vérification de l'identité légale comme des signaux différents, pas comme la même promesse.",
        ],
        table: {
          cols: ["Niveau", "Ce qu'il prouve", "Comment"],
          rows: [
            [
              "Personne réelle",
              "Vous êtes une personne unique, sans révéler votre nom",
              "Un service de vérification ou un examen manuel",
            ],
            [
              "Identité légale",
              "Votre nom légal, d'après un document officiel",
              "Passeport ou eID, par exemple via itsme",
            ],
          ],
        },
      },
      {
        id: "quatre-badges",
        title: "Quatre badges, quatre significations",
        paragraphs: [
          "ROUT demande de ne pas regarder uniquement la couleur : le sens et la source vont ensemble.",
        ],
        table: {
          cols: ["Badge", "Ce qu'il dit", "Ce qu'il ne dit pas"],
          rows: [
            [
              "Sceau blanc",
              "Cet alias est relié à une personne vérifiée, sans révéler le nom légal",
              "Que les publications sont exactes ; ce n'est pas un score de réputation",
            ],
            [
              "Coche bleue",
              "L'identité publique du profil principal a été vérifiée",
              "Une licence professionnelle, une garantie financière ou une caution de ROUT",
            ],
            [
              "Coche rose",
              "Statut de créateur, géré par candidature",
              "Une garantie de qualité de contenu, de portée ou de collaborations",
            ],
            [
              "Coche noire",
              "L'identité de l'entreprise a été vérifiée",
              "Une caution des produits, ni qu'une personne peut agir au nom de cette entreprise",
            ],
          ],
        },
      },
      {
        id: "attestations",
        title: "Badges personnalisés et attestations",
        paragraphs: [
          "Un badge personnalisé peut représenter un club, une famille, une organisation ou un autre émetteur. Un diplôme ou un certificat est une déclaration de cet émetteur et n'a pas la signification d'un badge d'identité ROUT. Sur un profil public, les attestations publiées sont regroupées sous le nom de l'application qui les a délivrées, afin que leur origine reste reconnaissable.",
          "Publier est un choix distinct : un élément reçu n'apparaît publiquement qu'après acceptation, sur un profil public, dans une section d'application publiée et avec un consentement actif pour l'application. Les éléments révoqués restent hors de la vue publique.",
        ],
      },
      {
        id: "evaluer-un-profil",
        title: "Comment évaluer un profil",
        paragraphs: [
          "ROUT donne trois étapes pour lire un profil, et rappelle que pour les transactions sensibles il faut toujours vérifier le domaine, le contexte et l'habilitation de l'interlocuteur.",
        ],
        steps: [
          [
            "Lisez la signification",
            "Ouvrez l'explication du badge. Un contrôle de nom, un lien avec une personne et la propriété d'un compte sont des contrôles différents.",
          ],
          [
            "Vérifiez la source",
            "Pour un badge personnalisé, l'origine doit être claire. Un nom qui ressemble à celui d'une autorité officielle ne prouve aucun lien.",
          ],
          [
            "Vérifiez le contexte",
            "N'utilisez pas un badge à la place d'un contrat, d'une validation de diplôme, d'une vérification d'âge ou d'une sécurité de paiement.",
          ],
        ],
      },
    ],
    limits: [
      "Un badge n'est jamais une raison de faire aveuglément confiance à quelqu'un ; ce n'est ni un score de réputation, ni une licence, ni une caution de ROUT.",
      "Les badges ne sont pas valables indéfiniment : une révocation, des changements de compte et de nouveaux contrôles peuvent modifier un signal.",
      "La structure actuelle des attestations d'application n'est pas une implémentation complète des W3C Verifiable Credentials.",
      "ROUT précise qu'une API d'émission externe et des contrôles d'acceptation complets ne sont pas encore disponibles en tant que service vérifié.",
      "Un titre et une belle icône ne prouvent pas une accréditation ; un badge visuel n'est pas automatiquement une attestation vérifiable par cryptographie.",
    ],
    faq: [
      {
        q: "Puis-je m'attribuer moi-même une coche officielle sur ROUT ?",
        a: "Non. Un champ de profil, une image ou un badge personnalisé ne peut pas conférer le statut de vérification officiel. Ce statut est vérifié séparément.",
      },
      {
        q: "Pourquoi mon alias n'affiche-t-il pas le même nom que mon profil principal ?",
        a: "Un alias peut exister précisément pour garder votre nom légal privé. Un lien avec une personne peut être visible sans que ce nom soit publié.",
      },
      {
        q: "Les badges ROUT sont-ils valables pour toujours ?",
        a: "Non. Le statut et le contexte peuvent changer. ROUT conseille de consulter l'explication actuelle plutôt qu'une ancienne capture d'écran.",
      },
      {
        q: "Un badge prouve-t-il qu'une personne est unique ?",
        a: "Pas tous. Le niveau « personne réelle » porte sur le fait d'être une personne unique ; les autres badges disent quelque chose de l'identité, du statut de créateur ou d'une entreprise.",
      },
      {
        q: "Que montre publiquement la vérification légale ?",
        a: "Sur votre profil principal : la coche bleue et votre nom légal. Sur un alias : jamais votre nom légal.",
      },
    ],
  },

  creators: {
    metaTitle: "Réservations, soutien et questions anonymes sur ROUT",
    metaDescription:
      "Comment ROUT gère les réservations chiffrées, les pages de soutien payées directement sur votre compte bancaire et les questions anonymes, avec leurs limites.",
    eyebrow: "ROUT Bookings, Support et Questions",
    title: "Réservations, soutien et questions",
    lead: "Trois outils font d'un profil un endroit où l'on peut vous réserver, vous remercier et vous poser une question. Cette page explique le fonctionnement de chacun et où, selon ROUT, sa protection s'arrête.",
    answer:
      "ROUT offre aux créateurs et aux indépendants trois outils sur leur profil : une page de réservation, une page de soutien pour les pourboires et une boîte de réception pour les questions anonymes. Les données des invités sont chiffrées dans leur navigateur, les pourboires arrivent directement sur votre compte bancaire sans commission, et l'expéditeur d'une question n'est jamais montré au destinataire.",
    facts: [
      "Réservations : les visiteurs n'ont pas besoin de compte, voient les horaires dans leur fuseau et bloquent un créneau choisi pendant 5 minutes.",
      "Le nom, l'e-mail, la note et les réponses de l'invité sont chiffrés dans son navigateur avec ML-KEM-1024 et X25519.",
      "Des agendas connectés, ROUT ne conserve que vos plages occupées, jamais les titres, les lieux ni les participants.",
      "Les pages de soutien affichent un QR code SEPA et votre IBAN ; ROUT ne détient aucun compte intermédiaire et ne prélève aucune commission.",
      "La réception de questions anonymes est désactivée par défaut ; le propriétaire choisit tout le monde, les membres ou les membres vérifiés.",
      "Une question compte au plus 300 caractères ; une réponse au plus 1 000.",
    ],
    sections: [
      {
        id: "reservations",
        title: "Réservations",
        paragraphs: [
          "Vous créez un type de rendez-vous avec une durée, un lieu (vidéo, adresse ou téléphone) et le choix de confirmer ou non chaque demande au préalable. Vous définissez vos heures de travail et vos exceptions, et vous pouvez connecter votre propre agenda par un lien d'agenda (ICS) ou CalDAV. Les visiteurs voient un calendrier mensuel avec les créneaux libres regroupés par matin, après-midi et soir, dans leur propre fuseau horaire.",
          "Vos règles comprennent des pauses avant et après les rendez-vous, un préavis minimum, l'horizon de réservation et un maximum par jour, par semaine ou par mois. Les sessions de groupe ont un nombre fixe de places, et dans un workspace un rendez-vous peut être attribué à un membre de l'équipe, au premier disponible ou à tous les membres ensemble. Chaque réservation est contrôlée au moment où elle est faite : personne n'est réservé deux fois.",
        ],
      },
      {
        id: "donnees-chiffrees",
        title: "Données des invités chiffrées",
        paragraphs: [
          "ROUT décrit précisément ce qui est caché ou non à son propre serveur. Chaque copie chiffrée est complétée jusqu'à 1, 4 ou 16 Kio : sa taille ne révèle donc pas la longueur du texte. Comme ROUT ne connaît pas l'adresse e-mail de l'invité, il n'envoie aucun e-mail de confirmation ; l'invité obtient une page de confirmation avec un bouton pour ajouter le rendez-vous à son agenda.",
        ],
        table: {
          cols: ["Chiffré dans le navigateur de l'invité", "Visible pour le serveur"],
          rows: [
            ["Nom", "Le créneau choisi"],
            ["Adresse e-mail", "Le type de rendez-vous"],
            ["Note", "Le fuseau horaire de l'invité"],
            [
              "Chaque réponse à vos questions",
              "Le statut, le statut de paiement et des données techniques comme une adresse IP",
            ],
          ],
        },
      },
      {
        id: "pages-de-soutien",
        title: "Pages de soutien et de paiement",
        paragraphs: [
          "ROUT ne déplace jamais d'argent lui-même. Une page de soutien affiche un QR code EPC/SEPA et votre IBAN en texte ; le visiteur le scanne avec son application bancaire et confirme. Pour les paiements par carte, vous pouvez connecter votre propre compte Stripe ou Mollie. ROUT stocke la clé chiffrée et ne l'utilise qu'au moment du paiement ; pour Stripe, il n'accepte que des clés restreintes.",
          "Pour empêcher quiconque de détourner des paiements via un alias gratuit, une page de soutien exige un compte vérifié, et le nom du titulaire du compte doit correspondre à votre nom légal confirmé ou à votre nom d'entreprise approuvé.",
        ],
      },
      {
        id: "questions-anonymes",
        title: "Questions anonymes",
        paragraphs: [
          "Vous pouvez recevoir des questions par un bloc sur votre profil ou par une page de questions distincte. Même si un compte est exigé pour écrire, les données du compte ne sont jamais montrées au destinataire. Une question reçue n'est pas automatiquement publique : elle n'apparaît que lorsque vous la publiez avec une réponse. Vous pouvez mettre un expéditeur en sourdine sans apprendre de qui il s'agit.",
          "Le Ghost Mode est une aide facultative pour l'expéditeur : sur demande, il propose une formulation plus neutre, que l'expéditeur relit, modifie ou rejette avant l'envoi. Pour les membres de moins de 16 ans, ROUT demande le consentement d'un parent ou d'un tuteur, et le parent choisit qui peut envoyer des messages.",
        ],
        bullets: [
          "Messages : au plus cinq par minute et vingt par heure par adresse IP.",
          "Reformulations avec le Ghost Mode : au plus trois par minute et vingt par heure par adresse IP.",
          "Une confirmation d'envoi n'est ni un accusé de réception ni un accusé de lecture.",
        ],
      },
    ],
    limits: [
      "ROUT précise qu'une réservation réelle sur le site en production avec ce chiffrement n'a pas encore été confirmée.",
      "La clé publique de l'hôte provient du serveur de ROUT ; comme pour tout chiffrement dans un navigateur web, vous faites confiance au serveur pour fournir la bonne clé.",
      "Les courtes demandes de réservation envoyées avant novembre 2026 restent stockées non chiffrées.",
      "Anonyme ne veut pas dire intraçable : le texte, le contexte et le moment peuvent révéler l'identité, et des limites par adresse IP ainsi qu'un cookie d'appareil haché existent pour empêcher les abus.",
      "Le Ghost Mode ne masque pas votre identité et ne garantit pas l'anonymat ; une reformulation envoie le texte au service d'IA configuré, par défaut Infomaniak AI Tools.",
      "La boîte de questions n'est pas un canal d'urgence et n'est pas décrite comme une messagerie chiffrée de bout en bout.",
    ],
    faq: [
      {
        q: "Les visiteurs ont-ils besoin d'un compte ROUT pour réserver un rendez-vous ?",
        a: "Non. Ils choisissent un créneau, saisissent leurs coordonnées et peuvent ajouter le rendez-vous à leur propre agenda.",
      },
      {
        q: "ROUT peut-il lire les données saisies par les invités lors d'une réservation ?",
        a: "ROUT indique que le nom, l'e-mail, la note et les réponses sont chiffrés dans le navigateur de l'invité et que le serveur ne stocke que du texte chiffré. Le créneau, le type de rendez-vous, le fuseau horaire et le statut restent lisibles.",
      },
      {
        q: "ROUT garde-t-il une partie de mes pourboires ?",
        a: "Non. L'argent va directement du visiteur à votre compte bancaire, ou à votre propre compte Stripe ou Mollie. ROUT n'est pas un compte intermédiaire et ne prélève aucune commission.",
      },
      {
        q: "Puis-je voir qui m'a envoyé une question anonyme ?",
        a: "Non. ROUT ne montre jamais l'expéditeur au destinataire. Il avertit toutefois les expéditeurs que le contenu d'un message peut tout de même les rendre reconnaissables.",
      },
      {
        q: "Puis-je continuer à utiliser Cal.com ou Calendly ?",
        a: "Oui. Vous pouvez afficher sur votre profil une carte avec un lien de réservation Cal.com ou Calendly ; ce service gère alors les rendez-vous et les confirmations.",
      },
    ],
  },

  workspaces: {
    metaTitle: "Workspaces et tarifs ROUT : formules, rôles, domaines",
    metaDescription:
      "Ce que coûte ROUT et comment fonctionnent les workspaces : gratuit pour les particuliers, quatre formules de 0 € à 19,99 € par mois, cinq rôles et domaines vérifiés.",
    eyebrow: "ROUT Workspaces",
    title: "Workspaces et tarifs",
    lead: "ROUT est gratuit pour les particuliers et demande aux organisations de payer pour des environnements partagés. Cette page reprend les formules publiées par ROUT, les cinq rôles d'équipe et la vérification d'un domaine personnalisé.",
    answer:
      "ROUT est gratuit pour les particuliers. Les organisations utilisent des workspaces : un environnement distinct avec sa propre page à rout.be/w/nom, son propre design, ses QR codes, ses rôles d'équipe et, en option, un domaine vérifié. ROUT publie quatre formules de workspace, de Starter à 0 € à Max à 19,99 € par mois.",
    facts: [
      "La page d'accueil de ROUT décrit l'usage personnel comme 100 % gratuit, pour toujours.",
      "Quatre formules de workspace : Starter 0 €, Core 3,99 €, Pro 7,99 € et Max 19,99 € par mois.",
      "Le paiement annuel coûte dix mensualités pour douze mois.",
      "L'usage est compté par workspace, pas par personne ; votre environnement personnel a ses propres limites.",
      "Cinq rôles : Owner, Admin, Developer, Editor et Viewer, contrôlés sur le serveur à chaque action.",
      "Un domaine personnalisé est vérifié par un enregistrement TXT et ne peut appartenir qu'à un seul workspace à la fois.",
    ],
    sections: [
      {
        id: "definition",
        title: "Ce qu'est un workspace",
        paragraphs: [
          "ROUT l'explique par une image : votre identité personnelle est la clé, et un workspace est un bâtiment auquel vous avez accès. Chaque environnement a ses propres membres et ses propres fichiers, QR codes et applications. Changer d'environnement ne change pas qui vous êtes, et les membres d'une équipe travaillent dans le workspace sans voir les comptes personnels des autres.",
          "ROUT suggère les workspaces aux agences, aux créateurs ayant une marque et aux petites entreprises, par exemple un workspace par client.",
        ],
      },
      {
        id: "formules",
        title: "Les formules publiées par ROUT",
        paragraphs: [
          "Une mise à niveau s'applique d'un coup à tout le workspace : tous les membres bénéficient des limites supérieures. Pro et Max donnent aussi une adresse de workspace sans suffixe aléatoire. Lorsque le stockage est plein, ROUT refuse les nouveaux envois jusqu'à ce que vous supprimiez des fichiers ou choisissiez une formule plus grande.",
        ],
        table: {
          cols: ["Formule", "Prix par mois", "Stockage", "QR codes", "Applications OAuth"],
          rows: [
            ["Starter", "0 €", "Aucun", "5", "1"],
            ["Core", "3,99 €", "5 Go", "50", "3"],
            ["Pro", "7,99 €", "50 Go", "Illimité", "10"],
            ["Max", "19,99 €", "250 Go", "Illimité", "Illimité"],
          ],
        },
      },
      {
        id: "roles",
        title: "Cinq rôles, un seul jeu de règles",
        paragraphs: [
          "Chaque personne d'un workspace a exactement un rôle. Modifier les rôles et retirer des membres exige une confirmation supplémentaire de votre identité, et le dernier propriétaire ne peut être ni retiré ni rétrogradé. Lorsque vous invitez quelqu'un par son @nom, vous ne voyez jamais son adresse e-mail.",
        ],
        table: {
          cols: ["Rôle", "Ce qu'il peut faire"],
          rows: [
            [
              "Owner",
              "Responsabilité finale : facturation, transfert de propriété et suppression du workspace",
            ],
            [
              "Admin",
              "Gestion quotidienne : membres, rôles (sauf propriétaire), nom, domaine personnalisé et outils développeur",
            ],
            [
              "Developer",
              "Developer Console : clés API, webhooks et applications OAuth du workspace",
            ],
            ["Editor", "Entretient le hub de profil et crée des QR codes et des liens courts"],
            ["Viewer", "Peut consulter le hub de profil et les réglages, sans les modifier"],
          ],
        },
      },
      {
        id: "domaines",
        title: "Vérifier votre propre domaine",
        paragraphs: [
          "Avec un domaine vérifié, la page du workspace affiche votre domaine comme lien officiel et prouve aux visiteurs que le workspace appartient à votre entreprise. Seul un Owner ou un Admin peut relier un domaine. La valeur de vérification est liée cryptographiquement à votre workspace : un autre workspace ne peut donc pas réutiliser le même enregistrement.",
        ],
        steps: [
          [
            "Saisissez le domaine",
            "Dans Workspace, Settings, Domain, par exemple link.entreprise.be.",
          ],
          [
            "Copiez l'enregistrement TXT",
            "ROUT affiche un nom d'enregistrement (_rout.votredomaine) et une valeur unique.",
          ],
          [
            "Ajoutez-le chez votre fournisseur DNS",
            "Créez un enregistrement TXT avec exactement ce nom et cette valeur.",
          ],
          [
            "Vérifiez",
            "ROUT lit l'enregistrement ; s'il correspond, le domaine est marqué comme vérifié.",
          ],
        ],
      },
      {
        id: "cles-du-workspace",
        title: "Les clés appartiennent au workspace",
        paragraphs: [
          "Une clé API ou une application OAuth créée pendant qu'un workspace est actif appartient à ce workspace, pas à la personne qui l'a créée. Une intégration reste donc visible et gérable par l'équipe lorsqu'un développeur s'en va. ROUT conseille néanmoins de renouveler les clés lors d'un départ : créez une clé de remplacement, mettez vos serveurs à jour, testez, et seulement ensuite révoquez l'ancienne.",
        ],
      },
    ],
    limits: [
      "ROUT précise que les limites payantes ne démarrent qu'après un paiement confirmé, et que le paiement depuis l'application n'est pas encore en service.",
      "Le choix d'une formule à la création d'un workspace est enregistré comme une préférence ; il n'active aucun droit payant.",
      "Les QR codes et les liens courts ne sont pas encore restreints par rôle : chaque membre d'un workspace peut en créer.",
      "L'enregistrement de vos propres adresses de webhook dans la console est encore en préparation.",
      "Les QR codes et liens courts entièrement en marque blanche sur votre propre domaine relèvent des formules supérieures et dépendent de droits actifs.",
      "Les prix sont ceux que ROUT publiait lors de notre dernière vérification ; les pages de ROUT font référence.",
    ],
    faq: [
      {
        q: "ROUT est-il gratuit ?",
        a: "Pour les particuliers, oui : ROUT décrit l'usage personnel comme 100 % gratuit, pour toujours. Les workspaces pour équipes ont une formule Starter gratuite et des formules payantes à partir de 3,99 € par mois.",
      },
      {
        q: "Combien coûte un workspace ROUT ?",
        a: "ROUT annonce Starter à 0 €, Core à 3,99 €, Pro à 7,99 € et Max à 19,99 € par mois. En paiement annuel, vous payez dix mensualités pour douze mois.",
      },
      {
        q: "Mon équipe voit-elle mon profil personnel ?",
        a: "Non. Un workspace et un compte personnel sont des environnements distincts, et le passage de l'un à l'autre efface les données mises temporairement en cache dans votre navigateur.",
      },
      {
        q: "Qui peut changer la formule d'un workspace ?",
        a: "La facturation relève du propriétaire du workspace.",
      },
      {
        q: "Que deviennent les clés API quand un développeur s'en va ?",
        a: "Les clés créées dans le workspace restent dans la liste du workspace. ROUT conseille de les renouveler lors d'un départ, afin que la personne partie ne puisse plus les utiliser.",
      },
    ],
  },

  developers: {
    metaTitle: "ROUT pour développeurs et agents IA : OIDC, MCP",
    metaDescription:
      "Comment intégrer ROUT : OpenID Connect avec PKCE, webhooks signés, serveur MCP pour agents IA, llms.txt et profils lisibles par machine, avec les limites annoncées.",
    eyebrow: "ROUT Developers",
    title: "Développeurs et agents IA",
    lead: "ROUT documente ses interfaces publiquement et est conçu pour être lu par des machines. Cette page résume l'intégration de la connexion, les webhooks, le serveur MCP et les règles que ROUT fixe aux agents IA.",
    answer:
      "Les développeurs ajoutent Se connecter avec ROUT avec n'importe quelle bibliothèque OpenID Connect standard, via le flux Authorization Code avec PKCE. ROUT signe aussi ses webhooks, publie une description OpenAPI et un guide llms.txt, et exploite un serveur MCP à rout.be/api/mcp grâce auquel des agents IA peuvent lire des profils publics ou préparer un workspace qu'un humain doit revendiquer.",
    facts: [
      "Aucun SDK n'est requis : toute bibliothèque OpenID Connect standard convient.",
      "La découverte se trouve à rout.be/.well-known/openid-configuration ; ROUT documente les signatures ES256 et la méthode de défi S256.",
      "Identifiez un utilisateur par l'émetteur et le sujet, jamais par l'adresse e-mail.",
      "Les webhooks portent un en-tête X-Rout-Signature : HMAC-SHA256 sur l'horodatage et le corps brut.",
      "Le serveur MCP se trouve à rout.be/api/mcp ; lire un profil public ne nécessite aucune connexion.",
      "Publier un profil et vérifier une identité restent toujours des étapes humaines.",
    ],
    sections: [
      {
        id: "integration-de-la-connexion",
        title: "Intégrer Se connecter avec ROUT",
        paragraphs: [
          "Vous enregistrez votre application dans la ROUT Console avec un nom reconnaissable et des adresses de rappel exactes. ROUT est l'émetteur et votre application la partie utilisatrice. Un client id est un identifiant, pas un secret ; un client secret n'a sa place que sur un serveur de confiance, et les applications de navigateur ou mobiles s'appuient sur PKCE.",
        ],
        steps: [
          ["Découvrez l'émetteur", "Lisez /.well-known/openid-configuration de l'émetteur réel."],
          [
            "Lancez la demande",
            "Générez un state, un nonce et un vérificateur PKCE par demande, avec le défi S256.",
          ],
          [
            "Traitez le rappel",
            "Contrôlez le state et échangez le code à usage unique avec le vérificateur d'origine.",
          ],
          [
            "Validez le jeton",
            "Contrôlez l'émetteur, l'audience, le nonce, la signature et la validité, puis créez votre propre session.",
          ],
        ],
      },
      {
        id: "scopes",
        title: "Scopes et claims",
        paragraphs: [
          "ROUT conseille de ne demander que les données dont une application a réellement besoin, et d'utiliser des enregistrements de client distincts pour le test et la production.",
        ],
        table: {
          cols: ["Scope", "Signification", "Règle d'intégration"],
          rows: [
            [
              "openid",
              "L'identité OpenID Connect",
              "Obligatoire ; utilisez émetteur plus sujet comme clé externe",
            ],
            [
              "profile",
              "Les informations de profil autorisées",
              "Traitez le nom et l'avatar comme des valeurs d'affichage modifiables",
            ],
            [
              "email",
              "L'adresse partagée et son statut de vérification",
              "Ce peut être un alias ou un relais ; ne supposez pas une adresse principale",
            ],
          ],
        },
      },
      {
        id: "webhooks",
        title: "Webhooks signés",
        paragraphs: [
          "Lorsqu'un membre choisit une nouvelle adresse e-mail, ROUT peut en informer les applications que le membre sélectionne explicitement. Le message porte le sujet propre à l'application : vous faites donc la correspondance sur celui-ci et jamais sur l'e-mail. L'en-tête X-Rout-Signature contient un horodatage et une signature HMAC-SHA256 calculée avec votre secret de webhook sur l'horodatage, un point et le corps brut ; vérifiez-la sur le corps brut avant toute analyse.",
          "Une adresse de webhook doit utiliser https sur le port 443, sans identifiants dans l'adresse, et ne peut pas pointer vers localhost, des noms internes ou des adresses IP privées. ROUT ne suit pas les redirections.",
        ],
      },
      {
        id: "mcp-et-agents",
        title: "Le serveur MCP et les agents IA",
        paragraphs: [
          "ROUT exploite un serveur Model Context Protocol à rout.be/api/mcp. Les agents n'agissent que pour un humain consentant : un membre accorde des scopes sur rout.be/connect, et un jeton d'accès portant des scopes d'agent est valable une heure au maximum. La règle de base de ROUT pour les agents : ne jamais demander à un utilisateur un mot de passe ou un e-mail au nom de ROUT.",
          "Un agent peut aussi préparer un workspace complet sans compte, dans un bac à sable : il résout un défi de preuve de travail, conçoit un brouillon de profil et prépare jusqu'à trois applications de connexion. Rien n'est public tant qu'un humain n'a pas revendiqué le workspace avec un lien, un QR code ou un code de revendication.",
        ],
        table: {
          cols: ["Outil MCP", "Ce qu'il fait", "Condition"],
          rows: [
            ["rout_read_profile", "Renvoie le JSON-LD public d'un profil", "Aucune connexion"],
            [
              "rout_generate_qr",
              "Crée un QR code ou un lien court suivi, dans les limites de la formule",
              "Scope assets:write",
            ],
            ["rout_create_draft", "Prépare un brouillon Studio non publié", "Scope profile:draft"],
            [
              "rout_provision_workspace",
              "Crée un workspace de préparation sans propriétaire, avec une adresse de revendication à usage unique",
              "Scope assets:write",
            ],
          ],
        },
      },
      {
        id: "lisible-par-machine",
        title: "Lisible par machine dès la conception",
        paragraphs: [
          "ROUT publie plusieurs documents pour les outils et les assistants, et toute adresse de profil public demandée avec l'en-tête Accept: application/json renvoie du JSON-LD schema.org au lieu de HTML. Les tableaux de bord, l'éditeur Studio et les interfaces internes sont exclus dans robots.txt ; les alias privés ne figurent pas dans le sitemap.",
        ],
        bullets: [
          "Guide pour assistants : rout.be/llms.txt et rout.be/llms-full.txt",
          "Configuration OpenID : rout.be/.well-known/openid-configuration",
          "Description OpenAPI : rout.be/.well-known/openapi.json",
          "Instructions pour agents : rout.be/.well-known/rout-agent.json",
        ],
      },
    ],
    limits: [
      "La page OpenID Connect de ROUT décrit une implémentation de phase 1 et précise qu'une description de protocole n'est pas une garantie de disponibilité ; elle demande aux développeurs de tester avec un compte réel avant la mise en production.",
      "L'envoi des webhooks d'e-mail se fait au mieux (best effort), avec un délai de cinq secondes et sans file de relance durable prouvée ; un message envoyé ne prouve pas sa réception.",
      "L'étiquette ai_ready sur la documentation est une métadonnée, pas une autorisation : elle ne donne aucun accès à des données privées.",
      "Il n'existe pas encore de point d'accès autorisé pour délivrer des attestations depuis une application.",
      "Un workspace d'agent non revendiqué est supprimé automatiquement : le guide pour agents de ROUT indique après 24 heures, sa page sur les agents IA indique 48 heures.",
      "ROUT indique ne pas être un équivalent d'Auth0 interchangeable sans vérification.",
    ],
    faq: [
      {
        q: "Ai-je besoin d'un SDK ROUT ?",
        a: "Non. Toute bibliothèque OpenID Connect standard convient. ROUT conseille d'utiliser une bibliothèque maintenue plutôt que d'écrire votre propre validation de jetons.",
      },
      {
        q: "Est-ce que je reçois les véritables adresses e-mail des utilisateurs ?",
        a: "Seulement si l'utilisateur le choisit. Sinon, vous recevez une adresse de transfert privée : n'utilisez donc jamais l'e-mail comme clé d'un compte.",
      },
      {
        q: "Un agent IA peut-il créer un compte ROUT ?",
        a: "Un agent peut préparer un workspace dans un bac à sable, avec un design de profil et jusqu'à trois applications de connexion. Un humain le revendique ensuite avec un code et en devient propriétaire. La publication et la vérification d'identité restent des étapes humaines.",
      },
      {
        q: "Comment vérifier un webhook ROUT ?",
        a: "Calculez un HMAC-SHA256 avec votre secret de webhook sur l'horodatage, un point et le corps brut de la requête, comparez-le en temps constant à la valeur v1 de X-Rout-Signature et rejetez les horodatages anciens.",
      },
      {
        q: "Où se trouve le serveur MCP de ROUT ?",
        a: "À rout.be/api/mcp. Lire des profils publics ne nécessite aucune connexion ; les actions d'écriture exigent un jeton avec le bon scope, accordé par un humain.",
      },
    ],
  },

  privacy: {
    metaTitle: "Confidentialité et sécurité de ROUT : ce qui est chiffré",
    metaDescription:
      "Ce que ROUT dit de la confidentialité et de la sécurité : pas de traceurs publicitaires, données dans l'EEE, réservations chiffrées, fournisseurs nommés et limites.",
    eyebrow: "Confiance et sécurité",
    title: "Confidentialité et sécurité",
    lead: "ROUT publie une politique de confidentialité, un centre de confiance et une série d'articles sur la sécurité. Cette page rassemble ce qu'ils disent sur ce qui est stocké, ce qui est chiffré, où résident les données et ce qui reste non prouvé.",
    answer:
      "ROUT affirme n'utiliser aucun traceur publicitaire et ne pas vendre de données personnelles. Les QR codes statiques sont créés entièrement dans le navigateur, les données de compte sont conservées sur PostgreSQL managé au sein de l'Espace économique européen, et certaines données, comme celles des invités d'une réservation, sont chiffrées avant d'atteindre le serveur. ROUT dit tout aussi clairement qu'il n'est pas une infrastructure aveugle et que rien de cela n'est un audit externe.",
    facts: [
      "Responsable du traitement : un créateur individuel établi à Bruxelles, en Belgique ; contact vie privée contact@rout.be.",
      "Autorité de contrôle : l'Autorité de protection des données belge (APD/GBA) à Bruxelles.",
      "La politique de confidentialité de ROUT situe les bases de données principales, les sauvegardes automatiques et les proxys de routage dans l'EEE.",
      "Les clés des services tiers connectés sont stockées chiffrées avec AES-256-GCM.",
      "Des agendas connectés, seuls des blocs libre/occupé anonymes sont conservés, jamais les titres, les participants ni les lieux.",
      "Les demandes des personnes concernées reçoivent une réponse dans un délai d'un mois calendaire.",
    ],
    sections: [
      {
        id: "donnees-conservees",
        title: "Ce que ROUT conserve et ne conserve pas",
        paragraphs: [
          "Le centre de confiance de ROUT indique, domaine par domaine, ce qui est stocké et ce qui ne l'est pas. Les images de tiers sur les pages publiques passent par le proxy de ROUT : l'adresse IP d'un visiteur n'atteint donc pas ces services.",
        ],
        table: {
          cols: ["Domaine", "Conservé", "Non conservé"],
          rows: [
            [
              "Agenda",
              "Début et fin des plages occupées, un identifiant d'événement haché",
              "Titres, descriptions, participants, lieux et liens de réunion",
            ],
            [
              "Connexion",
              "Votre compte et les scopes approuvés, des clés de connexion chiffrées",
              "Profils publicitaires ou de suivi, données hors des scopes approuvés",
            ],
            [
              "Dons",
              "Rien de l'argent lui-même",
              "Aucune copie de l'argent donné ; les paiements vont par QR code EPC directement à la banque du créateur",
            ],
            [
              "Équipes",
              "Votre rôle par workspace, des fichiers étiquetés avec leur propre périmètre",
              "Caches partagés entre périmètre personnel et workspace",
            ],
          ],
        },
      },
      {
        id: "chiffrement",
        title: "Ce qui est chiffré, et comment",
        paragraphs: [
          "Les données des invités d'une réservation sont chiffrées dans le navigateur de l'invité pour la clé de réservation de l'hôte, avec ML-KEM-1024 associé à X25519 ; le serveur ne stocke que du texte chiffré et refuse les données d'invités non chiffrées.",
          "Le registre chiffré facultatif utilise des clés générées dans le navigateur : RSA-OAEP avec des clés de 3072 bits protège l'enveloppe et AES-256-GCM protège le contenu. Le serveur stocke des clés publiques et des données chiffrées, jamais une clé privée en clair. La perte d'une clé de registre ne doit pas bloquer le compte, même si les contenus plus anciens du registre peuvent alors rester illisibles.",
        ],
      },
      {
        id: "localisation-des-donnees",
        title: "Où résident les données et quels fournisseurs ROUT nomme",
        paragraphs: [
          "La politique de confidentialité s'engage à conserver les bases de données principales, les sauvegardes et les proxys de routage au sein de l'Espace économique européen, et les demandes de réservation chiffrées sont stockées chez Scaleway à Paris. ROUT publie aussi l'infrastructure qu'il paie et parle de fournisseurs payés, pas de partenariats.",
        ],
        table: {
          cols: ["Fournisseur", "Rôle", "Siège de l'entreprise, selon ROUT"],
          rows: [
            ["Infomaniak", "E-mail", "Suisse"],
            ["Scaleway", "Stockage de fichiers", "France"],
            ["Brevo", "E-mail", "France"],
            ["bunq", "Compte bancaire", "Pays-Bas"],
            ["Didit", "Contrôles d'identité", "Espagne"],
            ["Neon", "Base de données", "États-Unis"],
          ],
        },
      },
      {
        id: "preuves",
        title: "Les preuves que ROUT publie",
        paragraphs: [
          "Plutôt qu'un certificat, ROUT publie l'état de ses propres contrôles, avec à côté de chacun ce qui reste ouvert.",
        ],
        bullets: [
          "Règles de base de données : 1 170 obligations de preuve sur 1 210 démontrées avec le solveur Z3 ; 10 déclassifiées volontairement, 30 à la frontière du serveur et 0 non démontrée.",
          "Mesures de temps : 1 000 000 de mesures par opération pour X25519, ML-KEM-1024, la comparaison en temps constant et AES-256-GCM, toutes sous le seuil, avec 4,08 comme valeur la plus élevée.",
          "Fonctions serveur : un test automatisé échoue pour toute nouvelle fonction qui ne vérifie pas qui fait la demande.",
        ],
      },
      {
        id: "vos-droits",
        title: "Vos droits et la suppression des données",
        paragraphs: [
          "La politique de confidentialité décrit l'export d'une copie lisible par machine de vos données, la suppression en libre-service des comptes et des liens, le droit de limitation ou d'opposition, et le droit d'introduire une réclamation auprès de l'autorité belge. Vous pouvez déconnecter tout service lié dans le Studio, après quoi ses jetons sont supprimés.",
        ],
      },
    ],
    limits: [
      "Selon les termes de ROUT : un test réussi n'est pas une garantie, et rien de cela n'est un audit externe.",
      "Une connexion standard est visible pour ROUT. Chiffrer le contenu stocké ne rend pas l'infrastructure aveugle au trafic qu'elle traite.",
      "RSA-OAEP et ES256 ne sont pas des algorithmes post-quantiques ; seul le chiffrement des données des invités d'une réservation est hybride.",
      "La page de conformité de ROUT indique qu'il s'agit d'un cadre d'évaluation, pas d'un certificat ni d'une déclaration générale de pleine conformité.",
      "ROUT note qu'une région européenne ne prouve à elle seule ni la conformité ni une indépendance complète, et sa liste de fournisseurs indique les États-Unis comme siège de son fournisseur de base de données.",
      "Supprimer un compte ne se résume pas à supprimer une ligne de base de données : les fichiers, les services externes et les sauvegardes suivent leur propre processus, qui selon ROUT doit encore être confirmé de façon indépendante.",
    ],
    faq: [
      {
        q: "ROUT vend-il mes données ou utilise-t-il des traceurs ?",
        a: "ROUT affirme qu'il n'y a ni traceurs publicitaires, ni profilage publicitaire, ni vente de données personnelles. Des cookies de session fonctionnels restent nécessaires pour la connexion.",
      },
      {
        q: "Où ROUT stocke-t-il les données ?",
        a: "Selon sa politique de confidentialité, sur PostgreSQL managé au sein de l'Espace économique européen, avec des sauvegardes et des proxys de routage également dans l'EEE. Les fichiers sont stockés chez Scaleway, en France.",
      },
      {
        q: "ROUT est-il conforme au RGPD ?",
        a: "La politique de confidentialité de ROUT est construite autour du RGPD : elle nomme le responsable du traitement, les bases légales et l'autorité de contrôle belge. Sa page de conformité ajoute qu'elle n'offre ni certificat ni déclaration générale de pleine conformité.",
      },
      {
        q: "ROUT est-il sûr face au post-quantique ?",
        a: "Pas dans son ensemble. ROUT indique que le chiffrement des données des invités d'une réservation combine ML-KEM-1024 et X25519, tandis que les jetons de connexion utilisent ES256, qui n'est pas résistant au post-quantique.",
      },
      {
        q: "ROUT a-t-il fait l'objet d'un audit externe ?",
        a: "ROUT répond non : il publie ses propres tests et preuves formelles et précise que rien de cela n'est un audit externe.",
      },
    ],
  },

  "open-source": {
    metaTitle: "ROUT est open source : AGPL-3.0 et auto-hébergement",
    metaDescription:
      "ROUT est open source sous AGPL-3.0-or-later. Ce que signifie le copyleft réseau, ce que contient le dépôt public et ce qu'exige votre propre instance.",
    eyebrow: "Open source",
    title: "Open source et auto-hébergement",
    lead: "ROUT publie son code et documente la manière de l'exploiter soi-même. Cette page explique la licence, les étapes de l'auto-hébergement et ce que ROUT entend par souveraineté.",
    answer:
      "ROUT est open source sous la GNU Affero General Public License, version 3 ou ultérieure (AGPL-3.0-or-later). Chacun peut lire le code dans son dépôt public, et quiconque exploite une version modifiée comme service en réseau doit publier ces modifications. ROUT documente aussi comment exploiter votre propre instance sur votre propre domaine et votre propre base de données.",
    facts: [
      "Licence : AGPL-3.0-or-later, une licence copyleft réseau.",
      "Code source : github.com/Routbe/routbe-main-website.",
      "L'auto-hébergement exige Node.js 18 ou plus récent ou Bun 1.0 ou plus récent, une base de données Postgres et un domaine avec accès DNS.",
      "Un QR code statique continue de fonctionner même si le service disparaît.",
      "Vous pouvez apporter votre propre fournisseur d'identité, comme Keycloak, Authentik ou Authelia.",
      "ROUT a été fondé par Jona Zeno Delplanche et est exploité depuis Bruxelles, en Belgique.",
    ],
    sections: [
      {
        id: "la-licence",
        title: "Ce que signifie AGPL-3.0-or-later",
        paragraphs: [
          "L'AGPL est une licence copyleft assortie d'une clause réseau. Vous pouvez lire, utiliser et modifier le code, et si vous mettez une version modifiée à la disposition d'autrui sur un réseau, vous devez lui proposer le code source correspondant. ROUT le formule ainsi : tout fork hébergé doit publier ses modifications, de sorte que les garanties voyagent avec le code.",
          "ROUT ajoute deux rappels : le texte de la licence prime sur tout résumé, et sa page ne constitue pas un avis juridique.",
        ],
      },
      {
        id: "auto-hebergement",
        title: "Exploiter votre propre instance",
        paragraphs: [
          "ROUT qualifie l'auto-hébergement de voie à part entière, pas d'ajout tardif : votre domaine, votre base de données, vos données. Son guide énumère sept étapes.",
        ],
        steps: [
          [
            "Clonez le dépôt",
            "Récupérez le code source et installez les dépendances avec Bun ou npm.",
          ],
          ["Créez une base de données", "Un projet compatible Postgres et sa chaîne de connexion."],
          [
            "Configurez l'environnement",
            "Les secrets côté serveur vont chez votre hébergeur, jamais dans le dépôt.",
          ],
          [
            "Exécutez les migrations",
            "Appliquez les fichiers SQL du dossier db pour créer les tables, la sécurité au niveau des lignes et les droits.",
          ],
          [
            "Démarrez le serveur de développement",
            "L'application tourne en local avec rechargement à chaud.",
          ],
          [
            "Déployez",
            "Construisez la version de production et pointez votre propre domaine dessus.",
          ],
          [
            "Gardez votre fork conforme",
            "Publiez le code source de votre version modifiée et conservez l'attribution et la mention de licence.",
          ],
        ],
      },
      {
        id: "souverainete",
        title: "Ce que ROUT entend par souveraineté",
        paragraphs: [
          "Pour ROUT, le contrôle inclut la capacité de changer de fournisseur. Des protocoles ouverts rendent explicites les demandes des applications et les données partagées ; l'accès au code source facilite l'inspection et la migration ; et des responsabilités séparées pour la base de données, le stockage et l'hébergement réduisent la dépendance.",
          "Son document sur la souveraineté énumère quatre piliers : l'exécution locale du générateur de QR codes dans le navigateur, une infrastructure au sein de l'Espace économique européen, la connexion par passkeys avec en option votre propre fournisseur d'identité, et la licence AGPL.",
        ],
      },
      {
        id: "ecosysteme",
        title: "ROUT et delplanche.cloud",
        paragraphs: [
          "ROUT et delplanche.cloud ont le même fondateur, Jona Zeno Delplanche. ROUT le nomme comme fondateur dans ses propres données structurées et désigne delplanche.cloud comme son site web, et sa page sur l'écosystème cite directement delplanche.cloud : la vision commune privilégie les protocoles ouverts et l'hébergement indépendant.",
          "Les conditions de ROUT le décrivent comme un projet indépendant d'infrastructure pour développeurs, exploité par une personne physique établie à Bruxelles, en Belgique. Les deux projets ont des rôles différents : delplanche.cloud est un bureau d'infrastructure pour l'hébergement suisse, et ROUT est la couche d'identité.",
        ],
      },
    ],
    limits: [
      "Le texte de la licence prime ; le résumé de ROUT, comme cette page, ne constitue pas un avis juridique.",
      "Un code source public ne prouve ni un audit ni une certification de sécurité.",
      "S'auto-héberger, c'est assurer soi-même l'exploitation : mises à jour, secrets, droits de base de données, stockage, e-mail, sauvegardes et gestion des incidents.",
      "Aucune indépendance n'est absolue : les registraires de domaines, l'hébergement et les fournisseurs de connexion facultatifs restent des dépendances.",
      "ROUT note que sa relation avec delplanche.cloud ne prouve pas que chaque fournisseur sous-jacent présente des propriétés juridiques ou techniques identiques.",
    ],
    faq: [
      {
        q: "ROUT est-il open source ?",
        a: "Oui. ROUT est publié sous licence AGPL-3.0-or-later et son code source est public sur GitHub.",
      },
      {
        q: "Puis-je héberger ROUT moi-même ?",
        a: "Oui. ROUT publie un guide d'auto-hébergement. Il vous faut Node.js 18 ou plus récent ou Bun 1.0 ou plus récent, une base de données Postgres et un domaine avec accès DNS, et vous assurez vous-même l'exploitation.",
      },
      {
        q: "Que dois-je faire si je modifie ROUT et l'exploite pour d'autres ?",
        a: "Selon l'AGPL, vous devez publier le code source de la version modifiée que vous mettez à disposition sur un réseau, et conserver intactes l'attribution à ROUT et la mention de licence. Le texte de la licence fait référence.",
      },
      {
        q: "Open source signifie-t-il que ROUT a été audité ?",
        a: "Non. ROUT précise qu'un code source public ne prouve ni un audit ni une certification de sécurité.",
      },
      {
        q: "Qui est derrière ROUT ?",
        a: "ROUT a été fondé par Jona Zeno Delplanche et est exploité depuis Bruxelles, en Belgique, comme un projet indépendant géré par une personne physique. Il publie aussi delplanche.cloud.",
      },
    ],
  },
};
