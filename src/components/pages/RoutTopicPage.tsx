import { Link } from "@tanstack/react-router";
import { Arrow, Container, PageIntro, SectionTitle, actionClass } from "@/components/site/Layout";
import { slugs, type Locale } from "@/i18n/config";
import { ROUT_FOUNDER_NAME, ROUT_URL, ROUT_VERIFIED_ISO } from "@/i18n/rout-meta";
import {
  ROUT_TOPIC_KEYS,
  ROUT_TOPIC_SOURCES,
  routCheckedDate,
  routTopicIndex,
  routTopicSlugs,
  routTopicUi,
  sourceLabel,
  type RoutTopic,
  type RoutTopicKey,
  type RoutTopicSection,
} from "@/i18n/rout-topics";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const monoLabel = "font-mono text-[10px] tracking-[0.18em] text-muted-ink uppercase";
const linkClass =
  "underline decoration-gridline-strong underline-offset-4 transition-colors hover:text-moss focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-moss";

/** A table with any number of columns: a real table on wide screens, labelled rows on phones. */
function TopicTable({ table }: { table: NonNullable<RoutTopicSection["table"]> }) {
  const { cols, rows } = table;
  return (
    <div className="mt-8">
      <div className="hidden md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-gridline-strong">
              {cols.map((c, i) => (
                <th
                  key={`${i}-${c}`}
                  scope="col"
                  className="py-4 pr-6 align-bottom font-mono text-[9px] tracking-[0.2em] text-muted-ink uppercase last:pr-0"
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.join("|")} className="border-b border-gridline last:border-0">
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th
                      key={i}
                      scope="row"
                      className="py-4 pr-6 align-top text-sm leading-relaxed font-normal text-ebony"
                    >
                      {cell}
                    </th>
                  ) : (
                    <td
                      key={i}
                      className="py-4 pr-6 align-top text-sm leading-relaxed text-muted-ink last:pr-0"
                    >
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="divide-y divide-gridline border-y border-gridline md:hidden">
        {rows.map((row) => (
          <dl key={row.join("|")} className="space-y-3 py-5">
            {row.map((cell, i) => (
              <div key={i}>
                {cols[i] ? (
                  <dt className="font-mono text-[9px] leading-snug tracking-[0.18em] text-muted-ink uppercase">
                    {cols[i]}
                  </dt>
                ) : null}
                <dd
                  className={`text-[13px] leading-relaxed ${cols[i] ? "mt-1.5" : ""} ${i === 0 ? "text-ebony" : "text-muted-ink"}`}
                >
                  {cell}
                </dd>
              </div>
            ))}
          </dl>
        ))}
      </div>
    </div>
  );
}

function TopicSection({ index, section }: { index: string; section: RoutTopicSection }) {
  return (
    <section id={section.id} className="scroll-mt-28">
      <SectionTitle index={index} title={section.title} />
      <div className="mt-8 max-w-3xl space-y-5">
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-sm leading-relaxed text-ebony md:text-base">
            {paragraph}
          </p>
        ))}
      </div>
      {section.steps && (
        <ol className="mt-8 max-w-3xl divide-y divide-gridline border-y border-gridline">
          {section.steps.map(([title, text], i) => (
            <li key={title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 py-5">
              <span className="pt-1 font-mono text-[10px] tracking-[0.22em] text-muted-ink">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h3 className="text-lg leading-snug text-ebony">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-ink">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
      {section.table && <TopicTable table={section.table} />}
      {section.bullets && (
        <ul className="mt-8 max-w-3xl divide-y divide-gridline border-y border-gridline">
          {section.bullets.map((bullet) => (
            <li key={bullet} className="py-3.5 text-sm leading-relaxed break-words text-muted-ink">
              {bullet}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function RoutTopicPage({
  locale,
  topicKey,
  topic,
}: {
  locale: Locale;
  topicKey: RoutTopicKey;
  topic: RoutTopic;
}) {
  const ui = routTopicUi[locale];
  const index = routTopicIndex[locale];
  const sources = ROUT_TOPIC_SOURCES[topicKey];
  const related = ROUT_TOPIC_KEYS.filter((key) => key !== topicKey);
  let n = 0;
  const idx = (label: string) => `${LETTERS[n++] ?? ""} / ${label}`;

  return (
    <Container className="pt-32 pb-28 md:pt-48 md:pb-40">
      <nav aria-label={ui.breadcrumb} className="mb-10">
        <ol className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 ${monoLabel}`}>
          <li>
            <Link to="/$lang" params={{ lang: locale }} className="hover:text-ebony">
              {ui.home}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              to="/$lang/$slug"
              params={{ lang: locale, slug: slugs.rout[locale] }}
              className="hover:text-ebony"
            >
              {ui.hub}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ebony">
            {index[topicKey].title}
          </li>
        </ol>
      </nav>

      <article>
        <PageIntro index={topic.eyebrow} title={topic.title} lead={topic.lead} />

        <p className={`mt-8 max-w-3xl leading-relaxed ${monoLabel}`}>
          {ui.writtenBy} <span className="text-ebony">{ROUT_FOUNDER_NAME}</span>
          <span aria-hidden="true"> · </span>
          {ui.publishedBy}
          <span aria-hidden="true"> · </span>
          {ui.checked} <time dateTime={ROUT_VERIFIED_ISO}>{routCheckedDate(locale)}</time>
        </p>

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-32">
          <section aria-labelledby="short-answer">
            <h2 id="short-answer" className={monoLabel}>
              {ui.answerLabel}
            </h2>
            <p className="mt-5 max-w-3xl border-l-2 border-moss py-1 pl-5 text-lg leading-relaxed text-ebony md:text-xl">
              {topic.answer}
            </p>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-ink">{ui.disclosure}</p>
          </section>

          <section>
            <SectionTitle index={idx(ui.factsLabel)} title={ui.factsTitle} />
            <ul className="mt-8 grid gap-x-10 border-t border-gridline md:grid-cols-2">
              {topic.facts.map((fact, i) => (
                <li
                  key={fact}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 border-b border-gridline py-4"
                >
                  <span className="pt-0.5 font-mono text-[10px] tracking-[0.22em] text-muted-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 text-sm leading-relaxed break-words text-ebony">
                    {fact}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <nav aria-label={ui.tocLabel}>
            <h2 className={monoLabel}>{ui.tocLabel}</h2>
            <ol className="mt-5 max-w-3xl divide-y divide-gridline border-y border-gridline">
              {[
                ...topic.sections.map((s) => ({ id: s.id, title: s.title })),
                { id: "limits", title: ui.limitsTitle },
                { id: "faq", title: ui.faqTitle },
                { id: "sources", title: ui.sourcesTitle },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="flex min-h-11 items-center justify-between gap-4 py-2 text-sm text-ebony transition-colors hover:text-moss"
                  >
                    <span className="min-w-0">{item.title}</span>
                    <Arrow />
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {topic.sections.map((section) => (
            <TopicSection key={section.id} index={idx(topic.eyebrow)} section={section} />
          ))}

          <section id="limits" className="scroll-mt-28">
            <SectionTitle index={idx(ui.limitsLabel)} title={ui.limitsTitle} lead={ui.limitsLead} />
            <ul className="mt-8 max-w-3xl divide-y divide-gridline border-y border-gridline">
              {topic.limits.map((limit) => (
                <li key={limit} className="py-4 text-sm leading-relaxed text-ebony">
                  {limit}
                </li>
              ))}
            </ul>
          </section>

          <section id="faq" className="scroll-mt-28">
            <SectionTitle index={idx(ui.faqLabel)} title={ui.faqTitle} />
            <div className="mt-8 divide-y divide-gridline border-y border-gridline">
              {topic.faq.map((item) => (
                <div key={item.q} className="py-6">
                  <h3 className="text-lg leading-snug text-ebony">{item.q}</h3>
                  <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted-ink">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="sources" className="scroll-mt-28">
            <SectionTitle
              index={idx(ui.sourcesLabel)}
              title={ui.sourcesTitle}
              lead={ui.sourcesLead}
            />
            <ol className="mt-8 grid gap-x-10 border-t border-gridline md:grid-cols-2">
              {sources.map((href) => (
                <li key={href} className="min-w-0 border-b border-gridline py-3.5 text-sm">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener"
                    className={`${linkClass} break-all text-ebony`}
                  >
                    {sourceLabel(href)}
                  </a>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <SectionTitle index={idx(ui.relatedLabel)} title={ui.relatedTitle} />
            <ul className="mt-8 grid gap-x-10 border-t border-gridline md:grid-cols-2">
              {related.map((key) => (
                <li key={key} className="border-b border-gridline">
                  <Link
                    to="/$lang/rout/$topic"
                    params={{ lang: locale, topic: routTopicSlugs[key][locale] }}
                    className="group block py-5"
                  >
                    <span className="flex items-center justify-between gap-4 text-lg leading-snug text-ebony transition-colors group-hover:text-moss">
                      <span className="min-w-0">{index[key].title}</span>
                      <Arrow />
                    </span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-muted-ink">
                      {index[key].summary}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to="/$lang/$slug"
                params={{ lang: locale, slug: slugs.rout[locale] }}
                className={actionClass}
              >
                {ui.backToHub} <Arrow />
              </Link>
              <a href={ROUT_URL} target="_blank" rel="noopener" className={actionClass}>
                {ui.visit} <Arrow />
              </a>
            </div>
          </section>
        </div>
      </article>
    </Container>
  );
}
