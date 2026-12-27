# Rebrand "The Cut" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking. The owner chose native building without subagents, and on 27 December 2026 said "desing approved start building", so it is built without waiting for a plan review.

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

- [x] Test first: words split by inline tags join into one block; script, style and comments are skipped; `missingText` ignores order and white space and reports a sentence that lost a word.
- [x] Write the code, then compare the live site with itself: no differences.
- [x] Test database in a folder that Windows does not clean, with an admin, 12 posts (with and without cover, a table, a quote, a button, coloured text), 6 TID holders (one with a very long accented name), 3 jobs, comments (one hidden) and writer sessions in every state.
- [x] Save pictures of today's pages from the test copy, to compare with later. Commit.

### Task 2: Colours, type, shapes, buttons

**Files:** `app/globals.css`, `app/layout.tsx`, `components/shared/ThemeProvider.tsx`, `components/ui/*`, remove `ScrollRevealInit.tsx` and `hooks/useScrollReveal.ts`.

**Interfaces, produces:**
- Names that stay with new values: `bg-primary, bg-secondary, bg-card, border-glass(-hover), text-primary, text-secondary, text-muted, accent-blue, accent-blue-light`.
- New: `brand`, `brand-hover`, `on-brand`, `warn`, `chart`. Gone: `cta-yellow*`, `on-cta`, `brand-navy`, `bg-brand` tint, `gradient-*`, `eyebrow`, `tid-badge`.
- Classes: `band-black`, `band-blue`; `arm` (`--arm-h`), `cut` (`--c`), `cut-media`, `slab`; `display` (wide heading), `title`, `lede`, `under`, `wrap`.
- `Button` variants: `default` (blue arm), `light` (white arm), `ink`, `outline` (underlined text), `secondary` (soft block), `ghost`, `destructive`, `link`. `cta` and `outline-glow` go.
- [x] `defaultTheme="light"`. Archivo through `--font-archivo`.
- [x] Look at a test page with every part in light, dark, black and blue. Commit.

### Task 3: Logo, icons and what search engines read

**Files:** `lib/brand/logo.ts` (`MARK_VIEWBOX, MARK_T, MARK_ARM, MARK_TAIL, WORD_VIEWBOX, WORD_TECH, WORD_FAMZ`), `components/brand/Logo.tsx` (`LogoMark`, `Wordmark`, `Logo`), `scripts/make-brand-images.mjs`, `public/logo.png` (512), `app/favicon.ico` (16, 32, 48), `public/apple-touch-icon.png` (180), `public/og-image.png` (1200×630), `public/email-logo.png`, `app/layout.tsx`, `app/manifest.ts`.

- [x] `logo` added to the Organization data, `theme-color` and manifest black.
- [x] Each file has the right size, and the icons together are under 100 KB. `compare-seo` shows only these differences. Commit.

### Task 4: Header, footer, home, 404, pop-ups

**Files:** `Navbar`, `Footer`, `app/(site)/page.tsx`, `components/sections/*`, new `components/sections/LatestPosts.tsx`, `lib/latest-posts.ts` with a test, `app/not-found.tsx`, `WhatsAppPopup`, `ComingSoonDialog`, `app/admin/actions.ts` (`revalidatePath("/")` wherever `/blog` is refreshed).

**Interfaces, produces:** `orNothing<T>(load: () => Promise<T[]>): Promise<T[]>` answers `[]` and logs when loading fails. The five posts are cached for 5 minutes.

- [x] Test first: `orNothing` gives the rows, and gives `[]` when loading throws.
- [x] Home is `force-dynamic`. With the database off it answers 200 without the section.
- [x] Unused sections and `logo copy.png` are deleted. Pictures, text and SEO checks. Commit.

### Task 5: Blog and article

**Files:** blog list, article, `components/blog/*`, article styles in `globals.css`. Related posts, share, comments, loading, empty and error states. The table heading row is black, quotes are blue with a cut corner. Pictures of the test posts, checks, commit.

### Task 6: Jobs, TID Passport, About, Partners

**Files:** those pages, `components/jobs/*`, `components/partners/*`. New `components/brand/Lines.tsx` (`Lines` with heading and text rows) used by home, identity, about and partners. Checks, commit.

### Task 7: TID card, its download, claim steps

