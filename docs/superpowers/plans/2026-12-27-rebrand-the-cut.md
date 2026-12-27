# Rebrand "The Cut" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. The owner chose native building without subagents, and on 27 December 2026 said "desing approved start building", so it is built without waiting for a plan review.

**Goal:** Every public page and every admin page gets the new Techfamz look, with nothing lost for readers, for the owner or for search engines.

**Architecture:** The look lives in three places: colours, type and cut shapes in `app/globals.css`; the logo in `components/brand/Logo.tsx` with its paths in `lib/brand/logo.ts`; and the shared parts (`components/ui/*`, `components/admin/AdminUI.tsx`). Colour names that pages already use keep their names and get new values, so pages follow. Black and blue bands set the same names again for everything inside them. Pages are then changed one group at a time.

**Tech Stack:** Next.js 16.5.3 App Router, Tailwind v4, next/font (Archivo with the `wdth` axis), next-themes, Prisma 7, `htmlparser2` for the check scripts, `sharp` (comes with Next.js) for the icons, Node's test runner.

**Spec:** `docs/superpowers/specs/2026-12-27-rebrand-the-cut-design.md`. The preview it names is the picture to build from. Exact sizes are in its source, `../.superpowers/brainstorm/2433-1798046354/source-rebrand/cut.src.html`.

## Global Constraints

- Branch `rebrand`. Commit locally with the owner's git profile only, with no Claude lines. Never push: that needs the owner's yes.
- `.env` holds the **live** database. Everything that writes runs on the local test database. No change to the database structure in this plan.
- No new package. `html2canvas` is removed.
- Same addresses, `<h1>` words, titles, descriptions, canonicals, robots, sitemap and JSON-LD, except the six approved changes in the spec. All sentences stay word for word, except the small labels listed there. "500+ Community Members Across Africa" is not on that list, so it stays.
- One angle everywhere: 48 across for 59 down (a factor of 1.229). Never on data.
- Brand blue `#015afe`, pointer on it `#0049d1`. Small blue text: `#015afe` on white, `#7ba9ff` on dark.
- Text contrast at least 4.5:1, large text 3:1. Visible focus on everything, inside the shape for cut parts.
- Motion only on hover and focus. No animation library on public pages.
- Square corners. No shadow, gradient, glass or glow.
- Lint has 7 known problems (4 errors, 3 warnings) in older code. Add none.

## Review Focus

1. **The database is asleep or down when someone opens the home page.** The page still answers 200 without the articles section. (Task 4)
2. **A very long name, title or skill list**, with accents and no spaces, on the TID card, in tables and in the menus. Nothing runs outside, and the downloaded card breaks lines where the page does. (Tasks 7 and 9)
3. **A post without a cover, or with a white one.** The cut shape is still visible in light and dark. (Tasks 2 and 5)
4. **Someone who chose dark before the change.** They stay in dark, and black bands stay different enough from the dark page. (Task 2)
5. **Older posts with coloured text, custom buttons, wide tables or empty paragraphs.** They stay readable in both modes. (Task 5)

---

### Task 1: Checks that protect the site

**Files:** create `lib/checks/visible-text.ts`, `lib/checks/visible-text.test.ts`, `scripts/compare-text.mjs`; outside git `../.superpowers/testdb/` (test database kit) and `../.superpowers/rebrand/` (picture and check scripts).

**Interfaces, produces:** `visibleText(html: string): string[]` (text blocks in page order, without script, style, template and `hidden`); `missingText(before: string[], after: string[]): string[]`. `node scripts/compare-text.mjs <baseA> <baseB> [path...]` prints what is missing and what is new for each page.

- [ ] Test first: words split by inline tags join into one block; script, style and comments are skipped; `missingText` ignores order and white space and reports a sentence that lost a word.
- [ ] Write the code, then compare the live site with itself: no differences.
- [ ] Test database in a folder that Windows does not clean, with an admin, 12 posts (with and without cover, a table, a quote, a button, coloured text), 6 TID holders (one with a very long accented name), 3 jobs, comments (one hidden) and writer sessions in every state.
- [ ] Save pictures of today's pages from the test copy, to compare with later. Commit.

### Task 2: Colours, type, shapes, buttons

**Files:** `app/globals.css`, `app/layout.tsx`, `components/shared/ThemeProvider.tsx`, `components/ui/*`, remove `ScrollRevealInit.tsx` and `hooks/useScrollReveal.ts`.

**Interfaces, produces:**
- Names that stay with new values: `bg-primary, bg-secondary, bg-card, border-glass(-hover), text-primary, text-secondary, text-muted, accent-blue, accent-blue-light`.
- New: `brand`, `brand-hover`, `on-brand`, `warn`, `chart`. Gone: `cta-yellow*`, `on-cta`, `brand-navy`, `bg-brand` tint, `gradient-*`, `eyebrow`, `tid-badge`.
- Classes: `band-black`, `band-blue`; `arm` (`--arm-h`), `cut` (`--c`), `cut-media`, `slab`; `display` (wide heading), `title`, `lede`, `under`, `wrap`.
- `Button` variants: `default` (blue arm), `light` (white arm), `ink`, `outline` (underlined text), `secondary` (soft block), `ghost`, `destructive`, `link`. `cta` and `outline-glow` go.
- [ ] `defaultTheme="light"`. Archivo through `--font-archivo`.
- [ ] Look at a test page with every part in light, dark, black and blue. Commit.

