<p align="center">
  <a href="https://delplanche.cloud">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/brand/delplanche-cloud-logo-light.svg">
      <img src="public/brand/delplanche-cloud-logo-dark.svg" alt="delplanche.cloud — Cloud Solutions" width="440">
    </picture>
  </a>
</p>

<p align="center">
  Sovereign Swiss cloud infrastructure, explained and set up for you.<br>
  <a href="https://delplanche.cloud"><strong>delplanche.cloud</strong></a>
  · <a href="https://delplanche.cloud/en/press">Press &amp; brand kit</a>
  · <a href="https://delplanche.cloud/en/rout">About ROUT</a>
</p>

<p align="center">
  <a href="https://github.com/Delplanche/cloud/actions/workflows/ci.yml"><img src="https://github.com/Delplanche/cloud/actions/workflows/ci.yml/badge.svg" alt="CI status"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-AGPL--3.0--or--later-2A4736" alt="Licence: AGPL-3.0-or-later"></a>
  <img src="https://img.shields.io/badge/languages-EN%20%C2%B7%20NL%20%C2%B7%20FR-1C1D1F" alt="Languages: English, Dutch, French">
  <img src="https://img.shields.io/badge/trackers-0-C26D52" alt="Zero trackers">
</p>

![The delplanche.cloud home page](docs/readme/home.png)

## What this is

