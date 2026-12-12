import { createFileRoute, notFound } from "@tanstack/react-router";
import {
  SITE_URL,
  alternateLinks,
  localePath,
  ogImageMeta,
  pageFromSlug,
  toLocale,
  type Locale,
  type PageKey,
} from "@/i18n/config";
import { getDict } from "@/i18n";
import { getExtraDict } from "@/i18n/extra";
import { StackPage } from "@/components/pages/StackPage";
import { SecurityPage } from "@/components/pages/SecurityPage";
import { OnboardingPage } from "@/components/pages/OnboardingPage";
import { ContactPage } from "@/components/pages/ContactPage";
import { LegalPage } from "@/components/pages/LegalPage";
import { PrivacyPage } from "@/components/pages/PrivacyPage";
import { FaqPage } from "@/components/pages/FaqPage";
import { GatewayPage } from "@/components/pages/GatewayPage";
import { RoutPage } from "@/components/pages/RoutPage";
import { PressPage } from "@/components/pages/PressPage";
import { PRESS_ASSETS, getPressDict } from "@/i18n/press";
import {
  ROUT_APP_ID,
  ROUT_FOUNDER_ID,
  ROUT_FOUNDER_NAME,
  ROUT_ORG_ID,
  ROUT_PROFILES,
  ROUT_REPO_URL,
  ROUT_URL,
  ROUT_VERIFIED_ISO,
  getRoutDict,
} from "@/i18n/rout";
import { ROUT_TOPIC_KEYS, routTopicIndex, routTopicPath, routTopicUi } from "@/i18n/rout-topics";

export const Route = createFileRoute("/$lang/$slug")({
  beforeLoad: ({ params }) => {
    const locale = toLocale(params.lang);
    if (!pageFromSlug(locale, params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const locale = toLocale(params.lang);
    const page = pageFromSlug(locale, params.slug);
    if (!page || page === "home") {
      return { meta: [{ title: "Not found" }, { name: "robots", content: "noindex" }] };
    }

    const extra = getExtraDict(locale);
    const meta =
      page === "faq"
        ? { title: extra.faq.metaTitle, description: extra.faq.metaDescription }
        : page === "gateway"
          ? { title: extra.gateway.metaTitle, description: extra.gateway.metaDescription }
          : page === "rout"
            ? {
                title: getRoutDict(locale).metaTitle,
                description: getRoutDict(locale).metaDescription,
              }
            : page === "press"
              ? {
                  title: getPressDict(locale).metaTitle,
                  description: getPressDict(locale).metaDescription,
                }
              : getDict(locale).meta[
                  page as Exclude<PageKey, "home" | "faq" | "gateway" | "rout" | "press">
                ];

    return {
      meta: [
        { title: meta.title },
        { name: "description", content: meta.description },
        { property: "og:title", content: meta.title },
        { property: "og:description", content: meta.description },
        { property: "og:url", content: `${SITE_URL}${localePath(locale, page)}` },
        { name: "twitter:title", content: meta.title },
        { name: "twitter:description", content: meta.description },
        ...ogImageMeta(page, locale, meta.title),
      ],
      links: alternateLinks(locale, page),
      ...(page === "rout" ? { scripts: routStructuredData(locale) } : {}),
      ...(page === "press" ? { scripts: pressStructuredData(locale) } : {}),
    };
  },
  component: SlugRoute,
});

/** Structured data for the ROUT page: what the page is about, in a form search engines and AI assistants can read. */
function routStructuredData(locale: Locale) {
  const r = getRoutDict(locale);
  const url = `${SITE_URL}${localePath(locale, "rout")}`;
  return [
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "AboutPage",
            "@id": `${url}#page`,
            url,
            name: r.metaTitle,
            description: r.metaDescription,
            inLanguage: locale,
            dateModified: ROUT_VERIFIED_ISO,
            hasPart: { "@id": `${url}#topics` },
            publisher: { "@id": `${SITE_URL}/#organization` },
            author: { "@id": ROUT_FOUNDER_ID },
            about: [{ "@id": ROUT_ORG_ID }, { "@id": ROUT_APP_ID }],
            mainEntity: { "@id": ROUT_ORG_ID },
          },
          {
            "@type": "Organization",
            "@id": ROUT_ORG_ID,
            name: "ROUT",
            url: ROUT_URL,
            logo: `${ROUT_URL}/icon-512.png`,
            description: r.metaDescription,
            founder: { "@id": ROUT_FOUNDER_ID },
            foundingLocation: { "@type": "Place", name: "Brussels, Belgium" },
            sameAs: [...ROUT_PROFILES],
          },
          {
            "@type": "Person",
            "@id": ROUT_FOUNDER_ID,
            name: ROUT_FOUNDER_NAME,
            url: SITE_URL,
            jobTitle: "Founder",
            worksFor: [{ "@id": ROUT_ORG_ID }, { "@id": `${SITE_URL}/#organization` }],
          },
          {
            "@type": "SoftwareApplication",
            "@id": ROUT_APP_ID,
            name: "ROUT",
            url: ROUT_URL,
            description: r.lead,
            applicationCategory: "SecurityApplication",
            operatingSystem: "Web",
            license: "https://www.gnu.org/licenses/agpl-3.0.html",
            codeRepository: ROUT_REPO_URL,
            sameAs: [ROUT_REPO_URL],
            publisher: { "@id": ROUT_ORG_ID },
            author: { "@id": ROUT_FOUNDER_ID },
            offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
          },
          {
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            isPartOf: { "@id": `${url}#page` },
            inLanguage: locale,
            mainEntity: r.faq.items.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          },
          {
            "@type": "ItemList",
            "@id": `${url}#topics`,
            name: routTopicUi[locale].hubTitle,
            itemListElement: ROUT_TOPIC_KEYS.map((key, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: routTopicIndex[locale][key].title,
              url: `${SITE_URL}${routTopicPath(locale, key)}`,
            })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "delplanche.cloud",
                item: `${SITE_URL}${localePath(locale, "home")}`,
              },
              { "@type": "ListItem", position: 2, name: "ROUT", item: url },
            ],
          },
        ],
      }),
    },
  ];
}

