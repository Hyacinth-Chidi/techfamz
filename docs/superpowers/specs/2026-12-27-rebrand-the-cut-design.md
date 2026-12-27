# Techfamz rebrand, "The Cut": design

Date: 27 December 2026
Status: on 27 December 2026 the owner answered "everything look good except the left side of this login". For that left side they then asked: "just put on the logo as water mark there". Nothing on the site has been built or changed.

Items marked **(my call)** were not decided by the owner. They are proposals to check.

## What it is and why

Techfamz has a new logo: a black or white T with a blue arm and tail. It replaces the light bulb. The navy and gold look of today's site was taken from the light bulb, so it no longer fits.

The owner asked for "a better premium unique ui" for the public pages and the admin, "as far as you can". They saw three directions and chose **A, The Cut**.

The idea in one sentence: the slanted cut of the logo becomes the shape of the whole site.

The look to build is the preview "Techfamz: The Cut, all pages" (superpowers preview; sources in `.superpowers/brainstorm/2433-1798046354/source-rebrand/`, outside git). It shows 20 pages plus the icons and share picture, in light and dark, on a computer and a phone. Its numbers, people, jobs and article text are examples, and it leaves out some of the site's real text. Where the preview and this document differ, this document counts.

## Goals

- Every public page and every admin page uses the new logo, colours, type and shapes. No page is left in the old look.
- Someone who sees one page recognises the next one, and would not mistake it for another site.
- Articles are at least as easy to read as today.
- Everything the site and the admin can do today still works.
- Search engines find the same addresses, headings, text and data as today, apart from the changes listed under "What needs the owner's yes".

## Not included

- New features, new pages or new wording.
- Changes to the database.
- Changes to how the AI writer works.
- A new logo. The mark in the preview is traced from the owner's 640-pixel pictures. If the designer has an SVG file, it replaces the traced one.

## What would make this a failure

- Google traffic drops because text, headings or data went missing.
- Pages load slower than today.
- The cut is used so often that pages become hard to read, or used at different angles so it looks careless.
- A button or link has no visible keyboard focus.
- Downloading a TID card gives a broken or different picture.

## Approaches

| | Idea | Trade-off |
|---|---|---|
| **A. The Cut** (chosen) | Black, white and electric blue. The logo's cut shapes buttons, pictures, menus and bands | Boldest and hardest to copy. Needs care so it stays readable |
| B. Front Page | White and news-first, articles fill the home page | Easiest to read, least unusual |
| C. Passport | Covered in blue, the TID shown as a real identity card | Strong for the TID, but promotes the smaller product |

I had suggested using C's identity card on the TID pages. The owner chose plain A, so the TID card is drawn in A's style **(my call)**.

## The look

### Colour

| Name | Light | Dark | Used for |
|---|---|---|---|
| ground | `#ffffff` | `#0c0e12` | page |
| soft | `#f3f5f9` | `#14171d` | quiet blocks, unselected steps |
| ink | `#000000` | `#ffffff` | headings, strong text |
| body | `#2a2f38` | `#cdd3dd` | text |
| mute | `#5b6472` | `#98a1b0` | dates, hints |
| line | `#dfe3ea` | `#252a33` | lines between rows |
| link | `#015afe` | `#7ba9ff` | links, categories |
| warn | `#9a5b00` | `#ffb84d` | "1 thing to check", "No credit left" |
| chart bar | `#015afe` | `#3d82ff` | charts |

The brand colours are the same in both modes: black `#000000`, white, blue `#015afe`, and `#0049d1` when the pointer is on a blue button.

- **Black bands** (header, page heroes, footer, admin menu) and **blue bands** do not change with the mode. On black: body `#c3c9d4`, mute `#98a1b0`, line `#22262e`, link `#7ba9ff`. On blue: white text, mute `#eaf1ff`, line `#4d8bff`.
- Plain blue text on black is only 3.9:1, so it is for large shapes only. Small blue text on black is `#7ba9ff`.
- Red stays for deleting and for errors. Gold and navy disappear completely.
- Tokens stay in `app/globals.css`. About 20 files also have colours written directly into them (the TID card, passport preview, WhatsApp pop-up, charts, editor toolbar and others). Those change too. Names that describe an old colour (`cta-yellow`, `on-cta`, `brand-navy`) get honest names, and every use is changed.

### Type

One family, **Archivo**, through `next/font/google` with the `wdth` axis. It replaces Inter everywhere.

- Page and section headings: width 125%, weight 800, letter spacing -0.022em, line height 1.02.
- Story and card titles: width 100% to 114%, weight 750.
- Text: width 100%, 17px, line height 1.6. Articles: 18.5px, line height 1.72.
- Sentence case. No small capital labels above headings.

The Latin file is 90 KB and Inter's is 48 KB. The new icons save far more: today `favicon.ico` and `logo.png` are 2 MB each.

### The cut

The logo's edge moves 48 across for every 59 down. Every slanted edge uses that same angle.

