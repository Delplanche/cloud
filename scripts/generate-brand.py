#!/usr/bin/env python3
"""Single source of truth for the delplanche.cloud brand mark.

Builds the logo as pure vector geometry and writes every derived file:
  - src/components/site/logo-paths.ts   (paths used by the inline <Logo /> component)
  - public/brand/*.svg, *.png, *.zip    (press kit downloads)
  - public/favicon.svg, favicon.ico, favicon.png, apple-touch-icon.png,
    icon-192.png, icon-512.png, icon-maskable-512.png, crest.png, logo.png

Needs: pip install fonttools brotli uharfbuzz pillow, and rsvg-convert on PATH.
Run:   python3 scripts/generate-brand.py
"""
import io
import os
import subprocess
import zipfile

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC = os.path.join(ROOT, "public")
BRAND = os.path.join(PUBLIC, "brand")
INTER = os.path.join(PUBLIC, "fonts", "inter-latin.woff2")

# Brand colours: keep in step with --ebony, --canvas and --terracotta in src/styles.css.
EBONY = "#1c1d1f"
CANVAS = "#F5F3EF"
TERRACOTTA = "#C26D52"

# ── Monogram ────────────────────────────────────────────────────────────────
# Drawn on a 424 x 448 grid. Stroke 50, channel 32, slit 11, all arcs share the
# centre (200, 224): radii 224 / 174 (outer band) and 142 / 92 (inner band).
MONO_W, MONO_H = 424, 448
MONO_D = (
    # outer band: top bar, arc, bottom bar and the two halves of the left stem
    "M0 0H200A224 224 0 0 1 200 448H0V143H50V398H200A174 174 0 0 0 200 50H50V132H0Z"
    # inner band: top bar (tucked under the stem), arc, bottom bar and inner stem
    "M25 82H200A142 142 0 0 1 200 366H82V143H132V316H200A92 92 0 0 0 200 132H25Z"
)

# ── Full logo layout (706 x 160 grid) ───────────────────────────────────────
LOGO_W, LOGO_H = 706, 160
MONO_SCALE = LOGO_H / MONO_H
TEXT_X = 183.0
WORD = "delplanche.cloud"
WORD_BASELINE = 81.5
WORD_XHEIGHT = 32.0
WORD_WIDTH = 460.0
WORD_WEIGHT = 650
TAG = "CLOUD SOLUTIONS"
TAG_BASELINE = 124.5
TAG_CAPHEIGHT = 21.5
TAG_WIDTH = 302.5
TAG_WEIGHT = 500
# Two terracotta strokes: (bottom-left x, top-left x), shared width and y range.
SLASH_TOP, SLASH_BOTTOM, SLASH_W, SLASH_LEAN = 33.0, 86.0, 9.5, 17.0
SLASH_X = (657.0, 678.0)


def fmt(v: float) -> str:
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


class RoundedSVGPen(SVGPathPen):
    def __init__(self, glyph_set):
        super().__init__(glyph_set, ntos=fmt)


def text_path(text: str, weight: float, size_for, baseline: float, x: float, fit_width: float):
    """Outline `text` in Inter at `weight`; letter-space it so the ink is `fit_width` wide."""
    font = instantiateVariableFont(TTFont(INTER), {"wght": weight})
    buf = io.BytesIO()
    font.flavor = None
    font.save(buf)
    upm = font["head"].unitsPerEm
    size = size_for(font)
    k = size / upm
    hb_font = hb.Font(hb.Face(buf.getvalue()))
    b = hb.Buffer()
    b.add_str(text)
    b.guess_segment_properties()
    hb.shape(hb_font, b, {"kern": True, "liga": False, "calt": False})
    glyph_set = font.getGlyphSet()
    order = font.getGlyphOrder()
    glyf = font["glyf"]
    names = [order[i.codepoint] for i in b.glyph_infos]
    advances = [p.x_advance for p in b.glyph_positions]
    # ink extents with zero tracking
    def bounds(name):
        g = glyf[name]
        return (g.xMin, g.xMax) if g.numberOfContours else None
    inked = [i for i, n in enumerate(names) if bounds(n)]
    first, last = inked[0], inked[-1]
    start = sum(advances[:first]) + bounds(names[first])[0]
    end = sum(advances[:last]) + bounds(names[last])[1]
    natural = (end - start) * k
    gaps = last - first
    tracking = (fit_width - natural) / gaps / k  # font units per gap
    pen = RoundedSVGPen(glyph_set)
    cursor = -start
    for i, name in enumerate(names):
        tp = TransformPen(pen, (k, 0, 0, -k, x + cursor * k, baseline))
        glyph_set[name].draw(tp)
        cursor += advances[i] + (tracking if first <= i < last else 0)
    return pen.getCommands(), size, tracking / upm


