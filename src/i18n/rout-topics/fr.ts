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
          ["Ne partagez que le nécessaire", "Cochez ce que l'application peut voir. Le reste demeure chez vous."],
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
            ["Son propre code pour vous, valable uniquement chez elle", "Votre code auprès d'une autre application"],
            ["Votre nom et votre photo de profil, si vous l'autorisez", "Vos autres comptes, comme Google ou GitHub"],
            ["L'adresse e-mail que vous choisissez : réelle ou relais privé", "Les autres applications que vous utilisez"],
            ["Une preuve supplémentaire telle que « ceci est une personne réelle », uniquement si vous l'approuvez séparément", "Vos clés de paiement, vos documents ou vos alias anonymes"],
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
            ["sybil:verify", "La preuve qu'il s'agit d'une seule personne réelle", "Niveau de vérification 1 ou 2"],
            ["identity:legal_name", "Nom légal", "Niveau de vérification 2"],
            ["identity:national_id", "Numéro d'identification national", "Niveau 2, un partenaire KYC de confiance et une confirmation récente"],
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
      "Comment fonctionne la ROUT Card : une carte à deux faces, trois cartes distinctes dans Apple ou Google Wallet, des codes éphémères et ce qui attend encore une approbation.",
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
            ["Recto, grand QR code", "Ouvre le profil que vous avez choisi : public ou alias", "Tout le monde. Ne donne jamais d'accès, ne permet pas de payer"],
            ["Verso, petit QR code et NFC", "Votre code sécurisé de paiement et d'accès", "Uniquement un lecteur ou une caisse vérifiés"],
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
            ["Carte ROUT (Sovereign Key)", "Paiements et accès", "Oui", "Google Wallet : change chaque minute, fonctionne une fois. Apple Wallet : aucun"],
            ["Carte de profil public", "Votre carte de visite", "Non", "Vers votre profil public"],
            ["Carte de profil alias", "Carte de visite de votre alias", "Non", "Vers votre profil alias"],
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
            ["Réseaux sociaux", "Bluesky, Mastodon, Snapchat, Instagram, TikTok, X, LinkedIn, Discord, Twitch"],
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
            ["Domaine personnalisé", "Votre propre adresse web", "Vérification DNS, certificat et routage"],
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
            ["Ce que contient l'image", "Le contenu lui-même : une URL, une carte de contact ou une clé Wi-Fi", "Un lien court ROUT"],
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
            ["Personne réelle", "Vous êtes une personne unique, sans révéler votre nom", "Un service de vérification ou un examen manuel"],
            ["Identité légale", "Votre nom légal, d'après un document officiel", "Passeport ou eID, par exemple via itsme"],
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
            ["Sceau blanc", "Cet alias est relié à une personne vérifiée, sans révéler le nom légal", "Que les publications sont exactes ; ce n'est pas un score de réputation"],
            ["Coche bleue", "L'identité publique du profil principal a été vérifiée", "Une licence professionnelle, une garantie financière ou une caution de ROUT"],
            ["Coche rose", "Statut de créateur, géré par candidature", "Une garantie de qualité de contenu, de portée ou de collaborations"],
            ["Coche noire", "L'identité de l'entreprise a été vérifiée", "Une caution des produits, ni qu'une personne peut agir au nom de cette entreprise"],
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
          ["Lisez la signification", "Ouvrez l'explication du badge. Un contrôle de nom, un lien avec une personne et la propriété d'un compte sont des contrôles différents."],
          ["Vérifiez la source", "Pour un badge personnalisé, l'origine doit être claire. Un nom qui ressemble à celui d'une autorité officielle ne prouve aucun lien."],
          ["Vérifiez le contexte", "N'utilisez pas un badge à la place d'un contrat, d'une validation de diplôme, d'une vérification d'âge ou d'une sécurité de paiement."],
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
