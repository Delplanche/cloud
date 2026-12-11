import { Link } from "@tanstack/react-router";
import {
  Arrow,
  ComparisonTable,
  PageShellLite,
  SectionTitle,
  actionClass,
} from "@/components/site/Layout";
import { slugs, type Locale } from "@/i18n/config";
import {
  ROUT_PRODUCTS,
  ROUT_REPO_URL,
  ROUT_SOURCES,
  ROUT_URL,
  ROUT_VERIFIED_ISO,
  getRoutDict,
  ROUT_FOUNDER_NAME,
  type RoutProse,
} from "@/i18n/rout";
import {
  ROUT_TOPIC_KEYS,
  routCheckedDate,
  routTopicIndex,
  routTopicSlugs,
  routTopicUi,
} from "@/i18n/rout-topics";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const extLinkClass =
  "underline decoration-gridline-strong underline-offset-4 transition-colors hover:text-moss focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-moss";

function Prose({ index, section }: { index: string; section: RoutProse }) {
  return (
    <section>
      <SectionTitle
        index={index}
        title={section.title}
        {...(section.lead ? { lead: section.lead } : {})}
      />
      <div className="mt-8 max-w-3xl space-y-5">
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-sm leading-relaxed text-ebony md:text-base">
            {paragraph}
          </p>
        ))}
      </div>
      {section.bullets && (
        <ul className="mt-8 max-w-3xl divide-y divide-gridline border-y border-gridline">
          {section.bullets.map((bullet) => (
            <li key={bullet} className="py-3.5 text-sm leading-relaxed text-muted-ink">
              {bullet}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function RoutPage({ locale }: { locale: Locale }) {
  const r = getRoutDict(locale);
  const ui = routTopicUi[locale];
  const topicIndex = routTopicIndex[locale];
  let n = 0;
  const idx = (label: string) => `${LETTERS[n++] ?? ""} / ${label}`;

  return (
    <PageShellLite index={r.index} title={r.title} lead={r.lead}>
      <aside className="max-w-3xl border-l-2 border-moss py-1 pl-5 text-sm leading-relaxed text-ebony">
        <p>{r.disclosure}</p>
        <p className="mt-3 font-mono text-[10px] leading-relaxed tracking-[0.16em] text-muted-ink uppercase">
          {ui.writtenBy} <span className="text-ebony">{ROUT_FOUNDER_NAME}</span>
          <span aria-hidden="true"> · </span>
          {ui.publishedBy}
          <span aria-hidden="true"> · </span>
          {ui.checked} <time dateTime={ROUT_VERIFIED_ISO}>{routCheckedDate(locale)}</time>
        </p>
      </aside>

      <section>
        <SectionTitle index={idx(r.glance.label)} title={r.glance.title} />
        <dl className="mt-8 divide-y divide-gridline border-y border-gridline">
          {r.glance.rows.map(([k, v]) => (
            <div
              key={k}
              className="flex flex-col gap-1.5 py-4 md:flex-row md:items-baseline md:gap-10"
            >
              <dt className="w-56 shrink-0 font-mono text-[10px] tracking-[0.16em] text-muted-ink uppercase">
                {k}
              </dt>
              <dd className="min-w-0 text-sm leading-relaxed break-words text-ebony">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 font-mono text-[10px] tracking-[0.16em] text-muted-ink uppercase">
          <time dateTime={ROUT_VERIFIED_ISO}>{r.updated}</time>
        </p>
      </section>

      <Prose index={idx(r.what.label)} section={r.what} />

      <section>
        <SectionTitle
          index={idx(r.products.label)}
          title={r.products.title}
          {...(r.products.lead ? { lead: r.products.lead } : {})}
        />
        <ol className="mt-10 grid gap-x-10 border-t border-gridline md:grid-cols-2">
          {ROUT_PRODUCTS.map((product, i) => (
            <li key={product.name} className="flex flex-col border-b border-gridline py-7">
              <span className="font-mono text-[10px] tracking-[0.22em] text-muted-ink">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-xl leading-tight text-ebony">{product.name}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-ink">{r.products.items[i]}</p>
              <a
                href={product.href}
                target="_blank"
                rel="noopener"
                className="group mt-4 inline-flex min-h-11 items-center gap-2.5 self-start font-mono text-[10px] tracking-[0.18em] text-ebony uppercase transition-colors hover:text-moss"
              >
                {r.products.open}
                <span className="sr-only">: {product.name}</span> <Arrow />
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section id="topics" className="scroll-mt-28">
        <SectionTitle index={idx(ui.hubLabel)} title={ui.hubTitle} lead={ui.hubLead} />
        <ol className="mt-10 grid gap-x-10 border-t border-gridline md:grid-cols-2">
          {ROUT_TOPIC_KEYS.map((key, i) => (
            <li key={key} className="border-b border-gridline">
              <Link
                to="/$lang/rout/$topic"
                params={{ lang: locale, topic: routTopicSlugs[key][locale] }}
                className="group block py-6"
              >
                <span className="font-mono text-[10px] tracking-[0.22em] text-muted-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-3 flex items-center justify-between gap-4 text-xl leading-tight text-ebony transition-colors group-hover:text-moss">
                  <span className="min-w-0">{topicIndex[key].title}</span>
                  <Arrow />
                </span>
                <span className="mt-2.5 block text-sm leading-relaxed text-muted-ink">
                  {topicIndex[key].summary}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <SectionTitle index={idx(r.steps.label)} title={r.steps.title} />
        <ol className="mt-10 divide-y divide-gridline border-t border-gridline md:grid md:grid-cols-3 md:gap-10 md:divide-y-0 md:pt-10">
          {r.steps.items.map(([title, text], i) => (
            <li key={title} className="py-7 md:py-0">
              <span className="font-mono text-[10px] tracking-[0.22em] text-muted-ink">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-xl leading-tight text-ebony">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-ink">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Prose index={idx(r.identity.label)} section={r.identity} />
      <Prose index={idx(r.card.label)} section={r.card} />
      <Prose index={idx(r.privacy.label)} section={r.privacy} />
      <Prose index={idx(r.openSource.label)} section={r.openSource} />
      <Prose index={idx(r.developers.label)} section={r.developers} />

      <section>
        <SectionTitle
          index={idx(r.suppliers.label)}
          title={r.suppliers.title}
          {...(r.suppliers.lead ? { lead: r.suppliers.lead } : {})}
        />
        <ComparisonTable columns={r.suppliers.cols} rows={r.suppliers.rows} />
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted-ink">{r.suppliers.note}</p>
      </section>

      <Prose index={idx(r.relation.label)} section={r.relation} />
      <Prose index={idx(r.compare.label)} section={r.compare} />

      <section>
        <SectionTitle index={idx(r.faq.label)} title={r.faq.title} />
        <div className="mt-8 divide-y divide-gridline border-y border-gridline">
          {r.faq.items.map((item) => (
            <div key={item.q} className="py-6">
              <h3 className="text-lg leading-snug text-ebony">{item.q}</h3>
              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted-ink">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle
          index={idx(r.sources.label)}
          title={r.sources.title}
          {...(r.sources.lead ? { lead: r.sources.lead } : {})}
        />
        <ol className="mt-8 grid gap-x-10 border-t border-gridline md:grid-cols-2">
          {ROUT_SOURCES.map((href, i) => (
            <li
              key={href}
              className="flex min-w-0 flex-col gap-1 border-b border-gridline py-3.5 text-sm"
            >
              <a
                href={href}
                target="_blank"
                rel="noopener"
                className={`${extLinkClass} text-ebony`}
              >
                {r.sources.labels[i] ?? href}
              </a>
              <span className="font-mono text-[10px] break-all text-muted-ink">
                {href.replace(/^https:\/\//, "").replace(/\/$/, "")}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <SectionTitle
          index={idx(r.cta.label)}
          title={r.cta.title}
          {...(r.cta.lead ? { lead: r.cta.lead } : {})}
        />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={ROUT_URL} target="_blank" rel="noopener" className={actionClass}>
            {r.cta.primary} <Arrow />
          </a>
          <a href={ROUT_REPO_URL} target="_blank" rel="noopener" className={actionClass}>
            {r.cta.secondary} <Arrow />
          </a>
          <Link
            to="/$lang/$slug"
            params={{ lang: locale, slug: slugs.contact[locale] }}
            className={actionClass}
          >
            {r.cta.contact} <Arrow />
          </Link>
        </div>
      </section>
    </PageShellLite>
  );
}
