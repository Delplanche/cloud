import type { RoutTopic, RoutTopicKey } from "../rout-topics";

/**
 * English texts of the in-depth ROUT pages. Every statement is taken from the
 * ROUT publications listed for the topic in ROUT_TOPIC_SOURCES; re-check them
 * before changing a fact, and keep nl.ts and fr.ts in step.
 */
export const topics: Record<RoutTopicKey, RoutTopic> = {
  identity: {
    metaTitle: "Sign in with ROUT: passkeys and OpenID Connect explained",
    metaDescription:
      "How Sign in with ROUT works: passkeys instead of passwords, OpenID Connect with PKCE, a separate identifier per app, private email relays and consent per item.",
    eyebrow: "ROUT ID",
    title: "Sign in with ROUT",
    lead: "ROUT ID is one account for ROUT itself and for other apps. This page explains how the sign-in works, what an app can and cannot learn about you, and where ROUT draws its own limits.",
    answer:
      "Sign in with ROUT is the sign-in service of ROUT (rout.be). You sign in with a passkey instead of a password, and other apps can accept your ROUT ID through the open standard OpenID Connect. Each app receives its own identifier for you and only the data you approve on the consent screen.",
    facts: [
      "Sign-in starts from passkeys, which rely on the security of your own device.",
      "Other apps connect through standard OpenID Connect, using the Authorization Code flow with PKCE.",
      "Every app gets its own identifier for you, so two apps cannot link you together.",
      "You pick the email address an app receives: your real address or a private relay.",
      "An app never sees your other accounts, the other apps you use, your payment keys, documents or aliases.",
      "You can see and disconnect connected apps under Account & Security.",
    ],
    sections: [
      {
        id: "how-it-works",
        title: "How signing in works",
        paragraphs: [
          "A passkey is stored on your device or in your password manager and is unlocked with your fingerprint, face or device code. There is no password that can leak or be phished. For irreversible changes, such as merging accounts or changing two-factor settings, ROUT asks for a one-time six-digit code by email on top of your session.",
          "You can also connect Google, Apple, Bluesky, Mastodon and other accounts as extra ways to sign in. An account whose email address was not verified by its provider is only linked after you enter an email code, so nobody can take over an account by typing in your address.",
        ],
        steps: [
          ["Create your passkey", "One confirmation with your fingerprint or face."],
          ["Choose Sign in with ROUT", "In any app that supports ROUT."],
          ["Share only what is needed", "Tick what the app may see. The rest stays with you."],
        ],
      },
      {
        id: "what-apps-see",
        title: "What an app can and cannot see",
        paragraphs: [
          "The first time you sign in to an app with ROUT, a consent screen shows which data the app requests. An app never receives more than you allow, and you can revoke access later.",
        ],
        table: {
          cols: ["An app can receive", "An app never receives"],
          rows: [
            ["Its own code for you, valid only at that app", "Your code at another app"],
            [
              "Your name and profile photo, if you allow it",
              "Your other accounts, such as Google or GitHub",
            ],
            ["The email address you pick: real or private relay", "Which other apps you use"],
            [
              "Extra proof such as 'this is a real human', only if you approve it separately",
              "Your payment keys, documents or anonymous aliases",
            ],
          ],
        },
      },
      {
        id: "pairwise-identifiers",
        title: "A separate identifier per app",
        paragraphs: [
          "ROUT uses what OpenID Connect calls pairwise subject identifiers. The identifier an app receives is bound to that app, so it is useless anywhere else and two apps cannot compare notes to recognise the same person.",
          "The same idea applies to email. Per app you choose between your real address and a private relay address. If you later change your address, ROUT only tells the apps you tick, and a private relay is never silently replaced by your real address.",
        ],
      },
      {
        id: "graduated-consent",
        title: "Asking for more only when needed",
        paragraphs: [
          "ROUT recommends that apps start small and request sensitive data only at the moment they need it. The consent screen then shows only what is new. Every sensitive disclosure is logged, so members can see who received what.",
        ],
        table: {
          cols: ["Scope", "What the app gets", "Requires"],
          rows: [
            ["sybil:verify", "Proof that this is one real human", "Verification tier 1 or 2"],
            ["identity:legal_name", "Legal name", "Verification tier 2"],
            [
              "identity:national_id",
              "National id number",
              "Tier 2, a trusted KYC partner and a fresh step-up",
            ],
          ],
        },
      },
      {
        id: "blind-hash-matching",
        title: "Recognising an existing customer without sharing lists",
        paragraphs: [
          "An app may already know a customer by email or by a GitHub id. With what ROUT calls Blind Hash Matching the app never asks ROUT which accounts a person has. It sends hashes of what it already knows, in the part of the address after the # that is never sent to servers. The member's browser compares them locally, and only the one identity the member confirms comes back.",
          "The app gets no list of linked accounts, no signal that a hash did not match and no match without consent.",
        ],
      },
    ],
    limits: [
      "ROUT is not a blind identity provider. Sign-in requests, sessions, consent and token issuance are visible to ROUT; pairwise identifiers limit correlation by apps, not by ROUT.",
      "ROUT's developer page on OpenID Connect describes a phase-1 implementation and states that a protocol description is not an availability guarantee.",
      "Tokens are signed with ES256, which is not a post-quantum algorithm; ROUT says hybrid post-quantum signing is currently disabled.",
      "Recovering an account and decrypting an encrypted ledger are different matters. Without a usable ledger key, older content may stay unreadable.",
      "A session at ROUT is not automatically a session in another app; that app still runs its own checks.",
    ],
    faq: [
      {
        q: "What happens if I lose my phone?",
        a: "ROUT says you can set up several passkeys, an authenticator app and recovery codes. Sensitive actions always ask for a fresh confirmation. ROUT also warns not to remove your last usable sign-in method without checking a working alternative.",
      },
      {
        q: "Can apps track me across sites with my ROUT ID?",
        a: "No. Each app gets its own identifier for you, so two apps cannot link you to each other through ROUT.",
      },
      {
        q: "Does ROUT see which apps I use?",
        a: "ROUT sees the apps you sign in to with ROUT, because it issues the sign-in. They are listed in your overview so you can revoke them. Apps themselves never learn which other apps you use.",
      },
      {
        q: "Do apps get my real email address?",
        a: "Only if you choose so. Otherwise the app receives a private relay address that forwards to you.",
      },
      {
        q: "Is Sign in with ROUT a replacement for Auth0?",
        a: "ROUT presents it as an alternative, and adds that it is not an unchecked drop-in equivalent: protocol support, security maintenance, data location and recovery procedures should be examined first.",
      },
    ],
  },

  card: {
    metaTitle: "ROUT Card and Wallet: three passes, explained",
    metaDescription:
      "How the ROUT Card works: a two-sided card, three separate passes in Apple or Google Wallet, codes that expire within minutes, and what is still awaiting approval.",
    eyebrow: "ROUT Card",
    title: "The ROUT Card and Wallet",
    lead: "ROUT separates your business card from your key. This page explains the three passes, what each side of the card does, what happens when you lose it and what is not available yet.",
    answer:
      "The ROUT Card is ROUT's secure card for payments and access. It sits next to two ordinary profile cards in Apple or Google Wallet, so a business card and a payment key never share a pass. Only verified members can create cards, and ROUT states that the secure card is still awaiting NFC approval from Google and Apple.",
    facts: [
      "Three passes: the ROUT card (Sovereign Key), a public profile card and an alias profile card.",
      "The large QR on the front opens a profile. It never grants access and cannot pay.",
      "For a public profile, the front QR ends in six digits that change every 10 minutes.",
      "The small QR on the back is a long, single-use secure code that expires every minute and never links to a profile.",
      "In Apple Wallet the ROUT card works with NFC only; in Google Wallet it also shows a QR that renews every minute.",
      "One button freezes the card; all QR and live codes stop working until you unfreeze it.",
    ],
    sections: [
      {
        id: "two-sides",
        title: "Two sides, two jobs",
        paragraphs: [
          "Each side of the card has its own job. The front is for showing who you are; the back is for payments and access. For a public profile the front link ends in six digits that change every 10 minutes, so a forwarded photo of your card goes stale quickly. A partner such as a pool or a transport operator can ask whether the code is still fresh; ordinary visitors simply land on your profile.",
        ],
        table: {
          cols: ["Side", "What it is", "Who may scan it"],
          rows: [
            [
              "Front, large QR",
              "Opens the profile you chose: public or alias",
              "Anyone. Never grants access, cannot pay",
            ],
            [
              "Back, small QR and NFC",
              "Your secure payment and access code",
              "Only a verified reader or till",
            ],
          ],
        },
      },
      {
        id: "three-passes",
        title: "Three passes in your wallet",
        paragraphs: [
          "Under Wallet in a ROUT account there are three separate cards. They are deliberately apart: the ROUT card carries no profile data, and profile cards never carry NFC and can never pay.",
        ],
        table: {
          cols: ["Pass", "Purpose", "NFC", "QR code"],
          rows: [
            [
              "ROUT card (Sovereign Key)",
              "Payments and access",
              "Yes",
              "Google Wallet: changes every minute, works once. Apple Wallet: none",
            ],
            ["Public profile card", "Your business card", "No", "To your public profile"],
            ["Alias profile card", "Business card for your alias", "No", "To your alias profile"],
          ],
        },
      },
      {
        id: "availability",
        title: "What is available today",
        paragraphs: [
          "ROUT is explicit about the state of the card. Profile cards work once Apple and Google issuing is set up for ROUT. The secure ROUT card becomes available once Google (Smart Tap) and Apple approve the NFC feature; until then the Wallet screen shows 'Not available yet'. The physical card follows later.",
          "On its home page ROUT adds that in-app payments are currently in a controlled pilot, pending approval by the payment networks.",
        ],
      },
      {
        id: "privacy-of-the-card",
        title: "Card number and privacy",
        paragraphs: [
          "The card number is derived with a secret key. It does not reveal your internal account id, and cards for your main profile and your aliases cannot be linked to each other. The serial stays the same when you change your username.",
          "You choose where the front leads: your public profile or your alias profile. ROUT notes that while the alias is selected, anyone scanning your card can see that this alias belongs to you.",
        ],
      },
      {
        id: "lost-or-stolen",
        title: "Lost, changed or removed",
        paragraphs: [
          "If you lose your phone or card, you freeze the ROUT card in your account and all codes stop working immediately. A finder cannot pay with it or see whose it is, beyond the profile you share publicly. Removing a pass from your Wallet app only removes that copy; your account and your cards in ROUT remain. Because a saved pass may show an older state, every scan checks the current status with ROUT.",
        ],
      },
    ],
    limits: [
      "The secure ROUT card is not generally available yet: it awaits NFC approval from Google (Smart Tap) and Apple, and the physical card follows later.",
      "In-app payments are, in ROUT's words, in a controlled pilot pending approval by the payment networks.",
      "ROUT states that a Wallet pass is not automatically proof of identity.",
      "Without a verified profile you cannot add wallet cards, and the private card requires two-step verification.",
      "If the front QR points to your alias, a person scanning the card can see that the alias belongs to you.",
    ],
    faq: [
      {
        q: "What happens when someone scans my ROUT card?",
        a: "The large QR on the front opens the profile you chose and nothing more. The small code on the back is not a web address: only a ROUT reader or till can check it, and each code works once and expires after a minute.",
      },
      {
        q: "Why are there three separate cards?",
        a: "So your business card and your key never share a pass. Seeing a profile card grants no access, and the secure card carries no profile data.",
      },
      {
        q: "Does the ROUT card work in Apple Wallet?",
        a: "The profile cards do. The secure card works with NFC only on Apple, because Apple does not allow a changing QR code, and it still awaits Apple's NFC approval.",
      },
      {
        q: "Who can get a ROUT card?",
        a: "Only verified members can create cards. ROUT's product page adds that the private card requires two-step verification to be switched on.",
      },
      {
        q: "What should I do if I lose my card?",
        a: "Freeze it in your ROUT account. All QR and live codes stop working at once, and you can unfreeze it when you find it again.",
      },
    ],
  },

  profiles: {
    metaTitle: "ROUT profile hub: link in bio with audiences and aliases",
    metaDescription:
      "What a ROUT profile hub is: one designed page for links, socials, media and bookings, with separate audiences, a privacy alias, integrations and your own domain.",
    eyebrow: "ROUT Profiles",
    title: "The ROUT profile hub",
    lead: "A profile hub brings your links, connected accounts and selected information together at one address. This page covers what you can show, who sees it and how names and domains work.",
    answer:
      "A ROUT profile hub is a designed page at rout.be/@yourname that gathers your links, social accounts, media, bookings and contact options. You decide per block and per connection who sees it, and you can add a separate alias page that is not linked to your real name. ROUT states that it is free for personal use.",
    facts: [
      "Your public profile lives at rout.be/@yourname; a privacy alias lives on a separate /u/ address.",
      "Blocks combine links, media, connections, a guestbook and bookings in one hub.",
      "Each connection can target a professional audience, a social audience or both.",
      "Saving a draft in the Studio is not publishing; publication is a separate, explicit step.",
      "Tokens of connected services are stored encrypted on the server and never sent to the browser.",
      "After a DNS check, your own domain can show your ROUT profile.",
    ],
    sections: [
      {
        id: "what-it-is",
        title: "More than a list of links",
        paragraphs: [
          "ROUT describes the profile hub as blocks rather than a list of links. You combine links, media, connected accounts, a guestbook and bookings in one recognisable page, edit it in the Studio and check the public view before you share it.",
          "Live blocks only appear when they are true: music, a game or a new post is shown only while you are actually active or just were.",
        ],
      },
      {
        id: "audiences-and-aliases",
        title: "Two audiences and a privacy alias",
        paragraphs: [
          "Connected accounts can target a professional audience, a social audience or both, and you choose per connection whether it appears at all. A linked account does not give ROUT general permission to publish everything from that provider.",
          "An alias is a separate page on a /u/ address that is not linked to your real name. Root profiles, privacy aliases and workspaces are separate presentation spaces, and choices for your personal profile do not automatically change those of your alias.",
        ],
      },
      {
        id: "integrations",
        title: "What you can connect",
        paragraphs: [
          "In the Connections Hub you link the places where you are active. ROUT says your total reach only counts accounts you have genuinely connected, with no estimated or inflated numbers. Visitors view cached cards, so their IP address does not end up with the third-party service, and disconnecting revokes access and deletes the data.",
        ],
        table: {
          cols: ["Category", "Examples ROUT lists"],
          rows: [
            ["Music and video", "Spotify (now listening), YouTube channel card"],
            [
              "Social",
              "Bluesky, Mastodon, Snapchat, Instagram, TikTok, X, LinkedIn, Discord, Twitch",
            ],
            ["Code and work", "GitHub, GitLab, WakaTime"],
            ["Gaming and learning", "Chess.com, Lichess, Duolingo"],
            ["Publishing and payments", "RSS, Lightning, Monero, Ethereum"],
          ],
        },
      },
      {
        id: "names-and-domains",
        title: "Names, workspaces and your own domain",
        paragraphs: [
          "A personal name, a workspace and a custom domain have different owners and responsibilities. Verified members, Early Believers and paying members can also get a forwarding address in the form yourname@rout.be; messages arrive in your existing mailbox, ROUT keeps no copy as a mailbox, and your real address is never shown.",
        ],
        table: {
          cols: ["Choice", "Context", "Keep in mind"],
          rows: [
            ["@name", "Personal identity", "Handle and profile visibility"],
            ["w/company", "Organisation", "Ownership and member permissions"],
            ["Custom domain", "Your own web address", "DNS verification, certificate and routing"],
          ],
        },
      },
      {
        id: "compared-with-link-in-bio-tools",
        title: "Compared with other link-in-bio tools",
        paragraphs: [
          "ROUT presents its profile hub as an alternative to services such as Linktree, with an open AGPLv3 code base and its own design direction. Its comparison page is deliberately careful: it asks readers to compare the current features, tracking settings and prices of both providers, and says that unverified claims about competitors do not belong in a fair comparison. We follow that rule and describe only what ROUT says about itself.",
        ],
      },
    ],
    limits: [
      "A username you typed in yourself is not the same as an identity verified by a provider.",
      "Owning a domain is not proof of a verified person or a business registration.",
      "Changing a handle or domain can break existing links, QR codes and external bios; ROUT advises not to rely on a permanent redirect without testing it.",
      "Availability varies by integration: a link, a public card and a verified connection do not mean the same thing.",
      "A privacy-first design does not release you from reviewing the external embeds and links you add yourself.",
    ],
    faq: [
      {
        q: "Is ROUT a Linktree alternative?",
        a: "ROUT says yes, and that it goes further: audiences, live blocks, an alias, verification and a card are included, free for personal use. It also asks you to compare current features and prices yourself.",
      },
      {
        q: "Who sees my connected accounts?",
        a: "Only what you switch on. Connecting a service does not let ROUT show everything from it, and you choose per connection which audience sees it.",
      },
      {
        q: "Can I use my own domain for my ROUT profile?",
        a: "Yes. After a DNS check proving ownership, your domain can show your ROUT profile.",
      },
      {
        q: "What is a ROUT alias?",
        a: "A separate profile page on a /u/ address that is not linked to your real name. It never shows your legal name, though you can choose to show a 'real human' badge on it.",
      },
      {
        q: "Does ROUT inflate follower numbers?",
        a: "ROUT states that total reach only counts accounts you have genuinely connected, and that no estimated or inflated numbers are shown.",
      },
    ],
  },

  "qr-links": {
    metaTitle: "ROUT QR codes and short links: static, dynamic, no cookies",
    metaDescription:
      "How ROUT QR codes and short links work: static codes made in your browser, dynamic codes you can redirect after printing, and statistics without cookies.",
    eyebrow: "ROUT QR Studio and ROUT Links",
    title: "QR codes and short links",
    lead: "ROUT makes QR codes and short links for print and campaigns. This page explains the difference between static and dynamic codes, what is measured and what a dynamic code depends on.",
    answer:
      "ROUT makes two kinds of QR code. A static code holds its content directly, is drawn in your own browser and keeps working without ROUT. A dynamic code points to a short ROUT link whose destination you can change later, with usage statistics that work without cookies.",
    facts: [
      "Static QR codes are generated entirely in the browser; ROUT states the content never reaches its servers.",
      "No account is needed to create and download a static code; a dynamic code needs an account.",
      "Content types include URL, vCard, Wi-Fi, email, SMS, WhatsApp, EPC payment and PDF.",
      "Exports are available as SVG, PNG and PDF, and a batch engine makes codes for a whole list.",
      "Short links can use a custom alias on rout.be or on your own domain.",
      "Statistics are limited to timestamp, country and device family; deleting a link erases its statistics.",
    ],
    sections: [
      {
        id: "static-or-dynamic",
        title: "Static or dynamic",
        paragraphs: [
          "The choice decides what your printed material depends on. A static code never changes once printed and needs no service to work. A dynamic code contains a short link, for example rout.be/xyz, that forwards to the final destination you manage in the Studio.",
        ],
        table: {
          cols: ["", "Static QR code", "Dynamic QR code"],
          rows: [
            [
              "What the image contains",
              "The content itself: a URL, contact card or Wi-Fi key",
              "A short ROUT link",
            ],
            ["Where it is made", "In your own browser", "In your ROUT account"],
            ["Account needed", "No", "Yes"],
            ["Change the destination later", "No", "Yes, without reprinting"],
            ["Depends on ROUT to keep working", "No", "Yes"],
          ],
        },
      },
      {
        id: "design-and-print",
        title: "Designing a code that still scans",
        paragraphs: [
          "The QR Studio lets you set dot shape, corners, colours and a logo, with a contrast check that keeps the code readable. ROUT's guidance is practical: test the export with several phones at the size you will actually use, keep a clear quiet zone around the code, avoid low contrast and do not let a logo make the code unreadable. SVG suits scalable print; a raster export is handy for documents and messages.",
        ],
      },
      {
        id: "short-links",
        title: "Short links",
        paragraphs: [
          "A short link has a custom alias, on rout.be or on your own domain, and its own destination and life cycle next to your profile. You can change the destination whenever you want while the link stays the same. UTM parameters keep sources and campaigns apart.",
        ],
      },
      {
        id: "statistics-without-cookies",
        title: "Statistics without cookies",
        paragraphs: [
          "ROUT's privacy policy describes the scan data as coarse and anonymised: a timestamp, country-level location and device family. Full visitor IP addresses are never logged or stored, browser fingerprinting is disabled and there is no advertising profiling or cross-site tracking. Statistics are tied to the life of the link: deleting a link erases its aggregated statistics.",
          "ROUT is also transparent about the transport layer. Resolving a dynamic link necessarily passes through network nodes, where the IP address and User-Agent are processed in memory for routing and protection against attacks, without long-term retention.",
        ],
      },
    ],
    limits: [
      "A dynamic code only keeps working while the short link, your rights, the domain and the routing service remain available. ROUT itself says that 'never expires' is not a correct guarantee.",
      "Deleted links, expired domains and unavailable routing can make printed material unusable.",
      "'Without cookies' does not automatically mean no personal data is processed; ROUT gives no general GDPR guarantee for analytics.",
      "ROUT notes that AGPLv3 is about the software licence, not automatically about GDPR compliance.",
      "No unlimited enterprise capacity is promised for the batch engine or the API.",
    ],
    faq: [
      {
        q: "Do I need an account to make a QR code with ROUT?",
        a: "Not for a static code, which you create and download without an account. You do need an account for a dynamic code whose destination you want to change later.",
      },
      {
        q: "Will my ROUT QR code expire?",
        a: "A static code does not: it contains its content directly and works without ROUT. A dynamic code works as long as its link exists in your account and the routing behind it is available.",
      },
      {
        q: "Is the content of my QR code sent to a server?",
        a: "For static codes, no. ROUT states they are generated entirely in your browser and that URLs, contact cards, Wi-Fi keys and IBANs never touch its servers. Only what you save goes to your account.",
      },
      {
        q: "What exactly does ROUT measure on a scan?",
        a: "Counts of clicks and scans with a timestamp, country and device family, and for campaigns the source. No personal profiles, no full IP addresses and no fingerprinting.",
      },
      {
        q: "Is ROUT a Bitly alternative?",
        a: "ROUT presents it as a European alternative without tracking cookies, and asks you to review source code, retention, redirects, custom domains and the current terms of both services.",
      },
    ],
  },

  verification: {
    metaTitle: "ROUT verification and badges: what each one proves",
    metaDescription:
      "The two verification levels of ROUT, real human and legal identity, the four badges and their meaning, and what a badge or credential explicitly does not prove.",
    eyebrow: "Trust signals",
    title: "Verification and badges",
    lead: "A badge tells you something specific. This page explains the two levels of confirmation in ROUT, the four badges and what ROUT says each of them does not prove.",
    answer:
      "ROUT has two levels of confirmation. 'Real human' proves you are one unique person without revealing your name; 'legal identity' confirms your legal name from an official document such as a passport or eID. Four badges show the result, and ROUT stresses that none of them is a reason to trust someone blindly.",
    facts: [
      "Real human: confirmed by a verification service or a manual review, without revealing your name.",
      "Legal identity: confirmed from a passport or eID, for example via itsme; it also confirms you are a real human.",
      "A main profile shows the blue checkmark and legal name after legal verification; an alias never shows a legal name.",
      "Four badges: white seal (linked to a human), blue (public identity), pink (creator) and black (verified business).",
      "Tip pages and wallet cards are only available to verified members.",
      "Credentials from apps come in three types: badge, certificate and diploma.",
    ],
    sections: [
      {
        id: "two-levels",
        title: "Two levels of confirmation",
        paragraphs: [
          "You choose what you want checked. ROUT treats human verification and legal identity verification as different signals, not the same promise.",
        ],
        table: {
          cols: ["Level", "What it proves", "How"],
          rows: [
            [
              "Real human",
              "You are one unique person, without revealing your name",
              "A verification service or manual review",
            ],
            [
              "Legal identity",
              "Your legal name, from an official document",
              "Passport or eID, for example via itsme",
            ],
          ],
        },
      },
      {
        id: "four-badges",
        title: "Four badges, four meanings",
        paragraphs: [
          "ROUT asks readers not to look only at the colour: the meaning and the source go together.",
        ],
        table: {
          cols: ["Badge", "What it says", "What it does not say"],
          rows: [
            [
              "White seal",
              "This alias is linked to a verified human, without revealing the legal name",
              "That posts are accurate; it is not a reputation score",
            ],
            [
              "Blue checkmark",
              "The public identity of the main profile was verified",
              "A professional licence, financial guarantee or endorsement by ROUT",
            ],
            [
              "Pink checkmark",
              "Creator status, managed through an application",
              "A guarantee of content quality, reach or collaborations",
            ],
            [
              "Black checkmark",
              "The business identity was verified",
              "An endorsement of products, or that a person may act for that company",
            ],
          ],
        },
      },
      {
        id: "credentials",
        title: "Custom badges and credentials",
        paragraphs: [
          "A custom badge can represent a club, family, organisation or other issuer. A diploma or certificate is a statement by that issuer and does not carry the meaning of a ROUT identity badge. On a public profile, published credentials are grouped under the name of the app that issued them, so their origin stays recognisable.",
          "Publishing is a separate choice: a received item appears publicly only after acceptance, on a public profile, in a published app section and with active app consent. Revoked items stay out of the public view.",
        ],
      },
      {
        id: "how-to-read-a-profile",
        title: "How to evaluate a profile",
        paragraphs: [
          "ROUT gives three steps for reading a profile, and reminds readers that for sensitive transactions they should always check the domain, the context and the authorisation of the contact person.",
        ],
        steps: [
          [
            "Read the meaning",
            "Open the badge explanation. A name check, a human link and account ownership are different checks.",
          ],
          [
            "Check the source",
            "With a custom badge the origin must be clear. A name that resembles an official authority is not proof of a relationship.",
          ],
          [
            "Check the context",
            "Do not use a badge in place of a contract, diploma validation, age verification or payment security.",
          ],
        ],
      },
    ],
    limits: [
      "A badge is never a reason to trust someone blindly; it is not a reputation score, a licence or an endorsement by ROUT.",
      "Badges are not valid forever: revocation, account changes and new checks can affect a signal.",
      "The current app credential structure is not a complete W3C Verifiable Credentials implementation.",
      "ROUT states that an external issuance API and complete acceptance controls are not yet available as a verified service.",
      "A title and a nice icon do not prove accreditation; a visual badge is not automatically a cryptographically verifiable credential.",
    ],
    faq: [
      {
        q: "Can I give myself an official checkmark on ROUT?",
        a: "No. A profile field, image or custom badge cannot grant official verification status. That status is verified separately.",
      },
      {
        q: "Why does my alias not show the same name as my main profile?",
        a: "An alias may exist precisely to keep your legal name private. A human link can be visible without publishing that name.",
      },
      {
        q: "Are ROUT badges valid forever?",
        a: "No. Status and context can change. ROUT advises checking the current explanation rather than an old screenshot.",
      },
      {
        q: "Does a badge prove that a person is unique?",
        a: "Not every badge does. The 'real human' level is about being one unique person; other badges say something about identity, creator status or a business.",
      },
      {
        q: "What does legal verification show publicly?",
        a: "On your main profile: the blue checkmark and your legal name. On an alias: never your legal name.",
      },
    ],
  },

  creators: {
    metaTitle: "ROUT bookings, support pages and anonymous questions",
    metaDescription:
      "How ROUT handles bookings with encrypted guest details, tip pages that pay straight to your bank, and anonymous questions with clear limits on anonymity.",
    eyebrow: "ROUT Bookings, Support and Questions",
    title: "Bookings, support and questions",
    lead: "Three tools turn a profile into a place where people can book you, thank you and ask you something. This page explains how each works and where ROUT says its protection ends.",
    answer:
      "ROUT gives creators and freelancers three tools on their profile: a booking page, a support page for tips and an inbox for anonymous questions. Guest details for bookings are encrypted in the guest's browser, tips go straight to your own bank account without commission, and the sender of a question is never shown to the recipient.",
    facts: [
      "Bookings: visitors need no account, see times in their own time zone and hold a chosen time for 5 minutes.",
      "Guest name, email, note and answers are encrypted in the guest's browser with ML-KEM-1024 and X25519.",
      "From connected calendars ROUT only keeps when you are busy, never titles, places or attendees.",
      "Support pages show a SEPA QR code and your IBAN; ROUT holds no intermediary account and takes no commission.",
      "Receiving anonymous questions is off by default; the owner chooses everyone, members or verified members.",
      "A question is at most 300 characters; an answer at most 1,000.",
    ],
    sections: [
      {
        id: "bookings",
        title: "Bookings",
        paragraphs: [
          "You create a meeting type with a length, a place (video, address or phone) and whether you confirm each request first. You set working hours and exceptions, and can connect your own calendar through a calendar link (ICS) or CalDAV. Visitors see a month calendar with free times grouped by morning, afternoon and evening, in their own time zone.",
          "Your rules include breaks before and after meetings, a minimum notice, how far ahead people can book and a maximum per day, week or month. Group sessions have a fixed number of seats, and in a workspace a meeting can go to one team member, to whoever is free first or to all members together. Every booking is checked at the moment it is made, so nobody gets double-booked.",
        ],
      },
      {
        id: "encrypted-guest-details",
        title: "Encrypted guest details",
        paragraphs: [
          "ROUT describes exactly what is and is not hidden from its own server. Every encrypted copy is padded to 1, 4 or 16 KiB, so its size does not reveal how much someone wrote. Because ROUT does not know the guest's email address, it sends no confirmation email; the guest gets a confirmation page with a button to add the meeting to their calendar.",
        ],
        table: {
          cols: ["Encrypted in the guest's browser", "Visible to the server"],
          rows: [
            ["Name", "The chosen time"],
            ["Email address", "The meeting type"],
            ["Note", "The guest's time zone"],
            [
              "Every answer to your questions",
              "Status, payment status and technical data such as an IP address",
            ],
          ],
        },
      },
      {
        id: "support-pages",
        title: "Support and payment pages",
        paragraphs: [
          "ROUT never moves money itself. A support page shows an EPC/SEPA QR code and your IBAN as text; a visitor scans it with their banking app and confirms. For card payments you can connect your own Stripe or Mollie account. ROUT stores the key encrypted and only uses it at the moment of payment, and for Stripe it only accepts restricted keys.",
          "To prevent anyone redirecting payments through a free alias, a support page requires a verified account, and the account holder's name must match your confirmed legal or approved business name.",
        ],
      },
      {
        id: "anonymous-questions",
        title: "Anonymous questions",
        paragraphs: [
          "You can receive questions through a block on your profile or a separate question page. Even if an account is required to write, account details are never shown to the recipient. A received question is not automatically public: it only appears when you publish it together with an answer. You can mute a sender without learning who it is.",
          "Ghost Mode is optional help for the sender: on request it suggests a more neutral wording, which the sender reviews, edits or discards before sending. For members under 16, ROUT asks a parent or guardian for consent, and the parent chooses who may send messages.",
        ],
        bullets: [
          "Messages: at most five per minute and twenty per hour per IP address.",
          "Rewrites with Ghost Mode: at most three per minute and twenty per hour per IP address.",
          "A send confirmation is not a delivery or read receipt.",
        ],
      },
    ],
    limits: [
      "ROUT states that a real booking on the live site with this encryption has not been confirmed yet.",
      "The host's public key comes from ROUT's server; as with any encryption in a web browser, you trust the server to deliver the right key.",
      "Short booking requests sent before November 2026 remain stored unencrypted.",
      "Anonymous is not untraceable: text, context and timing can reveal identity, and limits per IP address and a hashed device cookie exist to stop abuse.",
      "Ghost Mode does not hide your identity or guarantee anonymity; a rewrite sends the text to the configured AI service, by default Infomaniak AI Tools.",
      "The question inbox is not an emergency channel and is not described as an end-to-end encrypted messaging service.",
    ],
    faq: [
      {
        q: "Do visitors need a ROUT account to book a meeting?",
        a: "No. They pick a time, enter their details and can add the meeting to their own calendar.",
      },
      {
        q: "Can ROUT read the details guests enter when booking?",
        a: "ROUT states that name, email, note and answers are encrypted in the guest's browser and that the server only stores encrypted text. The time, meeting type, time zone and status stay readable.",
      },
      {
        q: "Does ROUT keep part of my tips?",
        a: "No. The money goes from the visitor straight to your bank account, or to your own Stripe or Mollie account. ROUT is not an intermediary account and takes no commission.",
      },
      {
        q: "Can I see who sent me an anonymous question?",
        a: "No. ROUT never shows the sender to the recipient. It does warn senders that the content of a message can still make them recognisable.",
      },
      {
        q: "Can I keep using Cal.com or Calendly?",
        a: "Yes. You can show a card with a Cal.com or Calendly booking link on your profile; that service then handles the meetings and confirmations.",
      },
    ],
  },

  workspaces: {
    metaTitle: "ROUT workspaces and pricing: plans, roles and domains",
    metaDescription:
      "What ROUT costs and how workspaces work: free for individuals, four workspace plans from €0 to €19.99 a month, five team roles and verified custom domains.",
    eyebrow: "ROUT Workspaces",
    title: "Workspaces and pricing",
    lead: "ROUT is free for people and asks organisations to pay for shared environments. This page lists the plans ROUT publishes, the five team roles and how a custom domain is verified.",
    answer:
      "ROUT is free for individuals. Organisations use workspaces: a separate environment with its own page at rout.be/w/name, its own design, QR codes, team roles and optionally a verified domain. ROUT lists four workspace plans, from Starter at €0 to Max at €19.99 per month.",
    facts: [
      "ROUT's home page describes personal use as 100% free, forever.",
      "Four workspace plans: Starter €0, Core €3.99, Pro €7.99 and Max €19.99 per month.",
      "Paying yearly costs ten monthly amounts for twelve months.",
      "Usage counts per workspace, not per person; your personal environment has its own separate limits.",
      "Five roles: Owner, Admin, Developer, Editor and Viewer, checked on the server on every action.",
      "A custom domain is verified with a TXT record, and can belong to only one workspace at a time.",
    ],
    sections: [
      {
        id: "what-a-workspace-is",
        title: "What a workspace is",
        paragraphs: [
          "ROUT uses an image to explain it: your personal identity is the key, and a workspace is a building you have access to. Each environment has its own members and its own files, QR codes and apps. Switching environment does not change who you are, and team members work in the workspace without seeing each other's personal accounts.",
          "ROUT suggests workspaces for agencies, creators with a brand and small businesses, for example one workspace per client.",
        ],
      },
      {
        id: "plans",
        title: "The plans ROUT publishes",
        paragraphs: [
          "An upgrade applies to the whole workspace at once: all members get the higher limits. Pro and Max also give a workspace address without a random suffix. When storage is full, ROUT refuses new uploads until you clean up files or choose a larger plan.",
        ],
        table: {
          cols: ["Plan", "Price per month", "Storage", "QR codes", "OAuth apps"],
          rows: [
            ["Starter", "€0", "None", "5", "1"],
            ["Core", "€3.99", "5 GB", "50", "3"],
            ["Pro", "€7.99", "50 GB", "Unlimited", "10"],
            ["Max", "€19.99", "250 GB", "Unlimited", "Unlimited"],
          ],
        },
      },
      {
        id: "team-roles",
        title: "Five roles, one rule set",
        paragraphs: [
          "Every person in a workspace has exactly one role. Changing roles and removing members asks for an extra confirmation of your identity, and the last owner cannot be removed or demoted. When you invite someone by @username, you never see that person's email address.",
        ],
        table: {
          cols: ["Role", "What it can do"],
          rows: [
            [
              "Owner",
              "Final responsibility: billing, transferring ownership and deleting the workspace",
            ],
            [
              "Admin",
              "Daily management: members, roles (except owner), name, custom domain and developer tools",
            ],
            ["Developer", "Developer Console: API keys, webhooks and OAuth apps of the workspace"],
            ["Editor", "Maintains the profile hub and makes QR codes and short links"],
            ["Viewer", "Can look at the profile hub and settings, not edit them"],
          ],
        },
      },
      {
        id: "custom-domains",
        title: "Verifying your own domain",
        paragraphs: [
          "With a verified domain, the workspace page shows your domain as its official link and proves to visitors that the workspace belongs to your company. Only an Owner or Admin can connect a domain. The verification value is cryptographically bound to your workspace, so another workspace cannot reuse the same record.",
        ],
        steps: [
          ["Enter the domain", "In Workspace, Settings, Domain, for example link.company.be."],
          [
            "Copy the TXT record",
            "ROUT shows a record name (_rout.yourdomain) and a unique value.",
          ],
          ["Add it at your DNS provider", "Create a TXT record with exactly that name and value."],
          ["Verify", "ROUT reads the record; if it matches, the domain is marked as verified."],
        ],
      },
      {
        id: "keys-belong-to-the-workspace",
        title: "Keys belong to the workspace",
        paragraphs: [
          "An API key or OAuth app created while a workspace is active belongs to that workspace, not to the person who made it. An integration therefore stays visible and manageable for the team when a developer leaves. ROUT still advises rotating keys on departure: create a replacement, update your servers, test, and only then revoke the old key.",
        ],
      },
    ],
    limits: [
      "ROUT states that paid limits only start after a confirmed payment, and that checkout from within the app is not live yet.",
      "Choosing a plan when creating a workspace is stored as a preference; it does not activate paid rights.",
      "QR codes and short links are not yet restricted per role: every member of a workspace can create them.",
      "Registering your own webhook addresses in the console is still being prepared.",
      "Fully white-label QR codes and short links on your own domain belong to the higher plans and depend on active rights.",
      "Prices are those ROUT published when we last checked; ROUT's own pages are the reference.",
    ],
    faq: [
      {
        q: "Is ROUT free?",
        a: "For individuals, yes: ROUT describes personal use as 100% free, forever. Workspaces for teams have a free Starter plan and paid plans from €3.99 per month.",
      },
      {
        q: "What does a ROUT workspace cost?",
        a: "ROUT lists Starter at €0, Core at €3.99, Pro at €7.99 and Max at €19.99 per month. Paid yearly, you pay ten monthly amounts for twelve months.",
      },
      {
        q: "Does my team see my personal profile?",
        a: "No. A workspace and a personal account are separate environments, and switching wipes temporarily cached data in your browser.",
      },
      {
        q: "Who can change the plan of a workspace?",
        a: "Billing belongs to the owner of the workspace.",
      },
      {
        q: "What happens to API keys when a developer leaves?",
        a: "Keys created in the workspace stay in the workspace's list. ROUT advises rotating them on departure so the person who left can no longer use them.",
      },
    ],
  },

  developers: {
    metaTitle: "ROUT for developers and AI agents: OIDC, webhooks, MCP",
    metaDescription:
      "How developers integrate ROUT: OpenID Connect with PKCE, signed webhooks, an MCP server for AI agents, llms.txt and machine-readable profiles, with stated limits.",
    eyebrow: "ROUT Developers",
    title: "Developers and AI agents",
    lead: "ROUT documents its interfaces in the open and is built to be read by machines. This page summarises the sign-in integration, webhooks, the MCP server and the rules ROUT sets for AI agents.",
    answer:
      "Developers add Sign in with ROUT with any standard OpenID Connect library, using the Authorization Code flow with PKCE. ROUT also signs its webhooks, publishes an OpenAPI description and an llms.txt guide, and runs an MCP server at rout.be/api/mcp through which AI agents can read public profiles or prepare a workspace that a human must claim.",
    facts: [
      "No SDK is required: any standard OpenID Connect library works.",
      "Discovery lives at rout.be/.well-known/openid-configuration; ROUT documents ES256 signatures and the S256 challenge method.",
      "Identify a user by issuer and subject, never by email address.",
      "Webhooks carry an X-Rout-Signature header: HMAC-SHA256 over the timestamp and the raw body.",
      "The MCP server is at rout.be/api/mcp; reading a public profile needs no sign-in.",
      "Publishing a profile and verifying identity are always human steps.",
    ],
    sections: [
      {
        id: "sign-in-integration",
        title: "Integrating Sign in with ROUT",
        paragraphs: [
          "You register your app in the ROUT Console with a recognisable name and exact callback addresses. ROUT is the issuer and your app is the relying party. A client id is an identifier, not a secret; a client secret belongs only on a trusted server, and browser or mobile apps rely on PKCE.",
        ],
        steps: [
          ["Discover the issuer", "Read /.well-known/openid-configuration of the actual issuer."],
          [
            "Start the request",
            "Generate a state, a nonce and a PKCE verifier per request, with the S256 challenge.",
          ],
          [
            "Handle the callback",
            "Check the state and exchange the one-time code with the original verifier.",
          ],
          [
            "Validate the token",
            "Check issuer, audience, nonce, signature and validity, then create your own session.",
          ],
        ],
      },
      {
        id: "scopes",
        title: "Scopes and claims",
        paragraphs: [
          "ROUT advises requesting only the data an app really needs, and using separate client registrations for test and production.",
        ],
        table: {
          cols: ["Scope", "Meaning", "Integration rule"],
          rows: [
            [
              "openid",
              "The OpenID Connect identity",
              "Required; use issuer plus subject as the external key",
            ],
            [
              "profile",
              "Permitted profile information",
              "Treat name and avatar as changeable display values",
            ],
            [
              "email",
              "The shared address and its verification status",
              "It can be an alias or relay; do not assume a primary address",
            ],
          ],
        },
      },
      {
        id: "webhooks",
        title: "Signed webhooks",
        paragraphs: [
          "When a member chooses a new email address, ROUT can notify the apps the member explicitly selects. The message carries the member's app-specific subject, so you match on that and never on email. The X-Rout-Signature header holds a timestamp and an HMAC-SHA256 signature computed with your webhook secret over the timestamp, a dot and the raw body; verify it against the raw body before parsing.",
          "A webhook address must use https on port 443, without credentials in the address, and may not point to localhost, internal names or private IP addresses. ROUT does not follow redirects.",
        ],
      },
      {
        id: "mcp-and-agents",
        title: "The MCP server and AI agents",
        paragraphs: [
          "ROUT runs a Model Context Protocol server at rout.be/api/mcp. Agents act only for a consenting human: a member grants scopes at rout.be/connect, and an access token carrying agent scopes is valid for at most one hour. ROUT's ground rule for agents is never to ask a user for a password or email on ROUT's behalf.",
          "An agent can also prepare a complete workspace without an account, in a sandbox: it solves a proof-of-work challenge, designs a profile draft and prepares up to three login apps. Nothing is public until a human claims the workspace with a claim link, QR code or claim code.",
        ],
        table: {
          cols: ["MCP tool", "What it does", "Needs"],
          rows: [
            ["rout_read_profile", "Returns public JSON-LD for a profile", "No sign-in"],
            [
              "rout_generate_qr",
              "Creates a tracked QR code or short link within plan limits",
              "Scope assets:write",
            ],
            ["rout_create_draft", "Prepares an unpublished Studio draft", "Scope profile:draft"],
            [
              "rout_provision_workspace",
              "Creates an unowned staging workspace with a single-use claim address",
              "Scope assets:write",
            ],
          ],
        },
      },
      {
        id: "machine-readable",
        title: "Machine-readable by design",
        paragraphs: [
          "ROUT publishes several documents for tools and assistants, and any public profile address requested with the header Accept: application/json returns schema.org JSON-LD instead of HTML. Dashboards, the Studio editor and internal interfaces are excluded in robots.txt; privacy aliases are not listed in the sitemap.",
        ],
        bullets: [
          "Guide for assistants: rout.be/llms.txt and rout.be/llms-full.txt",
          "OpenID configuration: rout.be/.well-known/openid-configuration",
          "OpenAPI description: rout.be/.well-known/openapi.json",
          "Agent instructions: rout.be/.well-known/rout-agent.json",
        ],
      },
    ],
    limits: [
      "ROUT's OpenID Connect page describes a phase-1 implementation and states that a protocol description is not an availability guarantee; it asks developers to test with a real account before going live.",
      "The email webhook dispatcher is best-effort, with a five-second timeout and no proven durable retry queue; a sent message does not prove receipt.",
      "The label ai_ready on documentation is metadata, not authorisation: it grants no access to private data.",
      "There is no authorised endpoint yet for issuing credentials from an app.",
      "An unclaimed agent workspace is deleted automatically: ROUT's agent guide says after 24 hours, its page on AI agents says 48 hours.",
      "ROUT says it is not an unchecked drop-in equivalent for Auth0.",
    ],
    faq: [
      {
        q: "Do I need a ROUT SDK?",
        a: "No. Any standard OpenID Connect library works. ROUT advises using a maintained library instead of writing your own token validation.",
      },
      {
        q: "Do I get users' real email addresses?",
        a: "Only if the user chooses so. Otherwise you receive a private forwarding address, so never use email as the key for an account.",
      },
      {
        q: "Can an AI agent create a ROUT account?",
        a: "An agent can prepare a workspace in a sandbox, including a profile design and up to three login apps. A human then claims it with a code and becomes the owner. Publishing and identity verification stay human steps.",
      },
      {
        q: "How do I verify a ROUT webhook?",
        a: "Compute HMAC-SHA256 with your webhook secret over the timestamp, a dot and the raw request body, compare it in constant time with the v1 value in X-Rout-Signature and reject old timestamps.",
      },
      {
        q: "Where is the ROUT MCP server?",
        a: "At rout.be/api/mcp. Reading public profiles needs no sign-in; write actions need a token with the right scope, granted by a human.",
      },
    ],
  },

  privacy: {
    metaTitle: "ROUT privacy and security: what is stored and encrypted",
    metaDescription:
      "What ROUT says about privacy and security: no ad trackers, data in the EEA, encrypted bookings, the suppliers it names and the limits it states about its own claims.",
    eyebrow: "Trust and safety",
    title: "Privacy and security",
    lead: "ROUT publishes a privacy policy, a trust centre and a set of safety articles. This page brings together what they say is stored, what is encrypted, where data lives and what remains unproven.",
    answer:
      "ROUT states that it uses no advertising trackers and does not sell personal data. Static QR codes are made entirely in the browser, account data is kept on managed PostgreSQL inside the European Economic Area, and specific data such as booking guest details is encrypted before it reaches the server. ROUT is equally clear that it is not blind infrastructure and that none of this is an external audit.",
    facts: [
      "Data controller: an individual creator established in Brussels, Belgium; privacy contact contact@rout.be.",
      "Supervisory authority: the Belgian Data Protection Authority (GBA/APD) in Brussels.",
      "ROUT's privacy policy places primary databases, automated backups and routing proxies inside the EEA.",
      "Keys of connected third-party services are stored encrypted with AES-256-GCM.",
      "From connected calendars only anonymous free/busy blocks are kept, never titles, attendees or locations.",
      "Data subject requests are answered within one calendar month.",
    ],
    sections: [
      {
        id: "what-is-stored",
        title: "What ROUT stores and what it does not",
        paragraphs: [
          "ROUT's trust centre lists per area what is stored and what is not. Third-party images on public pages go through ROUT's own proxy, so a visitor's IP address does not reach those services.",
        ],
        table: {
          cols: ["Area", "Stored", "Not stored"],
          rows: [
            [
              "Calendar",
              "Start and end of busy blocks, a hashed event id",
              "Titles, descriptions, attendees, locations and meeting links",
            ],
            [
              "Sign-in",
              "Your account and the scopes you approved, encrypted connection keys",
              "Advertising or tracking profiles, data outside approved scopes",
            ],
            [
              "Donations",
              "Nothing of the money itself",
              "Copies of donated money; payments go by EPC QR straight to the creator's bank",
            ],
            [
              "Teams",
              "Your role per workspace, files labelled with their own scope",
              "Shared caches between personal and workspace scope",
            ],
          ],
        },
      },
      {
        id: "encryption",
        title: "What is encrypted, and how",
        paragraphs: [
          "Guest details for bookings are encrypted in the guest's browser for the host's booking key with ML-KEM-1024 together with X25519; the server stores only encrypted text and refuses unencrypted guest details.",
          "The optional encrypted ledger uses keys generated in the browser: RSA-OAEP with 3072-bit keys protects the envelope and AES-256-GCM protects the content. The server stores public keys and encrypted data, never an unencrypted private key. Losing a ledger key must not lock the account, though older ledger content may then stay unreadable.",
        ],
      },
      {
        id: "where-data-lives",
        title: "Where data lives and which suppliers ROUT names",
        paragraphs: [
          "The privacy policy commits to keeping primary databases, backups and routing proxies inside the European Economic Area, and encrypted booking requests are stored in Scaleway's storage in Paris. ROUT also publishes the infrastructure it pays for and calls these paid suppliers, not partnerships.",
        ],
        table: {
          cols: ["Supplier", "Role", "Company seat, as listed by ROUT"],
          rows: [
            ["Infomaniak", "Email", "Switzerland"],
            ["Scaleway", "File storage", "France"],
            ["Brevo", "Email", "France"],
            ["bunq", "Bank account", "Netherlands"],
            ["Didit", "Identity checks", "Spain"],
            ["Neon", "Database", "United States"],
          ],
        },
      },
      {
        id: "evidence",
        title: "The evidence ROUT publishes",
        paragraphs: [
          "Rather than a certificate, ROUT publishes the state of its own checks, with what is still open next to each.",
        ],
        bullets: [
          "Database rules: 1,170 of 1,210 proof obligations proven with the Z3 solver; 10 intentionally declassified, 30 at the server boundary and 0 unproven.",
          "Timing measurements: 1,000,000 measurements per operation for X25519, ML-KEM-1024, constant-time comparison and AES-256-GCM, all below the threshold, with 4.08 as the highest value.",
          "Server functions: an automated test fails for every new function that does not check who is asking.",
        ],
      },
      {
        id: "your-rights",
        title: "Your rights and deleting data",
        paragraphs: [
          "The privacy policy describes export of a machine-readable copy of your data, self-service deletion of accounts and links, the right to restrict or object, and the right to complain to the Belgian authority. You can disconnect any linked service in the Studio, after which its tokens are deleted.",
        ],
      },
    ],
    limits: [
      "In ROUT's own words: a passing test is not a guarantee, and none of this is an external audit.",
      "A standard sign-in is visible to ROUT. Encrypting stored content does not make the infrastructure blind to the traffic it processes.",
      "RSA-OAEP and ES256 are not post-quantum algorithms; only the encryption of booking guest details is hybrid.",
      "ROUT's compliance page says it is an assessment framework, not a certificate or a general statement of full compliance.",
      "ROUT notes that a European region alone does not prove compliance or complete independence, and its supplier list gives the United States as the seat of its database supplier.",
      "Deleting an account is more than deleting one database row: files, external services and backups follow their own process, which ROUT says still needs independent confirmation.",
    ],
    faq: [
      {
        q: "Does ROUT sell my data or use trackers?",
        a: "ROUT states there are no advertising trackers, no advertising profiling and no sale of personal data. Functional session cookies are still needed for sign-in.",
      },
      {
        q: "Where does ROUT store data?",
        a: "According to its privacy policy, on managed PostgreSQL inside the European Economic Area, with backups and routing proxies in the EEA as well. Files are stored with Scaleway in France.",
      },
      {
        q: "Is ROUT GDPR compliant?",
        a: "ROUT's privacy policy is written around the GDPR: it names the controller, the legal bases and the Belgian supervisory authority. Its compliance page adds that it offers no certificate or general statement of full compliance.",
      },
      {
        q: "Is ROUT post-quantum secure?",
        a: "Not as a whole. ROUT says the encryption of booking guest details combines ML-KEM-1024 with X25519, while sign-in tokens use ES256, which is not post-quantum secure.",
      },
      {
        q: "Has ROUT been audited externally?",
        a: "ROUT says no: it publishes its own tests and formal proofs and states that none of this is an external audit.",
      },
    ],
  },

  "open-source": {
    metaTitle: "ROUT is open source: AGPL-3.0 and self-hosting explained",
    metaDescription:
      "ROUT is open source under AGPL-3.0-or-later. What network copyleft means, what is in the public repository and what it takes to run your own instance.",
    eyebrow: "Open source",
    title: "Open source and self-hosting",
    lead: "ROUT publishes its code and documents how to run it yourself. This page explains the licence, the self-hosting steps and what ROUT means by sovereignty.",
    answer:
      "ROUT is open source under the GNU Affero General Public License, version 3 or later (AGPL-3.0-or-later). Anyone can read the code in its public repository, and whoever runs a modified version as a network service must publish those modifications. ROUT also documents how to run your own instance on your own domain and database.",
    facts: [
      "Licence: AGPL-3.0-or-later, a network copyleft licence.",
      "Source code: github.com/Routbe/routbe-main-website.",
      "Self-hosting needs Node.js 18 or newer or Bun 1.0 or newer, a Postgres database and a domain with DNS access.",
      "A static QR code keeps working even if the service disappears.",
      "You can bring your own identity provider, such as Keycloak, Authentik or Authelia.",
      "ROUT was founded by Jona Zeno Delplanche and is operated from Brussels, Belgium.",
    ],
    sections: [
      {
        id: "the-licence",
        title: "What AGPL-3.0-or-later means",
        paragraphs: [
          "The AGPL is a copyleft licence with a network clause. You may read, use and modify the code, and if you make a modified version available to others over a network, you must offer them the corresponding source. ROUT puts it this way: any hosted fork must publish its modifications, so the guarantees travel with the code.",
          "ROUT adds two reminders: the actual licence text takes precedence over any summary, and its page is not legal advice.",
        ],
      },
      {
        id: "self-hosting",
        title: "Running your own instance",
        paragraphs: [
          "ROUT calls self-hosting a first-class path, not an afterthought: your domain, your database, your data. Its guide lists seven steps.",
        ],
        steps: [
          ["Clone the repository", "Get the source and install dependencies with Bun or npm."],
          ["Create a database", "A Postgres-compatible project and its connection string."],
          [
            "Configure the environment",
            "Server-side secrets go in your host, never in the repository.",
          ],
          [
            "Run the migrations",
            "Apply the SQL files in the db folder to create tables, row-level security and grants.",
          ],
          ["Start the development server", "The app runs locally with hot reload."],
          ["Deploy", "Build the production bundle and point your own domain at it."],
          [
            "Keep your fork compliant",
            "Publish the source of your modified version and keep the attribution and licence notice.",
          ],
        ],
      },
      {
        id: "sovereignty",
        title: "What ROUT means by sovereignty",
        paragraphs: [
          "For ROUT, control includes the ability to change providers. Open protocols make app requests and shared data explicit; source access supports inspection and migration; and separate responsibilities for database, storage and hosting reduce lock-in.",
          "Its sovereignty paper lists four pillars: local execution of the QR generator in the browser, infrastructure inside the European Economic Area, sign-in with passkeys and optionally your own identity provider, and the AGPL licence.",
        ],
      },
      {
        id: "ecosystem",
        title: "ROUT and delplanche.cloud",
        paragraphs: [
          "ROUT and delplanche.cloud have the same founder, Jona Zeno Delplanche. ROUT names him as founder in its own structured data and points to delplanche.cloud as his website, and its ecosystem page names delplanche.cloud directly: the shared vision favours open protocols and independent hosting.",
          "ROUT's terms describe it as an independent developer infrastructure project operated by a natural person established in Brussels, Belgium. The two projects have different jobs: delplanche.cloud is an infrastructure desk for Swiss hosting, and ROUT is the identity layer.",
        ],
      },
    ],
    limits: [
      "The licence text takes precedence; ROUT's summary, and this page, are not legal advice.",
      "Public source is not proof of an audit or a security certification.",
      "Self-hosting means doing the operations yourself: updates, secrets, database permissions, storage, mail, backups and incident handling.",
      "No independence is absolute: domain registrars, hosting and optional login providers remain dependencies.",
      "ROUT notes that its relationship with delplanche.cloud does not prove that every underlying supplier has identical legal or technical properties.",
    ],
    faq: [
      {
        q: "Is ROUT open source?",
        a: "Yes. ROUT is licensed under AGPL-3.0-or-later and its source code is public on GitHub.",
      },
      {
        q: "Can I host ROUT myself?",
        a: "Yes. ROUT publishes a self-hosting guide. You need Node.js 18 or newer or Bun 1.0 or newer, a Postgres database and a domain with DNS access, and you take on the operations yourself.",
      },
      {
        q: "What must I do if I modify ROUT and run it for others?",
        a: "Under the AGPL you must publish the source of the modified version you make available over a network, and keep the ROUT attribution and licence notice intact. The licence text itself is the reference.",
      },
      {
        q: "Does open source mean ROUT has been audited?",
        a: "No. ROUT states that public source is not proof of an audit or a security certification.",
      },
      {
        q: "Who is behind ROUT?",
        a: "ROUT was founded by Jona Zeno Delplanche and is operated from Brussels, Belgium, as an independent project run by a natural person. He also publishes delplanche.cloud.",
      },
    ],
  },
};
