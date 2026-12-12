import {
  LOGO_VIEWBOX,
  MONOGRAM_PATH,
  MONOGRAM_SCALE,
  MONOGRAM_VIEWBOX,
  SLASHES_PATH,
  TAGLINE_PATH,
  WORDMARK_PATH,
} from "@/components/site/logo-paths";

type MarkProps = {
  className?: string;
  /** Spoken name. Leave out when the mark sits inside a link or heading that already names it. */
  title?: string;
};

const a11y = (title: string | undefined) =>
  title ? ({ role: "img", "aria-label": title } as const) : ({ "aria-hidden": true } as const);

/**
 * The full delplanche.cloud logo, drawn in code. The ink follows the text
 * colour of its parent, so it works on light and dark surfaces alike; the two
 * strokes stay terracotta. Geometry comes from scripts/generate-brand.py.
 */
export function Logo({ className, title }: MarkProps) {
  return (
    <svg
      viewBox={`0 0 ${LOGO_VIEWBOX.width} ${LOGO_VIEWBOX.height}`}
      width={LOGO_VIEWBOX.width}
      height={LOGO_VIEWBOX.height}
      className={className}
      focusable="false"
      {...a11y(title)}
    >
      <g fill="currentColor">
        <path transform={`scale(${MONOGRAM_SCALE})`} d={MONOGRAM_PATH} />
        <path d={WORDMARK_PATH} />
        <path d={TAGLINE_PATH} />
      </g>
      <path className="fill-terracotta" d={SLASHES_PATH} />
    </svg>
  );
}

/** The monogram on its own, for small or square placements. */
export function Monogram({ className, title }: MarkProps) {
  return (
    <svg
      viewBox={`0 0 ${MONOGRAM_VIEWBOX.width} ${MONOGRAM_VIEWBOX.height}`}
      width={MONOGRAM_VIEWBOX.width}
      height={MONOGRAM_VIEWBOX.height}
      className={className}
      fill="currentColor"
      focusable="false"
      {...a11y(title)}
    >
      <path d={MONOGRAM_PATH} />
    </svg>
  );
}