def slash_path() -> str:
    out = []
    for bx in SLASH_X:
        tx = bx + SLASH_LEAN
        out.append(
            f"M{fmt(bx)} {fmt(SLASH_BOTTOM)}L{fmt(tx)} {fmt(SLASH_TOP)}"
            f"H{fmt(tx + SLASH_W)}L{fmt(bx + SLASH_W)} {fmt(SLASH_BOTTOM)}Z"
        )
    return "".join(out)


def svg_logo(ink: str, word: str, tag: str, slash: str) -> str:
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {LOGO_W} {LOGO_H}" '
        f'width="{LOGO_W}" height="{LOGO_H}" role="img" aria-labelledby="t">'
        f'<title id="t">delplanche.cloud — Cloud Solutions</title>'
        f'<g fill="{ink}"><path transform="scale({fmt(MONO_SCALE * 1e4 / 1e4) if False else repr(round(MONO_SCALE, 6))})" d="{MONO_D}"/>'
        f'<path d="{word}"/><path d="{tag}"/></g>'
        f'<path fill="{TERRACOTTA}" d="{slash}"/></svg>\n'
    )


def svg_monogram(ink: str, pad: float = 0, bg: str | None = None, size: int = 448, style: str = "") -> str:
    """Monogram centred on a square `size` canvas with `pad` (fraction) clear space."""
    inner = size * (1 - 2 * pad)
    s = inner / MONO_H
    dx = (size - MONO_W * s) / 2
    dy = (size - MONO_H * s) / 2
    rect = f'<rect width="{size}" height="{size}" fill="{bg}"/>' if bg else ""
    fill = 'class="m"' if style else f'fill="{ink}"'
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" '
        f'width="{size}" height="{size}" role="img" aria-labelledby="t">'
        f'<title id="t">delplanche.cloud</title>{style}{rect}'
        f'<path {fill} transform="translate({fmt(dx)} {fmt(dy)}) scale({round(s, 6)!r})" d="{MONO_D}"/></svg>\n'
    )


def write(path: str, data: str | bytes) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    mode = "wb" if isinstance(data, bytes) else "w"
    with open(path, mode) as fh:
        fh.write(data)


def raster(svg: str, out: str, width: int | None = None, height: int | None = None) -> None:
    args = ["rsvg-convert", "-o", out]
    if width:
        args += ["-w", str(width)]
    if height:
        args += ["-h", str(height)]
    subprocess.run(args, input=svg.encode(), check=True)
    # strip metadata and recompress
    Image.open(out).save(out, optimize=True)