- **Arm:** a bar with its right end cut. Used for main buttons, the selected admin menu item, tags, and steps in a row. An arm has a fixed height, because the size of its cut depends on the height.
- **Cut corner:** a block with its lower right corner removed. Used for pictures, the TID card, quotes and other blocks whose height changes with the text.
- **Slab:** one large blue band with a slanted end, at the bottom of the home page only.
- At most one main arm button in each section. Other actions are underlined text links.
- Pictures get a 1px line in the `line` colour that follows the cut, so a white cover does not disappear on a white page.
- Covers are 16:9 everywhere, so words inside them are not cropped.
- Corners are square. No shadows, gradients, glass or glow.

`clip-path` also cuts off a normal focus ring. Cut buttons therefore draw their focus ring inside the shape, and cut links that contain a picture show it on the title.

### Light and dark

- The switch stays where it is today, in the header and in the admin.
- **Light becomes the starting mode (my call).** Today it is dark. The chosen preview has white reading areas between black and blue bands, and that contrast is what makes it look like the logo. Visitors who have used the switch keep their choice.

### Motion

As today: only on hover and focus, no entrance animation, and none when the visitor asks for reduced motion. Pictures grow by 2.5% on hover. The class-based scroll reveal (`ScrollRevealInit`, `.reveal`, `.stagger-item`) is removed. No page uses it today, and the new ones do not need it.

## Public pages

All real sentences stay word for word, including those the preview shortens. Headings keep their level and wording.

- **Header:** black in both modes. Logo and lettering, the same five links, the switch, and "Claim Your TID" as an arm. On a phone the menu opens as today.
- **Footer:** black. The same links and texts, then the word Techfamz across the full width, cut off by the bottom edge. The big word is a picture hidden from screen readers.
- **Home:**
  1. Black hero. The heading is on the left. On the right is the giant mark, whose blue arm is the link "Claim Your Developer TID". Its text is real text in the page. On a phone the arm says "Claim Your TID" and is at least 40px high.
  2. New: "Latest from the Journal", the five newest published articles.
  3. Blue band with the TID text and a sample card.
  4. "From Community to Technology Infrastructure" as four rows.
  5. Black band with the three mission lines, each one step further right along the cut.
  6. Blue slab with "The Next Era of African Tech Begins With You."
- **Blog:** black hero with the categories as a row of links. The newest article large, then a three-column grid. Loading, error and empty states get the new look.
- **Article:** a 760px column. Breadcrumb, heading, excerpt, date and reading time, share links, cover, text, comments, then "More in …" on a soft band. Tables have a black heading row and still scroll sideways on a phone. Quotes sit in a blue block with a cut corner. The Tiptap editor and its preview use the same article style. Coloured text and custom buttons already in posts keep working in the editor.
- **Jobs:** black hero, then one row for each job. One job: a facts row (place, type, salary, date), the description and the apply button.
- **TID Passport:** blue hero with a sample card, then six rows.
- **Claim a TID:** the same four steps, checks and messages. The steps are arms. The card beside the form shows what has been typed so far. It has no number or QR code until the TID exists.
- **A TID holder's page:** blue, with the card as the main thing and the download and share actions beside it. The notes for a new and an existing TID stay.
- **About:** "The Road So Far" becomes three black arms, one for each year, that grow in length. All five events stay in the same ordered list.
- **Partners:** black hero, four rows of reasons, then the four steps as arms in a row, then "Ready to Partner?".
- **404, WhatsApp pop-up, "coming soon" dialog, apply dialogs:** new look, same behaviour. The WhatsApp pop-up still never opens by itself.

### The TID card

Black, with a cut corner, the mark, QR code, name, TID number, role, country, member date and skills. The name stays the page's `<h1>`.

The card keeps its texts "Techfamz Verified Passport", "Verified" and "Scan the QR code to verify".

The card is also downloaded as a PNG with `html2canvas` 1.4.1. That library does not support `clip-path` or font width, so a card built only with those would download with a square corner and a narrow name. The downloaded picture must match the card on the page, with a transparent corner. How to do that is left to the builder. If `html2canvas` cannot, drawing the card as one SVG and saving that through a canvas needs no library at all. The work is not finished until a real download has been compared with the page.

### Emails

The password reset and TID welcome emails get the new colours and a small PNG of the logo. Their wording and links do not change. Email programs ignore web fonts and cuts, so they use system fonts and straight edges.

## Admin

