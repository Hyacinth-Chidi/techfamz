# Techfamz as a software company: design

Status: approved by the owner on 31 December 2026 as a clickable preview (version 10), with "build it". Not live.

## Why

Techfamz becomes a software company that sells software services and shows its own products. The blog and the job board
stay. TID, the developer list and the partner page go. The owner manages products and services in the admin: nothing about
them is written into the code.

## Approaches considered

1. **Services first, products as proof** (chosen): the home page speaks to clients, and the products show that the team can build.
2. Products first: better for app downloads, but clients may miss that Techfamz offers services.
3. Services only, with a small products page: simpler, but it hides the best proof.

## The site

| Page | Address | What it holds |
|---|---|---|
| Home | `/` | Hero in two voices ("Bring the idea." / "We engineer the software."), six service cards, the two featured products split by the cut, how we deliver, newest articles, call to action |
| Services | `/services` | Every service with illustration, description, what the client gets and a link to its page |
| A service | `/services/[slug]` | Illustration, who it is for, description, what we deliver, proof, the other services |
| Products | `/products` | Every product as a band with its own screens |
| A product | `/products/[slug]` | Name and what it is, screens, capabilities, facts, link |
| Start a project | `/contact` | Form: service, project, name, email or WhatsApp number, budget (optional) |
| About | `/about` | Rewritten for the company |
| Blog, Jobs | unchanged addresses | New introduction lines without TID |

- `/partners` moves permanently to `/contact`. `/identity`, `/identity/claim` and `/tid/*` answer 410 (gone) with a page that says so.
- The hero never says "Nigeria". The page title does: "Techfamz: Software Development Company in Nigeria".
- Service pages use illustrations only. Products show their real screens.
- Words: only facts the owner confirmed or that the products show. No client names, numbers or awards without proof.
- Phones: the word "Menu" becomes an icon of three slanted lines; service cards stand two by two.

## The admin

- **Products** and **Services**: add, edit, hide, move up, delete. A new one stays hidden until it is published. A service picks one of ten illustrations.
- **Enquiries**: what clients send. New, Replied, Closed, a private note, delete.
- **Posts**: ten on a page, with page numbers. Each post also shows its views of today.
- **Analytics**: views of every day, for all posts together or for one post.
- Developers & TIDs goes. The table `Developer` and its rows stay until the owner decides.

## Data

New tables: `Product`, `Service`, `Enquiry`, `PostDay` (one row for a post and a day). They are made by
`prisma/sql/2026-12-software-company.sql`, which also adds the seven services, SlimShot and Vesmo. It only adds; it changes no
existing row. It must run on the live database before the code goes live.

## Choices I made (the owner has not seen these one by one)

1. The address of a product or service is made from its name once and then stays, so links and Google keep working after a rename.
2. Pictures of SlimShot and Vesmo are files of the site (`public/products`). New pictures go to Cloudinary, like covers.
3. A new enquiry is also emailed to contact@techfamz.com, so a client does not wait until somebody opens the admin.
4. The form accepts five requests an hour from one address and has a hidden field that catches robots.
5. A day starts at midnight in Lagos. Daily views start on the day this goes live; older views only exist as totals.
6. The hero is the one place with gradients and slow lights. They stop when a visitor asks for less motion.
7. The footer loses the "Admin Portal" link. `/admin` still works.
8. Public pages remember products and services for five minutes; saving in the admin refreshes them at once.

## Not part of this

Emailing the TID holders (the text needs the owner's yes), deleting their data, client accounts, prices, online payment.
