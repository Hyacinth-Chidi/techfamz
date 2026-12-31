# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Techfamz (www.techfamz.com) is the public site and admin CMS of a software company. It sells software services, shows the company's own products (SlimShot, Vesmo), takes enquiries from clients, and has a blog and a job board. Until the end of 2026 it was a developer community with an identity called TID. That part is gone; only its `Developer` table is left.

Stack: Next.js 16 (App Router), React 19, TypeScript (strict), Prisma 7 on Neon Postgres (via the `@prisma/adapter-neon` driver adapter), NextAuth v4 (Credentials provider, JWT sessions), Tailwind CSS v4 with shadcn/ui (`radix-nova` style), Tiptap v3, Cloudinary, Resend, Google Gemini, OpenRouter (the AI writer). The server needs Node 22.12 or newer.

## Ground rules (from the project owner)

1. **Keep the SEO setup exactly as it is.** No change, including UI redesigns, may remove or alter it without explicit approval. See "SEO setup" below for what that covers.
2. **Use clean design that never hurts SEO.** No animation or UI-effects libraries, and no generic or templated "AI slop" UI. The look is "The Cut"; see "UI design rules" below.
3. **Commit only as the owner.** Use the owner's own git profile (`Hyacinth-Chidi`, already set on this PC) as author and committer. Never add Claude or any other AI as co-author, and no `Co-Authored-By` or "Generated with Claude Code" lines in commits or pull requests.

## Commands

```bash
npm run dev          # dev server on http://localhost:3000
npm run build        # prisma generate && next build
npm run start        # serve the production build
npm run lint         # eslint (flat config; ignores generated/**)
npm test             # unit tests: node's own test runner on lib/**/*.test.ts
npx tsc --noEmit     # type-check (no npm script for this)
npx prisma generate  # regenerate the client into generated/client (also runs on postinstall)
```

The tests cover `lib/writer/`, `lib/catalog/`, `lib/checks/` and the `lib/*.ts` files that have a `.test.ts` beside them. Node runs the TypeScript files directly, so files they load import each other with relative paths that end in `.ts`, not with `@/`. Everything else has no tests: type-check, lint, and run the app. `npm run lint` reports 2 errors and 3 warnings in older code; a change should add none.

Scripts in `scripts/`:

```bash
node scripts/check-packages.mjs                 # every installed package against OSV (malware and security holes)
node scripts/compare-seo.mjs <baseA> <baseB>    # SEO tags of every sitemap page on two servers; run it after UI or package changes
node scripts/compare-text.mjs <baseA> <baseB>   # the text visitors can read, on the same pages of two servers; run it after a redesign
node scripts/make-brand-images.mjs              # icons, logo.png and the email logo, from lib/brand/logo.ts
node scripts/check-sources.mts [feed ...]       # the AI writer's websites: do they answer, are they new, what do their rules say
node scripts/require-test-db.mjs <command>      # runs a database command, and refuses when it would reach the live database
```

`overrides` in `package.json` replaces old versions deep inside other packages, to keep `npm audit` at 0. Try to remove an entry when its parent package is updated.

There is no `prisma/migrations` directory, even though `prisma.config.ts` points to one, so the schema has not been managed with `prisma migrate`. Ask before running any command that changes the database, such as `prisma db push` or `prisma migrate`. `DATABASE_URL` points at the live Neon database.

