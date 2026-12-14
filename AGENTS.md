<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- No database or Supabase: the site is stateless and `scripts/verify-deps.mjs` bans Supabase packages. Why: contact intake only relays to Brevo and kChat.
- Email goes out through the Brevo HTTP API (`src/lib/brevo.server.ts`), never SMTP/nodemailer. Why: the hosting runtime has no TCP sockets.
- Every page lives under `/$lang/...` (en, nl, fr) with copy in `src/i18n/`. Why: all three languages must stay in step.
- Unit tests live in `tests/*.test.ts` and `src/test/`; `tests/e2e/` is Playwright and excluded from vitest. Why: e2e needs a running site.
- Keep `nitro: isVercel ? ...` in `vite.config.ts` and `vercel.json`. Why: the repo also deploys to Vercel.
- Facts about ROUT live only in `src/i18n/rout.ts` and must match ROUT's own publications listed in `ROUT_SOURCES`; bump `ROUT_VERIFIED_ISO` when re-checked. Why: the page's trust value depends on sourced claims.
- A new page needs: a `PageKey` + slug in `src/i18n/config.ts`, the same slug in `scripts/seo-validate.mjs`, a `scripts/generate-og.py` entry, and a sitemap priority. Why: sitemap, hreflang and share images derive from these.
- In-depth ROUT pages live at `/$lang/rout/$topic`: registry, slugs and sources in `src/i18n/rout-topics.ts`, long texts per language in `src/i18n/rout-topics/{en,nl,fr}.ts` (loaded one language at a time). Why: thirty long pages must not weigh on every other page.
- `scripts/seo-validate.mjs` and `scripts/generate-og.py` read topic slugs and titles from `src/i18n/rout-topics.ts` by pattern; keep the `key: { en, nl, fr }` and `title`/`summary` layout there and re-run `generate-og.py` (needs `pip install brotli`) after changing a title. Why: one source of truth for addresses and share images.
- Every ROUT page names the founder as author (visible byline + `ROUT_FOUNDER_ID` in structured data) and repeats ROUT's own stated limits. Why: first-party transparency is what the pages' trust rests on.
- The logo, icons and press kit come only from `scripts/generate-brand.py` (writes `src/components/site/logo-paths.ts` and `public/brand/`); never edit those outputs or add a raster logo. Why: site, icons and downloads must stay identical.
- Add a UI primitive or package only together with its first use; no unused component library. Why: the repository is published and must stay lean.
- README screenshots live in `docs/readme/`; the README banner reuses `public/brand/` SVGs. Why: one source for brand artwork.