- **Frame:** a black menu, 232px wide, with the same items and groups. The selected item is a blue arm. The counts beside Posts, Comments and Jobs stay. On a phone it is a black bar with a menu.
- **Shared parts** (`AdminUI.tsx`: page header, panels, badges, empty states, filters, tables, form fields) get the new look first, so most pages follow from them. Panels lose their boxes: headings, lines and space separate things.
- **Tags:** a blue tag means "this needs you", for example a draft or a hidden comment. "Published" is plain text, because nearly everything is published.
- **Dashboard:**
  - The headline keeps today's wording from `lib/dashboard.ts`, for example "2 drafts are waiting for you". The preview shows another sentence as an example.
  - Today's writing sessions are arms in a row instead of the curve. Done is ink, the next one is blue, and the rest are soft. Failed, skipped and missed sessions say so in words, with the warning colour.
  - The owner can choose any number of sessions, so more than four wrap onto a second row.
  - Notes such as "add a key" or "the writer is paused" stay, and what they say is still decided in `lib/dashboard.ts`.
  - Drafts, most read, newest TID holders and latest comments stay.
  - The five totals become a list of large numbers, with today's small hints such as "1 hidden". The small 12-month charts leave the dashboard, because Analytics has the monthly charts **(my call)**.
- **Posts, Jobs, Comments, Developers:** the same search, filters, menus and dialogs, in the new table style. On a phone the less important columns are hidden, as today.
- **Analytics:** the same periods, numbers and charts, in one blue. Charts keep square, honest bars. The cut is never used on data.
- **AI Writer:** the same five tabs. Progress is a row of arms.
- **Post and job editors:** the same tools and panels. The toolbar is one quiet strip with ink for the active tool.
- **Settings, login, forgot and reset password:** new look. The login page has a blue block with a cut lower right corner on the left, holding only the whole logo mark as a watermark: white at 16% opacity, centred, never cropped, 76% of the block wide and at most 620px (the owner's choice; blue instead of black is my call, because on black the watermark disappears in dark mode). It is decoration, so screen readers skip it. At 900px and below the block goes away and the small full logo sits above the form. The forgot and reset password pages look the same.

## Search engines

Unchanged: addresses, titles, descriptions, canonical links, robots, sitemap, the article and job data, Google Analytics, the verification code, IndexNow, one `<h1>` for each page with the same words, and all text in the page's HTML.

The home page reads the articles from the database, so it must be made on each request, like `/blog`. The Nixpacks build has no database. A home page made at build time would have an empty list, or stop the build. If the articles cannot be loaded, the section is left out and the rest of the page still works.

### What needs the owner's yes

The owner's first ground rule is that nothing in the SEO setup changes without approval. This design changes six things:

1. **Icons and share picture.** `favicon.ico`, `logo.png` and `og-image.png` keep their addresses and get the new logo at sensible sizes.
2. **Phone icon.** The site points iPhones to `/apple-touch-icon.png`, but that file has never existed (404). It gets made.
3. **Browser colour.** `theme-color` and the manifest change from `#060b18` to black.
4. **The logo in Google's data.** The Organization data has no logo today. Adding `/logo.png` tells Google which logo is ours.
5. **Latest articles on the home page.** This adds one section with links to five articles.
6. **Small labels above headings.** These are removed, because they are part of the old look: The Ecosystem Shift, Our Mission, The Techfamz Identity, Join the Movement, About Techfamz, The Vision, Our Journey, Legal & Structural Foundation, For Companies & Partners, Partnership Benefits, Process, Techfamz Identity, What TID Enables, Opportunities, Ecosystem Insights, Developer Registry. In articles, the category label above the heading goes too, and the category stays in the breadcrumb. With them go the numbers 01 to 04 on the home page and three decorative lines on a TID holder's page: "Techfamz Registry // Public Record", "Africa Talent Registry" and "Share Protocol". Those TID pages are not in the sitemap.

## How we know it is right

- `scripts/compare-seo.mjs` against the live site shows only the approved differences.
- The visible text of every public page is compared with the live site: nothing missing except the small texts listed under point 6, nothing added except the article section.
- Every page is looked at in light and dark, at 320, 390, 820, 1360 and 1920 pixels wide, with nothing running off the side.
- Text contrast is at least 4.5:1, or 3:1 for large text.
- Every page can be used with only the keyboard, with a visible focus.
- Page weight and largest-picture time on home, blog and one article are no worse than the live site, measured the same way.
- A real TID card download matches the page.
- In the admin, on test data: sign in, write, save, publish, upload a picture, delete with its warning, filter, and every dialog.
- `npm test`, type check and `npm run build` pass. Lint has no new problems. `npm audit` stays at 0.

## Order of work

1. Colours, type, logo, cut shapes, buttons and icons.
2. Header, footer and the public pages.
3. TID card, claim steps and emails.
4. Admin frame and shared parts, then each admin page.
5. The full check above, then `CLAUDE.md` gets the new design rules in place of the old ones.

It is built on its own branch (`rebrand`) and goes live in one step, so visitors never see half of each look. Pushing it needs the owner's yes.

## Left to the builder

Class names, file layout, how the cut is written in CSS as long as the angle is right, how the card PNG is made, the exact icon sizes, and whether unused old sections (`TIDSection`, `PartnersSection`, `LegalSection`, `VisionSection`) and the unused `public/logo copy.png` are deleted. They are not used anywhere, so deleting them changes nothing a visitor sees.