/** Structured data for the press page: the official logo files, tied to the organisation. */
function pressStructuredData(locale: Locale) {
  const p = getPressDict(locale);
  const url = `${SITE_URL}${localePath(locale, "press")}`;
  return [
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": `${url}#page`,
            url,
            name: p.metaTitle,
            description: p.metaDescription,
            inLanguage: locale,
            about: { "@id": `${SITE_URL}/#organization` },
            publisher: { "@id": `${SITE_URL}/#organization` },
            hasPart: PRESS_ASSETS.map((asset) => ({
              "@type": "ImageObject",
              name: p.downloads.assets[asset.key].name,
              description: p.downloads.assets[asset.key].note,
              contentUrl: `${SITE_URL}/brand/${asset.file}.svg`,
              encodingFormat: "image/svg+xml",
              representativeOfPage: asset.key === "logoDark",
              creator: { "@id": `${SITE_URL}/#organization` },
              copyrightHolder: { "@id": `${SITE_URL}/#organization` },
            })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "delplanche.cloud",
                item: `${SITE_URL}${localePath(locale, "home")}`,
              },
              { "@type": "ListItem", position: 2, name: p.title, item: url },
            ],
          },
        ],
      }),
    },
  ];
}

function SlugRoute() {
  const { lang, slug } = Route.useParams();
  const locale = toLocale(lang);
  const t = getDict(locale);
  const page = pageFromSlug(locale, slug);

  switch (page) {
    case "stack":
      return <StackPage t={t} />;
    case "security":
      return <SecurityPage t={t} locale={locale} />;
    case "onboarding":
      return <OnboardingPage t={t} />;
    case "faq":
      return <FaqPage locale={locale} />;
    case "gateway":
      return <GatewayPage locale={locale} />;
    case "rout":
      return <RoutPage locale={locale} />;
    case "press":
      return <PressPage locale={locale} />;
    case "contact":
      return <ContactPage t={t} />;
    case "legal":
      return <LegalPage t={t} />;
    case "privacy":
      return <PrivacyPage t={t} />;
    default:
      return null;
  }
}
