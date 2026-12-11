import {
  Link,
  createFileRoute,
  notFound,
  redirect,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { SITE_URL, htmlLang, localePath, slugs, toLocale, type Locale } from "@/i18n/config";
import {
  ROUT_APP_ID,
  ROUT_FOUNDER_ID,
  ROUT_FOUNDER_NAME,
  ROUT_ORG_ID,
  ROUT_PUBLISHED_ISO,
  ROUT_URL,
  ROUT_VERIFIED_ISO,
} from "@/i18n/rout-meta";
import {
  ROUT_TOPIC_SOURCES,
  loadRoutTopics,
  routTopicAlternateLinks,
  routTopicFromAnySlug,
  routTopicFromSlug,
  routTopicIndex,
  routTopicOgImage,
  routTopicPath,
  routTopicSlugs,
  routTopicUi,
  type RoutTopic,
  type RoutTopicKey,
} from "@/i18n/rout-topics";
import { Arrow, Container, PageIntro, actionClass } from "@/components/site/Layout";
import { RoutTopicPage } from "@/components/pages/RoutTopicPage";

export const Route = createFileRoute("/$lang/rout/$topic")({
  beforeLoad: ({ params }) => {
    const locale = toLocale(params.lang);
    if (routTopicFromSlug(locale, params.topic)) return;
    // A slug written in another language still lands on the right page.
    const other = routTopicFromAnySlug(params.topic);
    if (other) {
      throw redirect({
        to: "/$lang/rout/$topic",
        params: { lang: locale, topic: routTopicSlugs[other][locale] },
        statusCode: 301,
      });
    }
    throw notFound();
  },
  loader: async ({ params }) => {
    const locale = toLocale(params.lang);
    const key = routTopicFromSlug(locale, params.topic);
    if (!key) throw notFound();
    const topics = await loadRoutTopics(locale);
    return { key, topic: topics[key] };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "ROUT" }, { name: "robots", content: "noindex" }] };
    }
    const locale = toLocale(params.lang);
    const { key, topic } = loaderData;
    const url = `${SITE_URL}${routTopicPath(locale, key)}`;
    const image = routTopicOgImage(locale, key);
    return {
      meta: [
        { title: topic.metaTitle },
        { name: "description", content: topic.metaDescription },
        { name: "author", content: ROUT_FOUNDER_NAME },
        { property: "og:type", content: "article" },
        { property: "og:title", content: topic.metaTitle },
        { property: "og:description", content: topic.metaDescription },
        { property: "og:url", content: url },
        { property: "og:image", content: image },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: topic.metaTitle },
        { property: "article:published_time", content: ROUT_PUBLISHED_ISO },
        { property: "article:modified_time", content: ROUT_VERIFIED_ISO },
        { property: "article:author", content: ROUT_FOUNDER_NAME },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: topic.metaTitle },
        { name: "twitter:description", content: topic.metaDescription },
        { name: "twitter:image", content: image },
        { name: "twitter:image:alt", content: topic.metaTitle },
      ],
      links: routTopicAlternateLinks(locale, key),
      scripts: topicStructuredData(locale, key, topic),
    };
  },
  component: TopicRoute,
  notFoundComponent: TopicNotFound,
  errorComponent: TopicError,
});

/** Structured data: the article, its author, its questions and its sources, in a form search engines and AI assistants can read. */
function topicStructuredData(locale: Locale, key: RoutTopicKey, topic: RoutTopic) {
  const url = `${SITE_URL}${routTopicPath(locale, key)}`;
  const hubUrl = `${SITE_URL}${localePath(locale, "rout")}`;
  return [
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            "@id": `${url}#article`,
            mainEntityOfPage: { "@id": `${url}#page` },
            headline: topic.title,
            name: topic.metaTitle,
            description: topic.metaDescription,
            abstract: topic.answer,
            inLanguage: htmlLang[locale],
            image: routTopicOgImage(locale, key),
            datePublished: ROUT_PUBLISHED_ISO,
            dateModified: ROUT_VERIFIED_ISO,
            author: { "@id": ROUT_FOUNDER_ID },
            publisher: { "@id": `${SITE_URL}/#organization` },
            about: [{ "@id": ROUT_ORG_ID }, { "@id": ROUT_APP_ID }],
            articleSection: topic.sections.map((s) => s.title),
            citation: ROUT_TOPIC_SOURCES[key].map((href) => ({
              "@type": "WebPage",
              url: href,
            })),
          },
          {
            "@type": "WebPage",
            "@id": `${url}#page`,
            url,
            name: topic.metaTitle,
            description: topic.metaDescription,
            inLanguage: htmlLang[locale],
            isPartOf: { "@id": `${hubUrl}#page` },
            lastReviewed: ROUT_VERIFIED_ISO,
            reviewedBy: { "@id": ROUT_FOUNDER_ID },
            breadcrumb: { "@id": `${url}#breadcrumb` },
          },
          {
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            isPartOf: { "@id": `${url}#page` },
            inLanguage: htmlLang[locale],
            mainEntity: topic.faq.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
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
            "@type": "Organization",
            "@id": ROUT_ORG_ID,
            name: "ROUT",
            url: ROUT_URL,
            founder: { "@id": ROUT_FOUNDER_ID },
          },
          {
            "@type": "BreadcrumbList",
            "@id": `${url}#breadcrumb`,
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "delplanche.cloud",
                item: `${SITE_URL}${localePath(locale, "home")}`,
              },
              { "@type": "ListItem", position: 2, name: "ROUT", item: hubUrl },
              {
                "@type": "ListItem",
                position: 3,
                name: routTopicIndex[locale][key].title,
                item: url,
              },
            ],
          },
        ],
      }),
    },
  ];
}

function TopicRoute() {
  const { lang } = Route.useParams();
  const { key, topic } = Route.useLoaderData();
  return <RoutTopicPage locale={toLocale(lang)} topicKey={key} topic={topic} />;
}

function HubLink({ locale }: { locale: Locale }) {
  return (
    <Link
      to="/$lang/$slug"
      params={{ lang: locale, slug: slugs.rout[locale] }}
      className={actionClass}
    >
      {routTopicUi[locale].backToHub} <Arrow />
    </Link>
  );
}

function TopicNotFound() {
  const { lang } = Route.useParams();
  const locale = toLocale(lang);
  const ui = routTopicUi[locale];
  return (
    <Container className="pt-32 pb-28 md:pt-48 md:pb-40">
      <PageIntro index="ROUT / 404" title={ui.notFoundTitle} lead={ui.notFoundLead} />
      <div className="mt-10">
        <HubLink locale={locale} />
      </div>
    </Container>
  );
}

function TopicError({ error, reset }: ErrorComponentProps) {
  const { lang } = Route.useParams();
  const locale = toLocale(lang);
  const router = useRouter();
  console.error(error);
  return (
    <Container className="pt-32 pb-28 md:pt-48 md:pb-40">
      <PageIntro index="ROUT" title={routTopicUi[locale].hubTitle} />
      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          className={actionClass}
          onClick={() => {
            void router.invalidate();
            reset();
          }}
        >
          ↻
        </button>
        <HubLink locale={locale} />
      </div>
    </Container>
  );
}
