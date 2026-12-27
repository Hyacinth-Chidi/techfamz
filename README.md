# Techfamz: Engineering the Future of African Technology

The public website and admin of **Techfamz Limited**, a technology ecosystem for developers, engineers and companies across Africa: [www.techfamz.com](https://www.techfamz.com).

## What it does

- **Public site:** the front page, about and partners pages.
- **Journal:** a blog with categories, comments and share links.
- **Tech jobs:** a job board.
- **TID (Techfamz Identity):** developers claim an ID and get a public card with a QR code, which they can download as a picture.
- **Admin:** posts, comments, jobs, developers, analytics, and an AI writer that saves drafts for review.

## Built with

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Prisma 7 on Postgres (Neon), NextAuth, Tiptap, Cloudinary and Resend. Font: Archivo (licence in `app/fonts/OFL.txt`).

## Run it

You need Node 22.12 or newer and a `.env` file. `CLAUDE.md` lists the settings.

```bash
npm install
npm run dev      # http://localhost:3000
npm test
npm run build
npm start
```

`nixpacks.toml` builds the site on a server that uses Nixpacks, such as Dokploy or Coolify.

## Where things are

```
app/(site)/        public pages
app/admin/         login and the admin
app/api/           endpoints
components/        parts of the pages (brand/ has the logo, ui/ the buttons and fields)
lib/               logic, with its tests beside it
prisma/            database schema
scripts/           checks for packages, SEO and text, and the icon maker
docs/superpowers/  designs and build plans
```

`CLAUDE.md` explains the code, the SEO rules and the design rules ("The Cut").

## License

© 2024 Techfamz Limited. All rights reserved.
