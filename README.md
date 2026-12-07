# L'Homme & l'Environnement — website

New website of the NGO [L'Homme & l'Environnement](https://www.homme-environnement.org) (conservation and local development in Madagascar and Burkina Faso, since 1993).

A **static**, **bilingual** site (French by default at the root, English under `/en/`), built with [Astro](https://astro.build) and TypeScript (strict mode), with no back end and no CSS framework.

## Getting started

Requirements: Node.js 24 (Astro 7 needs 22.22 at least). The major version is pinned to `24.x` in `package.json`, the same as in the Vercel project settings, so that Vercel does not move to a new Node major version on its own.

```bash
npm install
```

```bash
npm run dev
```

The site runs at <http://localhost:4321> (English version: <http://localhost:4321/en/>).

| Command           | Purpose                                                      |
| ----------------- | ------------------------------------------------------------ |
| `npm run dev`     | Development server with hot reload                           |
| `npm run build`   | Type check (`astro check`), then build into `dist/`          |
| `npm run preview` | Serves the `dist/` build locally for testing                 |
| `npm run check`   | Type check only                                              |

301 redirects (old URLs, including those of the WordPress site): [`vercel.json`](vercel.json), to be extended as the target pages are built.

The `dist/` folder is a static site ready to deploy on Netlify, Vercel or Cloudflare Pages (build command `npm run build`, publish directory `dist`).

## Project structure

```
public/
  fonts/              Rubik variable (woff2, Latin subset), self-hosted
  favicon.svg         sage isotype
src/
  assets/
    logos/            FR colour logo, EN colour logo ("Man & the Environment"), isotype
    photos/           source photos, optimised at build time by astro:assets (AVIF/WebP)
  components/         page components (see below)
  data/navigation.ts  menu destinations, donation link, social networks
  i18n/
    fr.ts             French copy (interface + home page content)
    en.ts             English copy (same shape, checked by TypeScript)
    index.ts          languages, t(lang), URLs per language
  layouts/BaseLayout.astro  <head>: SEO, Open Graph, hreflang, font, lang
  pages/
    index.astro       French home page (/)
    en/index.astro    English home page (/en/)
    sites/madagascar.astro     Madagascar country page (/sites/madagascar)
    en/sites/madagascar.astro  English country page (/en/sites/madagascar)
  content/sites/      one Markdown file per site (name, country, region, photo, summary, species)
  content/projets.json  projects, linked to the sites where they take place
  content.config.ts   schemas of the "sites" and "projets" collections
  data/chiffres.ts    figures for Madagascar and each site (a single place to edit)
  scripts/stats.ts    key figures animation
  styles/
    tokens.css        design system tokens as CSS variables
    global.css        reset, focus, container, utilities
```

### Components

| Component           | Purpose |
| ------------------- | ------- |
| `HomePage`          | Home page shared by both languages (section order, photos) |
| `CountryPage`       | Country page (Madagascar, Burkina Faso) shared by both languages; sites and projects read from the collections, figures from `data/chiffres.ts` |
| `Breadcrumb`        | Breadcrumb of inner pages |
| `PageHero`          | Inner page hero: two-part H1, lead, secondary button, arch-shaped photo |
| `SitesExplorer`     | Country map with numbered markers + list of sites, linked together (click on a marker, hover or focus on a card) |
| `MadagascarMap` / `BurkinaMap` | SVG country maps (contour lines, capital, seas or neighbouring countries), translatable labels |
| `SiteCard`          | Compact, fully clickable site card: number and name, two-line tagline, protected area |
| `ProjectCard` / `ProjectGrid` | Compact project card without photo (icon, title, sentence, sites), in a 3-column grid: country pages and site page actions. The card with a photo (`ProjectPhotoCard`) is reserved for "Nos projets" |
| `PhotoBanner`       | Card on a darkened photo (title + sentence) with free content: newsletter, call-to-action buttons |
| `Header`            | Logo, main menu (light green pill on hover, basalt for the current section), FR / EN switcher, Donate button; drop-down submenus (accordion in the burger menu); sticky on scroll; burger menu below 1280px |
| `LangSwitcher`      | Segmented FR / EN pill in the header (desktop), links to the same page in the other language |
| `Button`            | Pill: `don` (peach, heart), `secondary` (outline, arrow), `on-dark` |
| `Hero`              | Eyebrow, two-part H1, lead, buttons, organic photo and isotype |
| `StatsBand` / `StatCard` | Sage band of key figures, SVG illustrations (ring, bars, dots, sites, share, families, water); text values ("[X]") shown without a counter |
| `SectionHeading`    | Two-part section title (strong + light), optional eyebrow, lead (always below) and link |
| `PillarCard`        | Pillar of the approach, arch-shaped photo |
| `CountryCard`       | Large photo card (featured country) with site chips (`Chip`) |
| `EngageCard`        | Clickable white card; `country` variant for secondary countries |
| `PartnersStrip`     | Partner logos; looping scroll on mobile |
| `NewsletterSection` / `NewsletterForm` | Newsletter block (`PhotoBanner`), field + button in a single pill |
| `Footer`            | Pitch, Donate button, LinkedIn and Facebook, sitemap, legal notice, "English version" / "Version française" link |

## Design system

The rules come from the NGO's design system (the "Design System" artifact): colours, typography, cards, buttons, accessibility, animations. Every value goes through the variables in [`src/styles/tokens.css`](src/styles/tokens.css); do not add hard-coded colours in a component.

Internal showcase: `/lab/` shows the design system as coded, in light and dark mode: one page per foundation (colours by role, typography, spacing, radii, shadows, motion) and per component, with a left-hand navigation. Tokens are read from `tokens.css` at build time ([`src/lib/lab-tokens.ts`](src/lib/lab-tokens.ts)), components are the real ones with site data. Pages listed in [`src/lib/lab-nav.ts`](src/lib/lab-nav.ts), content in `src/components/lab/`, shell in [`src/layouts/LabLayout.astro`](src/layouts/LabLayout.astro). French only, `noindex`, not linked from the site, and **not built in production** (`VERCEL_ENV=production`): run `npm run dev` and open `/lab/`, or use a Vercel preview deployment.

Reminders:

- **Rubik** is the only font. **Sage** is never used for text; `noir-95` text on sage and on peach.
- **Peach** is reserved for the "Faire un don" (Donate) button and for the end points of illustrations (10% max).
- Flat-colour sections (no fades), white cards with `--shadow-card` and a soft border.
- Visible focus everywhere: 2px basalt outline offset by 2px.
- Clickable cards (`card-lift` class): slight lift on hover and focus (`--lift-card-hover`, `--shadow-card-hover`) and an arrow that slides to the right (`--nudge-arrow-hover`), no underline; no movement with `prefers-reduced-motion`.
- Nature graphic elements: contour lines (`ContourPattern`) at the top of country pages, site pages and Nos projets, and in the footer, fading out towards the top; circular stamp (`FooterStamp`) at the bottom of the footer; watercolour wash under the island (`MadagascarMap`). They are decorative (`aria-hidden`, or `role="img"` for the stamp), do not catch clicks and never sit behind text.
- Buttons (`btn-motion` class): colour fades and a slight lift on hover (`--transition-ui`, `--lift-button-hover`), back in place on click; no movement with `prefers-reduced-motion`.

## Languages (i18n)

- Astro i18n routing (`astro.config.mjs`): `fr` by default with no prefix, `en` under `/en/`.
- No hard-coded text in components: everything goes through `src/i18n/fr.ts` and `src/i18n/en.ts`. Adding a key to `fr.ts` requires adding it to `en.ts` (TypeScript error otherwise).
- The page language comes from `Astro.currentLocale`; `t(lang)` returns the dictionary.
- English version logo: the "Man & the Environment" variant (LOGO-ENG-2 in the brand guidelines), never the "Human" version.
- **V1**: the English interface (menus, buttons, accessibility labels) is translated; the English home page content is still a copy of the French one, to be translated (`home` in `en.ts`).

## Sharing (Open Graph)

- Every page has its own 1200×630 share image, generated at build time (`src/lib/og.ts`, served by `src/pages/og/[...page].png.ts`): logo and hero title on the left, contour lines on the right. Satori + resvg, Rubik font from `@fontsource/rubik`: no external service, nothing to run on the server.
- Titles come from the i18n files (`hero.titleStrong` / `titleLight` of the pages in `PAGES`) and from the collections (name and tagline of site pages). A new page in `PAGES` therefore gets its image automatically; a page missing from the list (404, 500) gets the home page one.
- Home page only: share video (`public/video/partage-accueil-fr.mp4` and `-en.mp4`, 8 s loop), played by Discord, Telegram and sometimes iMessage; elsewhere, the still image is shown. It is not generated at build time: if the home page title changes, remake it (HTML page of the animated composition recorded frame by frame with puppeteer-core at 30 fps, then `ffmpeg -framerate 30 -i f%04d.png -c:v libx264 -preset veryslow -crf 23 -pix_fmt yuv420p -movflags +faststart`).

## Animations and accessibility

Rules to follow for every new page (WCAG 2.2 AA, light and dark modes, checks before a PR): [`CLAUDE.md`](CLAUDE.md).

- Reveal on scroll (`src/scripts/reveal.ts`, `data-reveal` attribute): titles, cards, the logo strip and the newsletter block fade in while rising by 24px, only once, staggered when they enter together; the hero animates on load. Hidden only when JS runs; if the script does not run, everything shows after 3s.
- Key figures: the first time they enter the viewport (IntersectionObserver, only once), counter from 0 to the value, ring strokes drawn clockwise, growing bars, dots one by one.
- Partner logos: continuous scroll below 900px, with no Pause button (like the Team gallery and the latest donations; see CLAUDE.md).
- Hero: the organic outline of the photo ripples (14 s) and the isotype floats (11 s), in a slow loop.
- Contour lines (`ContourPattern.astro`, inner page heroes and footer): each line "breathes" (scale 0.96 → 1.04 and rotation -1.5° → 1.5°, 10 s, back and forth), offset by 1.1 s from the next one: the lines slide against each other like a slow wave. The pattern appears like the other elements (`data-reveal`). Approved by Victor on 2026-10-21.
- Footer stamp (`FooterStamp.astro`): the circular text "DEPUIS 1993 · …" slowly turns around the isotype (one turn in 40 s, linear); the isotype and circles stay still. It appears on scroll like the other elements (`data-reveal`). On hover, the seal lifts; on click, a "stamp press": it sinks (the shadow disappears) then bounces back, and the text spins quickly (1.1 s). Only the white disc catches the mouse, so it never gets in the way of nearby links; purely decorative interaction, with no keyboard focus.
- Hero "Faire défiler" (scroll) hint: the arrow gently moves up and down in a loop (1.8 s). These hero animations and the reveal on scroll are exceptions to the design system's "no other decorative animation" rule, to be added to it.
- With `prefers-reduced-motion: reduce`, everything is turned off (final values shown, partner logos in a grid, Pause buttons hidden).
- **Without JavaScript**, the page is complete: figures and illustrations shown in full, menu links visible under the logo on mobile.

## To connect later

- **Donations**: HelloAsso. The link is centralised in `DON_URL` ([`src/data/navigation.ts`](src/data/navigation.ts)).
- **Newsletter**: emailing tool not chosen yet. The form ([`NewsletterForm.astro`](src/components/NewsletterForm.astro)) has accessible markup but submission is blocked on the client; once the tool is chosen, fill in the `action` and remove the `preventDefault`.
- **Contact form** (`/contact` page): see the next section.
- **Social networks**: placeholder LinkedIn and Facebook URLs in `SOCIAL_URLS` ([`src/data/navigation.ts`](src/data/navigation.ts)).
- **English translation** of the home page (see "Languages").
- **Content**: sites and projects are editable in the back office (`/admin`, see "Back office"); the rest is still in `src/data/*.ts` and `src/i18n/*.ts`.
- **Inner pages**: all links point to `#`.

## Contact form

The site stays static; only the `POST /api/contact` route runs on the server: a Vercel function ([`api/contact.ts`](api/contact.ts)) that sends the message by email over SMTP, from a mailbox of the NGO's email service (no third-party service, no cookies). Fields, subjects and validation are shared between the page and the function ([`src/lib/contact.ts`](src/lib/contact.ts)); anti-spam: an invisible honeypot field.

Environment variables to set in the Vercel project (Settings → Environment Variables), template in [`.env.example`](.env.example):

| Variable       | Purpose |
| -------------- | ------- |
| `CONTACT_TO`   | Recipient of the messages |
| `SMTP_HOST`    | SMTP server of the NGO's email service |
| `SMTP_PORT`    | `465` (SSL, default) or `587` (STARTTLS) |
| `SMTP_USER`    | Login of the sending mailbox |
| `SMTP_PASS`    | Password (or app password) of that mailbox |
| `CONTACT_FROM` | Displayed sender, optional (`SMTP_USER` by default) |

While they are missing (and with `npm run dev`, which does not serve `/api`), sending fails gracefully: the page offers to send the message from the visitor's own email app (prefilled `mailto` link). To test the function locally: `vercel dev`.

## Back office (CMS)

The NGO edits content at **`/admin`** with [Sveltia CMS](https://sveltiacms.app) (version pinned in [`public/admin/index.html`](public/admin/index.html)). It is a Git-based CMS: no database, the site stays static. Each "Publish" is a commit on `main` made with the NGO's own GitHub account, which triggers the usual deployment. User guide for the NGO (French): [`docs/notice-backoffice.md`](docs/notice-backoffice.md).

- **Configuration**: [`public/admin/config.yml`](public/admin/config.yml). Editable today: site pages (`src/content/sites`) and projects (`src/content/projets`), and their English translations (`src/content/sites-en`, `projets-en`: texts only, merged item by item with the French file, see `src/lib/content.ts`). The fields mirror [`src/content.config.ts`](src/content.config.ts): **a field added to a schema must be added to `config.yml` too**. Fields missing from `config.yml` are kept as they are on save, but YAML comments inside the frontmatter are lost.
- **Photos** uploaded in the CMS go to `src/assets/photos/` (converted to WebP in the browser, max 2400 px) and are optimised by Astro at build time.
- **Isolation**: no link from the public site, `noindex` (meta tag and `X-Robots-Tag` header in `vercel.json`), not in the sitemap (static file in `public/`, not an Astro page) nor in the Open Graph images. It stays in the Vercel build: the NGO edits from the production site.
- **Updating Sveltia**: change the version in the script URL of `public/admin/index.html`, then recompute its `integrity` hash:
  `curl -sL https://unpkg.com/@sveltia/cms@X.Y.Z/dist/sveltia-cms.js | openssl dgst -sha384 -binary | openssl base64 -A`

### GitHub sign-in (OAuth)

GitHub needs a small server step to exchange the sign-in code for a token (the app secret must never reach the browser). Two versions of the same step:

| Host | File | `auth_endpoint` in `config.yml` | Callback URL of the OAuth app |
| ---- | ---- | ------------------------------- | ----------------------------- |
| Vercel (today) | [`api/cms-auth.ts`](api/cms-auth.ts) | `api/cms-auth` | `https://homme-environnement.vercel.app/api/cms-auth` |
| OVH (after PR #37) | [`public/api/cms-auth.php`](public/api/cms-auth.php) | `api/cms-auth.php` | `https://www.homme-environnement.org/api/cms-auth.php` |

At the OVH switch, change `base_url` and `auth_endpoint` in `config.yml`, and the callback URL of the OAuth app (one URL per app). The token is only sent to the page's own origin (plus `CMS_ALLOWED_ORIGINS`), and it is scoped to `public_repo` (the repository is public; use `repo` if it becomes private).

Variables (template in [`.env.example`](.env.example)):

| Variable                   | Purpose |
| -------------------------- | ------- |
| `CMS_GITHUB_CLIENT_ID`     | Client ID of the GitHub OAuth app |
| `CMS_GITHUB_CLIENT_SECRET` | Client secret of that app |
| `CMS_ALLOWED_ORIGINS`      | Optional: other origins allowed to receive the token, comma-separated |

- **Vercel**: project → Settings → Environment Variables (Production).
- **OVH**: the Perso plan has no environment variables: copy [`ovh/cms-auth-config.example.php`](ovh/cms-auth-config.example.php) as `cms-auth-config.php` at the **root of the FTP space**, outside the published folder (ignored by Git). An environment variable, if any, takes precedence.

Local check: `npm run dev`, then `http://localhost:4321/admin/` loads the CMS and its collections; signing in needs the deployed function. Sveltia's "Work with Local Repository" (Chrome/Edge) edits a local clone without signing in.

### Deployment to OVH

[`.github/workflows/deploy-ovh.yml`](.github/workflows/deploy-ovh.yml) builds the site and uploads `dist/` with [`ovh/deploy.sh`](ovh/deploy.sh) (FTPS or SFTP, `lftp`, deletes obsolete files, never touches a WordPress folder). It is **disabled** until the OVH switch (PR #37): manual run only (`workflow_dispatch`), and the script refuses a build without `.htaccess` and `api/contact.php`, which come with PR #37. To enable it at the switch, add `push: branches: [main]` under `on:` (PR #37 already has it) and set the repository variable `OVH_DEPLOY` to `on`.

Repository settings (Settings → Secrets and variables → Actions):

| Name | Kind | Purpose |
| ---- | ---- | ------- |
| `OVH_FTP_HOST` | secret | FTP server of the cluster (`ftp.clusterXXX.hosting.ovh.net`) |
| `OVH_FTP_USER` | secret | FTP login |
| `OVH_FTP_PASSWORD` | secret | FTP password |
| `OVH_SSH_KNOWN_HOSTS` | secret | SFTP only, optional: server fingerprint (`known_hosts` line) |
| `OVH_FTP_DIR` | variable | Site folder, relative to the FTP root (a new folder, not the WordPress `www/`) |
| `OVH_FTP_PROTOCOL` | variable | `ftps` (default) or `sftp` |
| `OVH_DEPLOY` | variable | `on` to upload; otherwise the site is only built |

## Placeholder content (V1 mockup)

Taken as is from the mockup, to be validated with the NGO before going live:

- **400,000 trees** planted: figure to be confirmed.
- **Partner logos**: fictitious (Fondation, Agence, collectif, Région, ENTREPRISE), to be replaced with the real logos.
- The photo of the Madagascar card is reused as the newsletter background (the design system asks for a unique photo per page).
- The peach colour value is estimated from the CMYK values in the brand guidelines: to be confirmed with the graphic designer.

Photos © Day Nabih, © Marc Gansuana, © Langaha Be.
