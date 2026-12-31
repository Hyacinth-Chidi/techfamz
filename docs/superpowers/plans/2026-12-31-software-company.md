# Software Company Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. The owner allows no subagents, reviews included.

**Goal:** Turn www.techfamz.com into the site of a software company with services and products that the owner manages in the admin, and add paging and daily views for posts.

**Architecture:** Products, services, enquiries and daily views are Prisma models read through small modules in `lib/catalog` and `lib/views`. Rules (what may be saved, how lists are ordered, paged and counted) are plain functions with tests. Pages stay server components; only forms and lists in the admin run in the browser.

**Tech Stack:** what the project has. One package less (`qrcode.react`), no new ones. One more font cut (Bodoni Moda italic, OFL).

**Spec:** `docs/superpowers/specs/2026-12-31-software-company-design.md`. The words and layout come from the approved preview (`.superpowers/brainstorm/2433-1798046354/source-studio/v3`, outside git).

## Global Constraints

- The live database is not touched. Test data only (`.env.local`), through `scripts/require-test-db.mjs`.
- Commits carry only the owner's name. Nothing is pushed without the owner's yes.
- "The Cut" rules in `CLAUDE.md` hold; both themes, 320 to 1920 wide, keyboard, reduced motion.
- No "Nigeria" in the hero. No invented facts.

## Review Focus

1. A product or service with empty fields (no pictures, no link, no icon) must still give a tidy page.
2. No products or no services at all: home, footer, sitemap and form still work.
3. The database is down: public pages open, the form says what to do and loses nothing that was typed.
4. A renamed, hidden or deleted item: old address keeps working, or answers 404; hidden ones never show in lists, sitemap or footer.
5. Text with quotes, `<`, emoji or very long words, in every new field.

## Tasks

- [ ] **1. Database.** `prisma/schema.prisma` + `prisma/sql/2026-12-software-company.sql` (tables, starting data). Proof: applied twice on the test database without error, `prisma migrate diff` finds no difference for the new tables, 7 services and 2 products.
- [ ] **2. Paging and daily views.** `lib/paging.ts` (`pageOf(items, page, size)`, `pageNumbers(page, pages)`), `lib/daily-views.ts` (`lastDays(now, zone, count)`, `viewsByDay(rows, days, postId?)`), `Pager` in `AdminUI.tsx`, `app/api/views/route.ts`, Posts list, Analytics, dashboard. Proof: tests first; two views on two days give two rows, `updatedAt` unchanged.
- [ ] **3. Catalogue rules.** `lib/catalog/{text,art,input,order,enquiry}.ts`. Proof: tests first.
- [ ] **4. Admin.** Products, Services, Enquiries, menu, dashboard, settings. Proof: add, edit, hide, move, delete in a browser on the test copy.
- [ ] **5. Public pages.** Hero, home, services, products, contact, about, header, footer, blog and jobs words. Proof: pictures at 320, 390, 820, 1360, 1920 in both themes; no sideways overflow, contrast, one h1.
- [ ] **6. What goes.** TID, developers, partners: pages, routes, components, package. Redirect and 410. Proof: `/partners` 308, `/tid/x` 410, no word left.
- [ ] **7. Search engines.** Titles, descriptions, structured data, sitemap, manifest, share picture. Proof: `compare-seo.mjs` shows only intended differences; blog posts unchanged.
- [ ] **8. Finish.** `CLAUDE.md`, all checks, self-review of the whole branch, a copy the owner can try.