**Files:** `TIDCard.tsx`, `DownloadCardButton.tsx`, new `lib/tid/card-image.ts` with a test, TID page and loading page, claim page, `Stepper`, `PassportPreview`, `ShareButtons`.

**Interfaces, produces:** `splitAtLines(parts: { text: string; top: number; height: number }[]): number[][]` groups the letters of one word by the line they stand on; `cardImage(card: HTMLElement, scale: number): Promise<HTMLCanvasElement>` draws background, pictures and words where the page shows them. Tried on 27 December: 0.38% of the pixels differ, all at letter edges.

- [x] Test first: one line gives one group; a word broken at a hyphen gives two; accents of a different height stay in one group.
- [x] Card texts have no letter spacing and only widths 100% and 125%, because canvas knows just those.
- [x] Real download compared with the page, for a short and a very long name, on a computer and a phone. Remove `html2canvas`. Commit.

### Task 8: Emails

**Files:** `components/emails/*`. Same words and links. `email-logo.png` by its full address. Rendered to HTML and looked at. Commit.

### Task 9: Admin frame, shared parts, sign-in pages

**Files:** `AdminNav`, admin layout, `AdminUI`, `ConfirmProvider`, `AuthCard`, login, forgot and reset password, `components/ui/*` as needed.

**Interfaces:** every export of `AdminUI.tsx` keeps its name and props. `StatusBadge`: draft and hidden are blue tags, warning and error are coloured words, the rest is plain text. `AuthCard` gets the blue block with the watermark. Checks, commit.

### Task 10: Dashboard

**Files:** `app/admin/(shell)/page.tsx`, new `components/admin/dashboard/TodayBand.tsx` in place of `DayBand`, new `Totals.tsx` in place of `YearBoard`, `lib/dashboard.ts` with tests.

**Interfaces, produces:** `sessionTone(sessions: DaySession[]): ("done" | "now" | "soft")[]`: the one being written or due next is `now`, finished ones are `done`, the rest are `soft`.

- [x] Test first, for: nothing run yet, one done, one being written, all done, all missed, none planned.
- [x] Every session state, 0 to 8 sessions, with and without a key. The month queries go. Commit.

### Task 11: Lists, analytics, settings

**Files:** posts, jobs, comments, developers, settings, analytics, `BarList`, `components/animata/*`. Every filter, menu and dialog opened and used on test data. Commit.

### Task 12: Editors and AI writer

**Files:** post editor, toolbar, preview, Humanize, cover and notes panels, job editor, the writer's tabs, `RunProgress`, `ModelPicker`. Write, format, save, publish and delete on test data. Commit.

### Task 13: Full check and rules

- [x] Everything under "How we know it is right" in the spec, page weight included.
- [x] No old colour or unused style is left (search).
- [x] `CLAUDE.md`: the new design rules replace the old ones. `.env.local` and test programs are removed.
- [x] Own review of the whole branch, said to be weaker than a second reader. Commit. Ask the owner before pushing.

## Decisions made while building

Every choice the design did not settle, why it was made, and what changes if it was the wrong one.