The website of **delplanche.cloud**: an independent desk that helps businesses and creators move to
Swiss and European infrastructure (hosted by Infomaniak in Geneva) instead of US hyperscalers. It
explains the stack, compares it honestly, takes onboarding requests and publishes a sourced
knowledge centre about [ROUT](https://rout.be), a project by the same founder.

It is a server-rendered site in three languages. It sets no cookies, loads no third-party scripts
or fonts, and has no database: a contact request is relayed by e-mail and to a chat channel, and
nothing is stored.

## Pages

75 pages, each in English, Dutch and French with its own translated address, share image and
`hreflang` links.

| Section    | English address              | Content                                                |
| ---------- | ---------------------------- | ------------------------------------------------------ |
| Home       | `/en`                        | Positioning, data flow, curated stacks                 |
| Stack      | `/en/stack`                  | Sovereign stack against US hyperscalers                |
| Security   | `/en/security`               | Swiss FADP, ISO certifications, transport security     |
| Onboarding | `/en/onboarding`             | Infrastructure request form                            |
| FAQ        | `/en/faq`                    | Questions and answers                                  |
| Gateway    | `/en/gateway`, `/en/cloud/…` | Products with disclosed affiliate links (`/go/…`)      |
| ROUT       | `/en/rout`, `/en/rout/…`     | Hub and ten in-depth pages, every claim sourced        |
| Press      | `/en/press`                  | Logo downloads, colours, typefaces, facts, usage rules |
| Contact    | `/en/contact`                | Contact form, Matrix, PGP                              |
| Legal      | `/en/legal`, `/en/privacy`   | Imprint and privacy policy                             |

Machine-readable entry points: [`/sitemap.xml`](https://delplanche.cloud/sitemap.xml),
[`/llms.txt`](https://delplanche.cloud/llms.txt), `/robots.txt`, `/.well-known/security.txt` and
JSON-LD structured data on every page.

<table>
  <tr>
    <td width="50%"><img src="docs/readme/rout.png" alt="The ROUT knowledge centre"></td>
    <td width="50%"><img src="docs/readme/press.png" alt="The press and brand kit page"></td>
  </tr>
  <tr>
    <td align="center"><sub>ROUT knowledge centre</sub></td>
    <td align="center"><sub>Press &amp; brand kit</sub></td>
  </tr>
</table>

## How it works

```text
 Browser ──TLS 1.3──▶ Server-rendered pages (TanStack Start, React 19)
                          │
                          ├─ /$lang/...            pages, copy from src/i18n
                          ├─ /sitemap.xml          built from the page registry
                          └─ /api/public/contact   validation, spam and rate checks
                                   │
                                   ├──▶ Brevo HTTP API   desk mail + confirmation to the sender
                                   └──▶ kChat webhook    notice in the team channel
```

- **Framework:** [TanStack Start](https://tanstack.com/start) v1 on React 19 and Vite, TypeScript in strict mode.
- **Styling:** Tailwind CSS v4 with design tokens in `src/styles.css`; self-hosted fonts.
- **Mail:** the Brevo HTTP API, never SMTP, so it runs on serverless runtimes without TCP sockets.
- **State:** none. No database, no sessions, no analytics.
- **Logo and icons:** drawn as geometry by `scripts/generate-brand.py`, which writes the inline
  logo, every icon and the press kit from one source.

## Project structure

```text
src/
  routes/          file-based routes: /$lang pages, sitemap, /api/public endpoints
  components/
    pages/         one component per page
    site/          header, footer, logo and shared building blocks
  i18n/            all copy (en, nl, fr), page registry and translated addresses
  lib/             server-only helpers (*.server.ts) and server functions
  services/        mail and chat delivery
  styles.css       design tokens and base styles
emails/            standalone HTML e-mail templates
public/            fonts, icons, share images (og/), brand kit (brand/)
scripts/           brand and share-image generators, pre-deploy checks, SEO validation
tests/             unit tests (vitest) and end-to-end tests (e2e/, Playwright)
```

## Getting started

Requires [Bun](https://bun.sh) 1.1 or newer.

```bash
git clone https://github.com/Delplanche/cloud.git
cd cloud
bun install
cp .env.example .env   # fill in the values, see below
bun run dev
```

### Configuration

| Variable              | Required | Purpose                                      |
| --------------------- | -------- | -------------------------------------------- |
| `BREVO_API_KEY`       | yes      | Brevo API key used to send mail              |
| `MAIL_FROM`           | yes      | Sender address, verified in Brevo            |
| `MAIL_TO`             | yes      | Inbox that receives contact requests         |
| `MAIL_FROM_NAME`      | no       | Sender name shown in the inbox               |
| `KCHAT_WEBHOOK_URL`   | no       | Incoming webhook of the kChat channel        |
| `MAIL_SELFTEST_TOKEN` | no       | Protects `/api/public/mail-selftest`         |
| `MAIL_DEV_MOCK`       | no       | Any value: log mails instead of sending them |

Without the required values the site runs, but the forms deliver nothing. `/api/public/health`
reports which parts are configured, without revealing any value.

### Commands

| Command                             | What it does                                                 |
| ----------------------------------- | ------------------------------------------------------------ |
| `bun run dev`                       | Local development server                                     |
| `bun run build`                     | Production build                                             |
| `bun run test`                      | Unit tests                                                   |
| `bun run test:e2e`                  | End-to-end, accessibility and visual tests (Playwright)      |
| `bun run test:seo`                  | Checks canonicals, `hreflang` and the sitemap for every page |
| `bun run lhci`                      | Lighthouse performance budgets                               |
| `bun run lint`                      | ESLint and Prettier                                          |
| `bun run verify`                    | Pre-deploy guard: imports, assets and types                  |
| `python3 scripts/generate-brand.py` | Regenerates the logo, icons and press kit                    |
| `python3 scripts/generate-og.py`    | Regenerates the share images                                 |

## Deployment

Every push runs the tests, the build, the end-to-end suite and the Lighthouse budgets in GitHub
Actions. Production is deployed on Vercel (`vercel.json` holds the build command and the security
headers, including the Content-Security-Policy); the `Dockerfile` builds a container image for
self-hosting.

## Security

Please report vulnerabilities privately, as described in
[`security.txt`](https://delplanche.cloud/.well-known/security.txt). Do not open a public issue.

## Licence

The source code is licensed under the [GNU Affero General Public License v3.0 or later](LICENSE).
The delplanche.cloud name, logo and editorial texts are not: see [NOTICE](NOTICE) and the
[brand guidelines](https://delplanche.cloud/en/press).

---

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/delplanche-cloud-monogram-light.svg">
    <img src="public/brand/delplanche-cloud-monogram-dark.svg" alt="" width="36">
  </picture>
  <br>
  <sub>Built in Brussels by Jona Zeno Delplanche. Hosted under Swiss and European jurisdiction.</sub>
</p>
