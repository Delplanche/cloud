import { useEffect, useRef, useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { Arrow, PageShellLite, SectionTitle, actionClass } from "@/components/site/Layout";
import { Logo, Monogram } from "@/components/site/Logo";
import { LocaleLink } from "@/i18n";
import type { Locale } from "@/i18n/config";
import {
  PRESS_ASSETS,
  PRESS_COLOURS,
  PRESS_EMAIL,
  PRESS_KIT_PATH,
  getPressDict,
  type PressColourKey,
  type PressDict,
} from "@/i18n/press";
import { cn } from "@/lib/utils";

const swatchClass: Record<PressColourKey, string> = {
  ebony: "bg-ebony",
  canvas: "bg-canvas",
  terracotta: "bg-terracotta",
  moss: "bg-moss",
};

const chipClass =
  "stamp-press inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-ebony/70 px-4 font-mono text-[10px] tracking-[0.18em] text-ebony uppercase transition-colors hover:bg-ebony/[0.05] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-moss";

const microLabel = "font-mono text-[9px] tracking-[0.2em] text-muted-ink uppercase";

/** Copies a text to the clipboard and says so, in the page's language. */
function CopyButton({
  value,
  labels,
  subject,
}: {
  value: string;
  labels: PressDict["copy"];
  subject: string;
}) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => (timer.current ? clearTimeout(timer.current) : undefined), []);

  const copy = async () => {
    let next: "done" | "failed" = "done";
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      next = "failed";
    }
    setState(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`${labels.idle}: ${subject}`}
      className={cn(chipClass, state === "failed" && "border-terracotta")}
    >
      {state === "done" ? (
        <Check size={12} aria-hidden="true" />
      ) : (
        <Copy size={12} aria-hidden="true" />
      )}
      <span aria-live="polite">{labels[state]}</span>
    </button>
  );
}

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="mt-8 divide-y divide-gridline border-y border-gridline">
      {rows.map(([k, v]) => (
        <div
          key={k}
          className="flex flex-col gap-1.5 py-4 md:flex-row md:items-baseline md:gap-10 md:py-5"
        >
          <dt className="shrink-0 font-mono text-[11px] tracking-[0.14em] text-ebony md:w-56">
            {k}
          </dt>
          <dd className="min-w-0 text-sm leading-relaxed text-muted-ink">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Quote({
  label,
  text,
  labels,
}: {
  label: string;
  text: string;
  labels: PressDict["copy"];
}) {
  return (
    <figure className="border-l-2 border-moss py-1 pl-5">
      <figcaption className={microLabel}>{label}</figcaption>
      <blockquote className="mt-3 max-w-3xl text-sm leading-relaxed text-ebony md:text-base">
        {text}
      </blockquote>
      <div className="mt-4">
        <CopyButton value={text} labels={labels} subject={label} />
      </div>
    </figure>
  );
}

export function PressPage({ locale }: { locale: Locale }) {
  const p = getPressDict(locale);
  const aria = (name: string, format: string) =>
    p.downloads.downloadAria.replace("{name}", name).replace("{format}", format);

  return (
    <PageShellLite index={p.index} title={p.title} lead={p.lead}>
      <section>
        <SectionTitle index={p.downloads.index} title={p.downloads.title} lead={p.downloads.lead} />
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {PRESS_ASSETS.map((asset) => {
            const text = p.downloads.assets[asset.key];
            const Mark = asset.mark === "logo" ? Logo : Monogram;
            return (
              <li
                key={asset.key}
                data-testid={`press-asset-${asset.key}`}
                className="flex flex-col border border-gridline"
              >
                <div
                  className={cn(
                    "flex h-44 items-center justify-center px-8",
                    asset.ink === "dark" ? "bg-canvas text-ebony" : "bg-ebony text-canvas",
                  )}
                >
                  <Mark
                    title={text.name}
                    className={asset.mark === "logo" ? "h-auto w-full max-w-72" : "h-20 w-auto"}
                  />
                </div>
                <div className="flex grow flex-col gap-4 border-t border-gridline p-4">
                  <div>
                    <h3 className="font-mono text-[11px] tracking-[0.14em] text-ebony uppercase">
                      {text.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-ink">{text.note}</p>
                  </div>
                  <div className="mt-auto flex flex-wrap gap-3">
                    {(["svg", "png"] as const).map((ext) => (
                      <a
                        key={ext}
                        href={`/brand/${asset.file}.${ext}`}
                        download
                        aria-label={aria(text.name, ext.toUpperCase())}
                        className={chipClass}
                      >
                        <Download size={12} aria-hidden="true" />
                        {ext}
                      </a>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-8 flex flex-col items-start gap-3">
          <a href={PRESS_KIT_PATH} download className={actionClass}>
            <Download size={12} aria-hidden="true" />
            {p.downloads.kitLabel}
          </a>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-ink">{p.downloads.kitNote}</p>
        </div>
      </section>

      <section>
        <SectionTitle index={p.naming.index} title={p.naming.title} lead={p.naming.lead} />
        <Rows rows={p.naming.rows} />
        <div className="mt-10 space-y-10">
          <Quote label={p.naming.shortLabel} text={p.naming.short} labels={p.copy} />
          <Quote label={p.naming.longLabel} text={p.naming.long} labels={p.copy} />
        </div>
      </section>

      <section>
        <SectionTitle index={p.facts.index} title={p.facts.title} />
        <Rows rows={p.facts.rows} />
      </section>

      <section>
        <SectionTitle index={p.colours.index} title={p.colours.title} lead={p.colours.lead} />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRESS_COLOURS.map((c) => {
            const text = p.colours.items[c.key];
            return (
              <li key={c.key} className="flex flex-col border border-gridline">
                <div className={cn("h-24 border-b border-gridline", swatchClass[c.key])} />
                <div className="flex grow flex-col gap-3 p-4">
                  <div>
                    <h3 className="font-mono text-[11px] tracking-[0.14em] text-ebony uppercase">
                      {text.name}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] tracking-[0.08em] text-muted-ink">
                      {c.hex}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-ink">{text.use}</p>
                  </div>
                  <div className="mt-auto">
                    <CopyButton value={c.hex} labels={p.copy} subject={`${text.name} ${c.hex}`} />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <SectionTitle index={p.type.index} title={p.type.title} lead={p.type.lead} />
        <Rows rows={p.type.rows} />
      </section>

      <section>
        <SectionTitle index={p.rules.index} title={p.rules.title} />
        <div className="mt-8 grid gap-10 border-y border-gridline py-8 md:grid-cols-2 md:gap-12">
          {(
            [
              [p.rules.doTitle, p.rules.dos, "text-moss"],
              [p.rules.dontTitle, p.rules.donts, "text-terracotta"],
            ] as const
          ).map(([title, items, tone]) => (
            <div key={title}>
              <h3 className={cn("font-mono text-[10px] tracking-[0.2em] uppercase", tone)}>
                {title}
              </h3>
              <ul className="mt-4 space-y-3">
                {items.map((item) => (
                  <li key={item} className="text-sm leading-relaxed text-muted-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle index={p.contact.index} title={p.contact.title} lead={p.contact.body} />
        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <a href={`mailto:${PRESS_EMAIL}`} className={actionClass}>
            {PRESS_EMAIL}
          </a>
          <LocaleLink page="contact" className={actionClass}>
            {p.contact.contactLabel} <Arrow />
          </LocaleLink>
        </div>
      </section>
    </PageShellLite>
  );
}