Environment variables (`.env`; `.env.example` lists most of them): `DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `NEXT_PUBLIC_GA_ID`, `GEMINI_API_KEY`, and two for the AI writer: `WRITER_CRON_SECRET` (the password of the hourly call) and `WRITER_ENCRYPTION_KEY` (at least 32 characters; it encrypts the OpenRouter keys, so changing it means adding every key again). `.env.example` is git-ignored, so this list is the one to trust. A git-ignored `.env.local` wins over `.env`; use it to point `npm run dev` at a test database.

### Building with Nixpacks

`nixpacks.toml` is for the VPS (Vercel ignores it). It pins Node 24 through a fixed nixpkgs archive, because Nixpacks 1.39 and older install Node 22.11, which Prisma 7 refuses. It installs with `--include=dev`, because the build needs Tailwind and TypeScript also when `NODE_ENV=production`. The build needs no secrets and never opens the database; settings are read when the site runs, except `NEXT_PUBLIC_GA_ID`, which must be set at build time (without it the ID in `app/layout.tsx` is used). To change the Node version, change `nixPkgs` and `nixpkgsArchive` together: the archive must contain that Node.

## Architecture

### Routing

- `app/(site)/`: public pages. Its `layout.tsx` adds Navbar, Footer and the WhatsApp popup.
- `app/admin/login`: the login page, with no admin shell.
- `app/admin/(shell)/`: the authenticated admin app. Its `layout.tsx` calls `getServerSession` and redirects to the login page when there is no session.
- `app/api/`: route handlers (described below).
- `proxy.ts` is Next 16's replacement for `middleware.ts`. It redirects unauthenticated requests for `/admin/*` pages. **Its matcher does not cover `/api/*`**, so every API route must check auth itself.

### Auth layers

- `lib/auth.ts` holds `authOptions`: a Credentials provider that checks bcrypt hashes against the `User` table, with JWT sessions and `session.user.id` set from `token.sub`.
- Every server action in `app/admin/actions.ts` starts with its own `getServerSession(authOptions)` check. Keep that pattern for new actions.
- API routes that need an admin use `getToken` from `next-auth/jwt` (see `app/api/upload`).
- `POST /api/setup-admin` creates the first admin, and only works while the `User` table is empty.
- **Password reset** (`/admin/forgot-password` → email → `/admin/reset-password?token=…`)
  - Stateless: tokens come from `lib/password-reset.ts`, an HMAC over the user id, the expiry, and the current password hash, signed with `NEXTAUTH_SECRET`. That makes links single-use and 30-minute-limited with no database table.
  - The public server actions in `app/admin/password-reset-actions.ts` are rate-limited and always return the same neutral message, so they don't reveal which emails are admins.
  - The email is sent through Resend (`components/emails/PasswordResetEmail.tsx`). The link base is `NEXTAUTH_URL`, so it must be the public site URL in production.
  - `proxy.ts` lets these pages through without a session.
  - Existing JWT sessions are not revoked when the password changes.

### Data and server logic

- Schema: `prisma/schema.prisma`. Models are `User` (admins), `Post`, `Comment` (cascades when its post is deleted), `Job`, `Service`, `Product`, `Enquiry`, `PostDay` (views of one post on one day), `Developer` (people who claimed a TID; no code reads it, and the owner decides when it goes), and the AI writer's `WriterSettings`, `WriterKey`, `WriterTopic`, `WriterSource`, `WriterHeadline` and `WriterRun`. The writer's tables come from `prisma/sql/2026-12-ai-writer.sql`, and those of `Service`, `Product`, `Enquiry` and `PostDay` from `prisma/sql/2026-12-software-company.sql`. Both must run on a database before this code does.
- Prisma generates its client into `generated/client`. Import it only through `lib/prisma.ts`, which sets up the Neon adapter and reuses one client across hot reloads in development.
- All admin create, update, and delete logic lives in `app/admin/actions.ts` (the AI writer's is in `app/admin/writer-actions.ts`, services and products in `catalog-actions.ts`, enquiries in `enquiry-actions.ts`). These actions call `revalidatePath` for both the admin and public routes they affect.
- Public reads are written as server components that query Prisma directly. Listing pages use `export const dynamic = "force-dynamic"` and wrap data loading in `<Suspense>` with skeleton fallbacks from `components/blog` and `components/jobs`.
- API routes are for interactions from public client components: `enquiries` (the form on `/contact`), `comments`, and `views`. They are also used for admin features that need a plain endpoint: `upload` (Cloudinary) and `generate-summary` (Gemini).

### Rich-text pipeline

The admin editors (`app/admin/(shell)/editor/[id]` for posts and `jobs/editor/[id]` for jobs) use Tiptap. They store `editor.getHTML()` in `Post.content` or `Job.description`. The public detail pages pass that HTML through **`sanitize-html` with an allowlist** before rendering it with `dangerouslySetInnerHTML`.

The allowlist only permits the `text-align` style, so text colours from the `Color` extension and the inline styles of `components/editor/CustomButtonExtension.ts` are removed on the public pages. When you add an editor feature, update the allowlist in `app/(site)/blog/[slug]/page.tsx` (and in `jobs/[slug]` if it applies) to match.

Tables come from `TableKit` (`@tiptap/extension-table`) in the post editor only; the job editor has no tables. The blog allowlist keeps `colspan` and `rowspan` on `th` and `td`, and `.article` in `globals.css` styles tables so a wide one scrolls sideways inside the article. Keep `@tiptap/extension-table` on the same version as `@tiptap/core`: a plain `npm install` of the latest version also upgrades core and pm.

### AI writer

`/admin/writer` runs a writer that finds a current story up to three times a day, reads several sources, writes one article through OpenRouter, and saves it as a **draft**. It never publishes. Design: `docs/superpowers/specs/2026-12-23-ai-blog-writer-design.md`.

- **Start.** `instrumentation.ts` starts a clock (`clock.ts`) in the running server that calls `tick()` once an hour, on the live site only (`lib/live-site.ts`), so a local server never writes by itself. `POST /api/writer/tick` with `Authorization: Bearer $WRITER_CRON_SECRET` does the same for a scheduler outside the site. It answers 202 at once and works in `after()`. `Write now` in the admin does the same for one article. Long AI jobs always run like this: the page starts them and looks for the result, and never waits for one request.
- **Steps** (`lib/writer/pipeline.ts`): collect, pick, research, write, humanize, check, save. Each step's result is stored in `WriterRun`, so a stopped session continues where it was. The pipeline gets its database, AI and web access as arguments; `run.ts` supplies the real ones and the tests supply stand-ins.
- **Technology only.** The owner wants no politics, crime or sport. Headlines from `GENERAL_NEWS_SITES` (`config.ts`), and from every feed in a topic that holds such websites, reach the AI only when the title names technology (`technology.ts`). Add a new general news website to that list.
- **Which session is due** is decided in `schedule.ts` from the owner's hours and time zone. `WriterRun.slot` is unique, so two calls at once cannot write the same session twice.
- **Two sources** (`evidence.ts`). The AI ranks up to 15 stories, and research confirms them for free, one by one: another feed's report, or a page the article links to that tells the same news. Only an organisation's own announcement (`OFFICIAL_SITES`) may stand alone, and only then is one paid search made. Keep it that way: a session that writes nothing must cost nothing for search, and must say in History why each story was not used.
- **OpenRouter** (`openrouter.ts`): keys are used in the owner's order and the next one takes over when one has no credit, reached its limit or stopped working. Models are the owner's choice, with backups. Keys are encrypted in the database (`secrets.ts`), and the browser only ever gets the last 4 characters.
- **Sources.** The writer opens other websites only through `fetchPublic` (`safe-fetch.ts`), which refuses private addresses, and opens a page only where `robots.ts` allows it. A feed is checked when it is added, not every hour. **The source rule:** the default lists in `config.ts` contain only websites whose robots.txt and written terms do not forbid robots or AI. Read both before you add one. A page reached through a link in an article is opened only when robots.txt allows it without shutting out AI robots, and never on `BLOCKED_SITES`. The owner may add others in the admin after a warning.
- **Text from a source is untrusted.** The writing steps get no tools, and `clean-html.ts` reduces the answer to a short list of tags (tables included) before saving.
- **The humanizer guide** (`guide.ts`, editable in the admin) sets the voice. `checks.ts` finds copied text, numbers and quotes that are not in the sources, and typical AI phrases. Passages that still copy a source get new words in one extra request that does not include the sources, and they are used only when the facts stay the same. What is left becomes a warning on the draft. The Humanize button in the post editor (`humanize-post.ts`) uses the same guide on any post, protects links, images and tables, and refuses an answer that changes the facts.
- **Starting settings.** `DEFAULT_SETTINGS` and `DEFAULT_TOPICS` in `config.ts` fill the tables once, when there are none. They are the owner's own choices. Change them there, not in the Prisma schema, whose defaults only matter when code gives no value.
- **The publish date.** `Post.createdAt` is the date readers and search engines see. A writer's draft gets it again when it is **first** published (`publish-date.ts`), because a draft can wait for days. Posts written by hand keep the date they were created.

### Services, products and enquiries

- **The owner edits all services and products in the admin.** Never write one into the code. The first ones came from the SQL file.
- `lib/catalog/input.ts` checks what the owner types, `text.ts` reads the "one on each line" fields, and `art.ts` lists the ten drawings a service can have (`components/catalog/ServiceArt.tsx`).
- **Address.** `slug` is made from the name once. Renaming keeps it, so links and search results stay valid.
- **Reading.** Public pages read through `lib/catalog/store.ts`, which keeps the result for 5 minutes under one cache tag. The actions clear that tag, so a change shows at once. `getCatalog()` answers with empty lists when the database is down, because the header and footer of every page need it. A page of one service or product throws instead, so a search engine never sees a wrong 404.
- **Nothing to show is normal.** The front page, footer, sitemap and form must stay tidy with no services, no products, or a product without pictures, link or logo.
- **Order.** The front page shows the first six services (four on phones), and the first two products marked as large share one phone (`lib/catalog/home.ts`).
- **Enquiries.** `POST /api/enquiries` checks the text (`lib/catalog/enquiry.ts`), allows five an hour per address, saves it, and then emails contact@techfamz.com. The field `website` is a trap for robots. The email can fail without losing anything.
- **Facts about products** must be true and current: SlimShot has ads and paid credits, Vesmo is not on Google Play yet. Never invent clients, prices, numbers or awards.

### Views

`POST /api/views` adds one to `Post.views` and to today's row in `PostDay`, in one statement. A day starts at midnight in Lagos (`lib/daily-views.ts`). Views from before `PostDay` exist only as a total. The admin shows them in two places: "+12" beside the total in the posts list, and the 14 day chart on the dashboard. The owner had a bigger section on the Analytics page removed because it was too complicated (31 Dec 2026).

### Theming

- Tailwind v4 is configured in CSS, not JS: `app/globals.css` holds `@theme` blocks and colour tokens for light (`:root`) and dark (`.dark`) modes. Examples are `--bg-primary`, `--text-primary`, `--link` and `--border-glass`, which surface as utilities such as `bg-bg-primary` and `text-text-secondary`. Some names ("glass") are older than the look.
- `next-themes` uses the `class` attribute, and light mode is the default.
- shadcn primitives live in `components/ui`, restyled for The Cut. Front-page sections live in `components/sections`.

## SEO setup (do not change without approval)

- **Root metadata** (`app/layout.tsx`): `metadataBase`, the title template `%s | Techfamz`, description, keywords, Open Graph and Twitter cards (`/og-image.png`), robots and googleBot directives, the Google Search Console `verification.google` token, the Organization JSON-LD (with the logo), the GA4 `gtag` scripts (`NEXT_PUBLIC_GA_ID`), and the `theme-color` and icon links.
- **Per-page metadata**: the `metadata` exports and `generateMetadata` functions in `app/(site)/**` pages and layouts, including `alternates.canonical`. Blog posts and job listings build their titles, descriptions, Open Graph/Twitter tags, and canonical URLs from database fields. Pages with fixed words use `pageMeta()` from `lib/page-meta.ts`, which fills all of these in the same way. Services and products build theirs from the fields in the admin.
- **Structured data**: `BlogPosting` JSON-LD in `blog/[slug]`, `JobPosting` in `jobs/[slug]`, and `Service`, `SoftwareApplication` and `BreadcrumbList` from `lib/structured-data.ts` on the service and product pages. Print new JSON-LD with `components/shared/JsonLd.tsx`, which escapes `<`.
- **Generated files**: `app/sitemap.ts` (static routes plus visible services and products, and published posts and jobs, read from the database), `app/robots.ts` (disallows `/admin`), `app/manifest.ts`, and `app/not-found.tsx` (`noindex`).
  - The sitemap uses `dynamic = "force-dynamic"`. Without it, Next.js renders it once at deploy time and new posts never appear (that happened until October 2026).
  - `lastModified` must be accurate, because Google and Bing ignore lastmod they can't trust. The static routes have none; `/blog` and `/jobs` take their newest published item's `updatedAt`; each post or job uses its own `updatedAt`.
- **Static files** in `public/`: `og-image.png`, `logo.png`, `apple-touch-icon.png` (the browser icon is `app/favicon.ico`), `app-ads.txt`, and the IndexNow key file `7ce0815f36dae623ac7ec3b02c43e1d3.txt`.
- **IndexNow** (`lib/indexnow.ts`) tells Bing, Yandex and the other IndexNow engines when a public post or job page is added, changed or removed, and also a service or product. Google doesn't use it.
  - The post and job actions in `app/admin/actions.ts` (save, publish toggle, delete) call `notifySearchEngines(changedPaths(...))`, which submits through `after()` so saving isn't slowed. Any new action that changes a public post or job page must do the same.
  - It only sends from the live site: on Vercel the production deployment, elsewhere (the VPS) a production server whose `NEXTAUTH_URL` is `https://www.techfamz.com`. Local runs, previews and test addresses submit nothing. Submissions show up in Bing Webmaster Tools under IndexNow.
  - The key is public by design. `INDEXNOW_KEY` and the key file in `public/` must match; if the key changes, rename the file too.
  - Submit only real changes. Don't bulk-submit old URLs, and don't submit on page views.
- **URLs**: the canonical host is `https://www.techfamz.com`, written directly into several files. Keep URL paths and slugs stable: `/blog/[slug]`, `/jobs/[slug]`, `/services/[slug]`, `/products/[slug]`, `/about` and `/contact`. `/partners` redirects to `/contact`. The old TID addresses (`/identity`, `/tid/...`) answer 410 with the page `/gone`, from `proxy.ts`. Keep both.

When you change UI:
- Keep pages server-rendered, so content and metadata stay in the initial HTML.
- Keep exactly one `<h1>` per page.
- Keep the breadcrumb `<nav aria-label="Breadcrumb">`, `<time dateTime>`, image `alt` text, and the use of `next/image`.
- Don't convert a page that exports `metadata` into a `"use client"` component. Move the interactive parts into child components instead.

## UI design rules: "The Cut"

The look since December 2026, approved by the owner. Design: `docs/superpowers/specs/2026-12-27-rebrand-the-cut-design.md`. It is made of black, white and one blue, plus one shape: the slanted edge of the logo. The owner's direction still stands: **clean, content-first design, where nothing may hurt SEO.**

### Rules that protect SEO and speed

- **All text is server-rendered.** Headings, body copy, and links must be in the initial HTML. Never generate visible text with client-side JavaScript.
- **Nothing moves by itself.** Content is visible on first paint: no fade-in, no slide-in, no `opacity-0` start state. Motion only answers hover and focus, with short CSS transitions on `transform`, `opacity` and colours. The global `prefers-reduced-motion` rule in `app/globals.css` must keep turning motion off.
- **No pop-up may open by itself.** The WhatsApp pop-up opens only when the visitor clicks its button, because Google treats a self-opening overlay on mobile as an intrusive interstitial.
- **No animation or UI-effects library, and no new dependency for visual effects.** Use Tailwind, the primitives in `components/ui`, `lucide-react`, and CSS. Brand icons (GitHub, LinkedIn, X and others) come from `components/shared/BrandIcons.tsx`, because lucide-react 1.x has none.
- **Images go through `next/image`** with `alt` text and either explicit dimensions or `fill` plus `sizes`. Use `priority` only on the single image that is the Largest Contentful Paint element.
- **Fonts** are three small cuts of Archivo, declared in `app/fonts.ts`: `font-sans` for text, `font-wide` for large headings (`.display` has it), `font-mid` for headings of articles and lists. The wide and mid files exist only in weight 800. Bodoni Moda Italic (`--font-bodoni`) belongs to "Bring the idea." on the front page, nowhere else. Don't go back to one file with the `wdth` axis: it weighed more, and headings moved when it arrived.
- **After a change to a public page**, run `scripts/compare-seo.mjs`, and `scripts/compare-text.mjs` when text may have moved.

### Colours

- Take them from the tokens in `app/globals.css`, never as one-off hex values. Everything must work in light and dark. **Light is the default.**
- `bg-brand` `#015afe` is the blue of the logo, with white text on it. `text-accent-blue-light` is the blue for links and small text; it gets lighter on dark.
- `text-text-primary`, `-secondary` and `-muted` for text, `bg-bg-primary` and `bg-bg-secondary` (the soft ground) for areas, `border-border-glass` for lines, `text-warn` and `text-danger` for states, `bg-chart` for data.
- `band-black` and `band-blue` make a coloured area and set the tokens again inside it, so its content follows without extra classes. A `<p>` inside a coloured block that is not a band needs `text-inherit`.
- In the admin, blue means "this is the main action" or "this needs you". A chosen tool or a switch that is on is black (white in dark), not blue.

### The cut

- The slanted edge goes 48 across for every 59 down. Always use the classes, so the angle stays right: `arm` for a bar with its right end cut (buttons, tags, steps, the selected menu item; it needs a fixed height through `--arm-h`), `arm-next` for the bar that follows in a row, `cut` for a block without its lower right corner, `cut-media` for pictures.
- Never use the cut on data. Bars in charts are square.
- One blue arm per section: the main button. Other actions are `outline` buttons, which are underlined text. Text buttons have no icons.
- Corners are square and nothing has a shadow, gradient, glow or blur: the radius and shadow tokens are 0, so `rounded-*` and `shadow-*` do nothing. The one exception is the hero of the front page (`components/sections/Hero.tsx`), which the owner chose: slanted sheets of light with gradients that move slowly, and stand still with reduced motion.

### Layout and type

- `wrap` is the content width, with the padding inside, so all sections line up.
- Large headings: `display` with `display-1`, `display-2` or `display-3`. The sentence below: `lede`.
- No small labels above headings, no single coloured words in headings, no numbers in front of things that are not steps, no icons above titles, no dots between facts (use space).
- Lists are `rows` with lines between them, not cards.
- `title-link` underlines a title when its `group` link is hovered, `under` is an underlined link, `tab` a filter.
- Every interactive element needs a visible focus. The global style draws it; inside an `arm` or `cut` an outline would be cut off, so those draw it inside.

### Parts

- **Logo:** `components/brand/Logo.tsx`. The shapes are in `lib/brand/logo.ts`, traced from the owner's pictures. After a change there, run `node scripts/make-brand-images.mjs`, which makes the icons, `public/logo.png` and the email logo. `public/og-image.png` was made separately.
- **Articles:** `className="prose article"` is used by blog posts, job descriptions, the admin editors, and the editor preview. Never add `dark:prose-invert`, because the colours already follow the tokens. Articles sit in a 760px column.
- **Loading skeletons** (`components/blog/PostCardSkeleton.tsx`, `components/jobs/JobCardSkeleton.tsx`) mirror the real layouts, so content doesn't jump when it streams in. Update them whenever a layout changes.
- **Emails** share `components/emails/EmailFrame.tsx`. Mail programs know no CSS variables, so those colours are written out.

### Admin conventions

- **Server actions return results, never throw.** Mutations in `app/admin/actions.ts` return `ActionResult<T>` (`{ ok: true, data } | { ok: false, error }`), because production builds hide the messages of errors thrown in server actions. In the client, call them through `runAction(promise, "Saved")` (`components/admin/run-action.ts`): it shows a toast and returns `{ data }`, or `null` on failure. Roll back optimistic updates when it returns `null`. Read actions (`getPosts`, `getJob`, …) still throw `Unauthorized`.
- **The shell** (`app/admin/(shell)/layout.tsx`) provides the black menu, the phone menu, `ConfirmProvider`, and the sonner `Toaster`, and wraps pages in a padded `<main>`. Pages must not add their own outer padding or background. Navigation is defined once, in `components/admin/AdminNav.tsx`.
- **Shared kit:** `components/admin/AdminUI.tsx` has the page header, panels, numbers, status, filters, empty states, form errors, field notes and the input and table classes. `useConfirm()` from `components/admin/ConfirmProvider.tsx` replaces `window.confirm`. Both editors use `components/admin/editor/`. Rows of arms (the dashboard's day, the writer's progress) use `components/admin/ArmLane.tsx`.
- **Dashboard** (`app/admin/(shell)/page.tsx`): the headline says what waits for the owner, `TodayBand.tsx` shows today's writing sessions, `Totals.tsx` the numbers. New enquiries come first. What they say is decided and tested in `lib/dashboard.ts`.
- **List pages** are server components that fetch their data and pass it to a `*Client.tsx` component, so no data loads in the browser after the page appears.
- **Analytics** (`/admin/analytics`, `lib/analytics.ts`, `components/admin/BarList.tsx`) is built from existing data only. One period filter scopes every number on the page, and month grouping is done in UTC so server and browser labels match. Charts use one series in `bg-chart`; text uses text tokens, never the series colour. Post views on this page are lifetime totals; the views of each day are not shown here.
- `components/animata/graphs/` holds two adapted charts from Animata under the MIT notice in `components/animata/LICENSE.md`. They are for the admin only.

## Known gotchas

- In production builds, Next.js replaces the message of an `Error` thrown inside a server action with a generic one. That is why admin mutations return `ActionResult` (see "Admin conventions"). Never show `err.message` from a thrown server-action error to the user.
- API routes that serve admin data or spend paid quota check the admin session with `getToken`: `GET /api/comments?admin=1`, `POST /api/generate-summary`, and `POST /api/upload`. Any new route of that kind needs the same check, because `proxy.ts` does not cover `/api/*`.
- Links in emails are built from `NEXTAUTH_URL`.
- The Turbopack dev server can keep serving an old compiled `globals.css` after the file changes, even across restarts. If a CSS change doesn't show up in `npm run dev`, stop the server and delete `.next/dev`.
- `next dev` creates an `AGENTS.md` in the project. Don't commit it.
- `generated/` is listed in `.gitignore` but its files are already committed. `lint_output*.txt` files are stale output from an old lint run.
- Lists that are duplicated and must be kept in sync: post categories (`app/admin/actions.ts` and the post editor).
- In `npm run dev`, a class that appears only in a **new** file can be missing from the styles until `app/globals.css` changes. The production build is not affected.
- `POST /api/views` uses raw SQL on purpose: `prisma.post.update()` would bump `updatedAt`, which feeds `dateModified` in the JSON-LD and `lastmod` in the sitemap. Keep it that way. When testing in a browser against the real database, still block `/api/views` so test visits are not counted.
- Copy must describe what the company and its products actually do. The seven services, the products' numbers and the steps of a project were confirmed by the owner; ask before you promise more.