def main() -> None:
    xh = lambda f: WORD_XHEIGHT / f["OS/2"].sxHeight * f["head"].unitsPerEm
    ch = lambda f: TAG_CAPHEIGHT / f["OS/2"].sCapHeight * f["head"].unitsPerEm
    word, word_size, word_track = text_path(WORD, WORD_WEIGHT, xh, WORD_BASELINE, TEXT_X, WORD_WIDTH)
    tag, tag_size, tag_track = text_path(TAG, TAG_WEIGHT, ch, TAG_BASELINE, TEXT_X, TAG_WIDTH)
    slash = slash_path()
    print(f"wordmark: Inter {WORD_WEIGHT} at {word_size:.2f}px, tracking {word_track:+.4f}em")
    print(f"tagline:  Inter {TAG_WEIGHT} at {tag_size:.2f}px, tracking {tag_track:+.4f}em")

    # 1. Paths for the inline component
    ts = (
        "// GENERATED by scripts/generate-brand.py. Do not edit by hand: change the\n"
        "// geometry in that script and re-run it, so the site, the icons and the press\n"
        "// kit stay identical.\n\n"
        f"export const LOGO_VIEWBOX = {{ width: {LOGO_W}, height: {LOGO_H} }} as const;\n"
        f"export const MONOGRAM_VIEWBOX = {{ width: {MONO_W}, height: {MONO_H} }} as const;\n"
        f"/** Scale that fits the monogram into the full logo's height. */\n"
        f"export const MONOGRAM_SCALE = {round(MONO_SCALE, 6)!r};\n\n"
        f'export const MONOGRAM_PATH =\n  "{MONO_D}";\n\n'
        f'export const WORDMARK_PATH =\n  "{word}";\n\n'
        f'export const TAGLINE_PATH =\n  "{tag}";\n\n'
        f'export const SLASHES_PATH =\n  "{slash}";\n'
    )
    write(os.path.join(ROOT, "src", "components", "site", "logo-paths.ts"), ts)

    # 2. Press kit
    files: dict[str, str] = {
        "delplanche-cloud-logo-dark.svg": svg_logo(EBONY, word, tag, slash),
        "delplanche-cloud-logo-light.svg": svg_logo(CANVAS, word, tag, slash),
        "delplanche-cloud-monogram-dark.svg": svg_monogram(EBONY),
        "delplanche-cloud-monogram-light.svg": svg_monogram(CANVAS),
    }
    for name, svg in files.items():
        write(os.path.join(BRAND, name), svg)
        png = os.path.join(BRAND, name.replace(".svg", ".png"))
        if "monogram" in name:
            raster(svg, png, width=2048)
        else:
            raster(svg, png, width=LOGO_W * 4)
    readme = (
        "delplanche.cloud brand kit\n"
        "==========================\n\n"
        "Name: delplanche.cloud (always lowercase, with the dot).\n\n"
        "Files\n"
        "  *-dark.*   dark ink, for light backgrounds\n"
        "  *-light.*  light ink, for dark backgrounds\n"
        "  .svg       vector, scales to any size (preferred)\n"
        "  .png       transparent, 2824 px wide (logo) or 2048 px (monogram)\n\n"
        f"Colours\n  Ebony      {EBONY}\n  Canvas     {CANVAS}\n  Terracotta {TERRACOTTA}\n  Moss       #2A4736\n\n"
        "Rules\n"
        "  - Keep clear space around the logo equal to the stroke width of the monogram.\n"
        "  - Minimum size: full logo 120 px / 30 mm wide, monogram 16 px / 5 mm.\n"
        "  - Do not stretch, rotate, recolour, outline or add effects.\n"
        "  - Do not use the logo to suggest endorsement or partnership.\n\n"
        "Guidelines and contact: https://delplanche.cloud/en/press\n"
    )
    write(os.path.join(BRAND, "README.txt"), readme)
    zpath = os.path.join(BRAND, "delplanche-cloud-brand-kit.zip")
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
        for name in sorted(os.listdir(BRAND)):
            if name.endswith((".svg", ".png", ".txt")):
                info = zipfile.ZipInfo(f"delplanche-cloud-brand-kit/{name}", date_time=(2026, 1, 1, 0, 0, 0))
                info.compress_type = zipfile.ZIP_DEFLATED
                info.external_attr = 0o644 << 16
                with open(os.path.join(BRAND, name), "rb") as fh:
                    z.writestr(info, fh.read())

    # 3. Icons
    style = (
        f"<style>.m{{fill:{EBONY}}}@media (prefers-color-scheme:dark){{.m{{fill:{CANVAS}}}}}</style>"
    )
    write(os.path.join(PUBLIC, "favicon.svg"), svg_monogram(EBONY, pad=0.04, style=style))
    tile = svg_monogram(EBONY, pad=0.17, bg=CANVAS, size=512)       # opaque app tile
    maskable = svg_monogram(EBONY, pad=0.25, bg=CANVAS, size=512)   # inside the 80% safe zone
    raster(tile, os.path.join(PUBLIC, "apple-touch-icon.png"), width=180)
    raster(tile, os.path.join(PUBLIC, "icon-192.png"), width=192)
    raster(tile, os.path.join(PUBLIC, "icon-512.png"), width=512)
    raster(maskable, os.path.join(PUBLIC, "icon-maskable-512.png"), width=512)
    raster(svg_monogram(EBONY, pad=0.04, size=512), os.path.join(PUBLIC, "crest.png"), width=512)
    raster(svg_monogram(EBONY, pad=0.04), os.path.join(PUBLIC, "favicon.png"), width=96)
    raster(files["delplanche-cloud-logo-dark.svg"], os.path.join(PUBLIC, "logo.png"), width=LOGO_W * 4)
    frames = []
    for px in (16, 32, 48):
        tmp = f"/tmp/favicon-{px}.png"
        raster(svg_monogram(EBONY, pad=0.02), tmp, width=px)
        frames.append(Image.open(tmp).convert("RGBA"))
    frames[-1].save(os.path.join(PUBLIC, "favicon.ico"), format="ICO", sizes=[(16, 16), (32, 32), (48, 48)], append_images=frames[:-1])
    print("brand files written")


if __name__ == "__main__":
    main()