- no plan review by the owner before building — they said to start — if wrong: the plan document is theirs to read any time, nothing is live.
- Task 1: test posts are the 30 public ones from the live site, not 12 invented — text can then be compared with the live site directly — if wrong: nothing, they are public.
- Task 2: every Tailwind radius and shadow token is 0/none, so all rounded-* and shadow-* classes are flat — the spec wants square corners everywhere and this cannot miss a page — if wrong: rounded-* does nothing until the tokens change; rounded-full still works.
- Task 3: og-image.png is made outside the repo (../.superpowers/rebrand/og.mjs, needs Chrome) — no new tool in the project — if wrong: remake by hand.
- Task 4: "Empowering minds. Engineering solutions. Shaping the continent." moved from the home page's last block to the footer of every page, and the footer has a "Follow" column with X, LinkedIn, GitHub, email — as in the approved preview, although the design says "same links and texts" — if wrong: move two lines back.
- Task 4: header stays visible while scrolling (sticky), as today — preview had it fixed at the top of the page only — if wrong: one class.
- Task 5: categories are links to /blog?category=... instead of buttons — the design says "a row of links" — the pages keep their canonical /blog — if wrong: back to buttons.
- Task 6: the rows component is components/shared/FactRows.tsx, not components/brand/Lines.tsx — it is about content, not the logo — no cost.
- Task 6: rows in the job list have no "See job" button of their own (the preview showed one) — the design allows one main button in a section, and the whole row is a link — if wrong: add a button to the row.
- Task 6: partner steps are arms with only the number and the name; the sentence stands below each arm — the full sentence does not fit inside a slanted arm — if wrong: shorter sentences.
- Task 7: the card says "Status: Verified" as a fact instead of a badge, and the skills are a line of text — the approved picture shows them that way — no cost.
- Task 7: the download is at least 1200 px wide, also on a phone (before: 2x the screen, 700 px) — sharper when shared — a slightly bigger file (about 300 KB).
- Task 7: added a message when the download fails (before: only in the console) — the visitor saw nothing — no cost.
- Task 7: app/(site)/not-found.tsx is new, because the 404 page showed the logo twice inside the site — same words, title and robots as before.
- Task 7: the preview card on the claim page is dark grey in dark mode, not black — black on almost black hid its shape — no cost.
- Task 8: the small words "Admin" and "Developer Identity" beside the logo in the emails are gone, like the labels on the pages — if wrong: put them back in EmailFrame.
- Task 9: the login heading is "Sign in" without the old line "Manage posts, jobs, comments and TIDs." — that is the approved picture — no cost.
- Task 9: the menu has no icons and no small group titles; the groups are kept by space and by name for screen readers — the approved picture — if wrong: put the titles back in NavLinks.
- Task 9: EmptyState lost its icon prop (15 places) — no icons above titles in the new look — no cost.
- Task 10: four sessions in a row need a 1024px wide space, or their times are cut; below that they stand under each other — the plan gave no width — if wrong: change FOUR in TodayBand.tsx.
- Task 10: "Post views" moved from Most read into the totals, as in the approved picture — no cost.
- Task 11: Analytics uses the shared underlined tabs; the sliding tabs, count-up numbers and bar growth are gone, and with them the package "motion" — one look for all filters, less to load — if wrong: restore from git.
- Task 11: developers' skills are text ("React, CSS and 4 more") instead of small boxes; on phones and tablets skills, country and registered are hidden (they are in Edit) — the design asks for fewer columns — if wrong: change the hidden classes.
- Task 11: posts in the list show their picture on wide screens, as in the approved picture — no cost.
- Task 12: the editors show no "Edit post"/"New post" heading; it is a hidden h1 and the title is the large field — approved picture — costs nothing.
- Task 12: progress shows three arms (before, now, next) with "step 4 of 7", not seven — approved picture, seven do not fit — the full list is not visible at once.
- Task 12: the preview shows no date — publishing decides it, the old one had none — costs nothing.
- Task 12: new buttons in articles start blue and square (were #3b82f6, radius 8) — the brand — old articles keep their own look.
- Task 12: words changed: "Generate with AI" to "Write it with AI", "Replace" to "Change picture", "Cover image" to "Cover picture", the daily switch says "Daily articles on/off" — plainer — the owner has to get used to them.
- Task 12: History hides Voice and Model below 1280 and Cost below 1024 — no sideways scrolling — those need a wider screen.
- Task 12: pop-up messages are black or white, red only for errors; a switch that is on is black, blue stays for "needs you" and main actions — design rule — costs nothing.
- Task 13: pages stay heavier than live (fonts +2 to +17 KB; front page about +150 KB, of which 74 KB are the five approved article pictures and 24 KB is the browser fetching the next pages early) — the main content appears sooner on every measured page (home 1.8 s against 2.2 s after the first byte, blog 2.0/2.8, article 1.7/2.5, identity 1.2/1.3, about 1.2/1.6; one emulated slow phone, new version on this PC) — costs a little more data for visitors.
- Task 13: article headings are weight 800 (picture: 750) — only named weights come as small files — barely visible.
- Task 13: the text area in both editors shows its focus as a blue line under the tool strip, not as a box around the text — the strip stays in view while scrolling — costs nothing.
- Task 13: focus style now applies to every element (was a list) — code blocks that scroll can get the focus too — costs nothing.

## Found, not fixed

- A custom button in an article turns into a plain link when the article is opened again in the editor, and saving then loses the button. This is older than the rebrand (`components/editor/CustomButtonExtension.ts`).
- The live article `replace-your-paid-software-with-this-9-free-github-repos` has one picture whose address points to a file on the author's computer, so visitors cannot see it.
- Not tested: uploading a picture, the AI calls, a brand-new TID claim and the CSV export.