### Task 3: Logo, icons and what search engines read

**Files:** `lib/brand/logo.ts` (`MARK_VIEWBOX, MARK_T, MARK_ARM, MARK_TAIL, WORD_VIEWBOX, WORD_TECH, WORD_FAMZ`), `components/brand/Logo.tsx` (`LogoMark`, `Wordmark`, `Logo`), `scripts/make-brand-images.mjs`, `public/logo.png` (512), `app/favicon.ico` (16, 32, 48), `public/apple-touch-icon.png` (180), `public/og-image.png` (1200×630), `public/email-logo.png`, `app/layout.tsx`, `app/manifest.ts`.

- [ ] `logo` added to the Organization data, `theme-color` and manifest black.
- [ ] Each file has the right size, and the icons together are under 100 KB. `compare-seo` shows only these differences. Commit.

### Task 4: Header, footer, home, 404, pop-ups

**Files:** `Navbar`, `Footer`, `app/(site)/page.tsx`, `components/sections/*`, new `components/sections/LatestPosts.tsx`, `lib/latest-posts.ts` with a test, `app/not-found.tsx`, `WhatsAppPopup`, `ComingSoonDialog`, `app/admin/actions.ts` (`revalidatePath("/")` wherever `/blog` is refreshed).

**Interfaces, produces:** `orNothing<T>(load: () => Promise<T[]>): Promise<T[]>` answers `[]` and logs when loading fails. The five posts are cached for 5 minutes.

- [ ] Test first: `orNothing` gives the rows, and gives `[]` when loading throws.
- [ ] Home is `force-dynamic`. With the database off it answers 200 without the section.
- [ ] Unused sections and `logo copy.png` are deleted. Pictures, text and SEO checks. Commit.

### Task 5: Blog and article

**Files:** blog list, article, `components/blog/*`, article styles in `globals.css`. Related posts, share, comments, loading, empty and error states. The table heading row is black, quotes are blue with a cut corner. Pictures of the test posts, checks, commit.

### Task 6: Jobs, TID Passport, About, Partners

**Files:** those pages, `components/jobs/*`, `components/partners/*`. New `components/brand/Lines.tsx` (`Lines` with heading and text rows) used by home, identity, about and partners. Checks, commit.

### Task 7: TID card, its download, claim steps

**Files:** `TIDCard.tsx`, `DownloadCardButton.tsx`, new `lib/tid/card-image.ts` with a test, TID page and loading page, claim page, `Stepper`, `PassportPreview`, `ShareButtons`.

**Interfaces, produces:** `splitAtLines(parts: { text: string; top: number; height: number }[]): number[][]` groups the letters of one word by the line they stand on; `cardImage(card: HTMLElement, scale: number): Promise<HTMLCanvasElement>` draws background, pictures and words where the page shows them. Tried on 27 December: 0.38% of the pixels differ, all at letter edges.

- [ ] Test first: one line gives one group; a word broken at a hyphen gives two; accents of a different height stay in one group.
- [ ] Card texts have no letter spacing and only widths 100% and 125%, because canvas knows just those.
- [ ] Real download compared with the page, for a short and a very long name, on a computer and a phone. Remove `html2canvas`. Commit.

### Task 8: Emails

**Files:** `components/emails/*`. Same words and links. `email-logo.png` by its full address. Rendered to HTML and looked at. Commit.

### Task 9: Admin frame, shared parts, sign-in pages

**Files:** `AdminNav`, admin layout, `AdminUI`, `ConfirmProvider`, `AuthCard`, login, forgot and reset password, `components/ui/*` as needed.

**Interfaces:** every export of `AdminUI.tsx` keeps its name and props. `StatusBadge`: draft and hidden are blue tags, warning and error are coloured words, the rest is plain text. `AuthCard` gets the blue block with the watermark. Checks, commit.

### Task 10: Dashboard

**Files:** `app/admin/(shell)/page.tsx`, new `components/admin/dashboard/TodayBand.tsx` in place of `DayBand`, new `Totals.tsx` in place of `YearBoard`, `lib/dashboard.ts` with tests.

**Interfaces, produces:** `sessionTone(sessions: DaySession[]): ("done" | "now" | "soft")[]`: the one being written or due next is `now`, finished ones are `done`, the rest are `soft`.

- [ ] Test first, for: nothing run yet, one done, one being written, all done, all missed, none planned.
- [ ] Every session state, 0 to 8 sessions, with and without a key. The month queries go. Commit.

### Task 11: Lists, analytics, settings

**Files:** posts, jobs, comments, developers, settings, analytics, `BarList`, `components/animata/*`. Every filter, menu and dialog opened and used on test data. Commit.

### Task 12: Editors and AI writer

**Files:** post editor, toolbar, preview, Humanize, cover and notes panels, job editor, the writer's tabs, `RunProgress`, `ModelPicker`. Write, format, save, publish and delete on test data. Commit.

### Task 13: Full check and rules

- [ ] Everything under "How we know it is right" in the spec, page weight included.
- [ ] No old colour or unused style is left (search).
- [ ] `CLAUDE.md`: the new design rules replace the old ones. `.env.local` and test programs are removed.
- [ ] Own review of the whole branch, said to be weaker than a second reader. Commit. Ask the owner before pushing.
