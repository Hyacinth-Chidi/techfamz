-- Techfamz as a software company: four new tables and what they start with.
-- It only adds. No existing table or row is changed. Everything happens together or not at all, so a second run
-- stops at the first line and changes nothing.
-- Run it on the live database BEFORE the code that uses it goes live.

BEGIN;

-- CreateTable
CREATE TABLE "PostDay" (
    "postId" TEXT NOT NULL,
    "day" DATE NOT NULL,
    "views" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "PostDay_pkey" PRIMARY KEY ("postId","day")
);

-- CreateTable
CREATE TABLE "Service" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "line" TEXT NOT NULL,
    "audience" TEXT NOT NULL DEFAULT '',
    "about" TEXT NOT NULL DEFAULT '',
    "delivers" TEXT NOT NULL DEFAULT '',
    "proof" TEXT NOT NULL DEFAULT '',
    "art" TEXT NOT NULL DEFAULT 'custom',
    "status" TEXT NOT NULL DEFAULT 'hidden',
    "position" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Service_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Product" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "title" TEXT NOT NULL DEFAULT '',
    "kind" TEXT NOT NULL DEFAULT 'Web application',
    "line" TEXT NOT NULL DEFAULT '',
    "about" TEXT NOT NULL DEFAULT '',
    "features" TEXT NOT NULL DEFAULT '',
    "facts" TEXT NOT NULL DEFAULT '',
    "url" TEXT NOT NULL DEFAULT '',
    "linkText" TEXT NOT NULL DEFAULT '',
    "icon" TEXT NOT NULL DEFAULT '',
    "pictures" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "shape" TEXT NOT NULL DEFAULT 'wide',
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "status" TEXT NOT NULL DEFAULT 'hidden',
    "position" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Enquiry" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "contact" TEXT NOT NULL,
    "service" TEXT NOT NULL DEFAULT '',
    "message" TEXT NOT NULL,
    "budget" TEXT NOT NULL DEFAULT '',
    "status" TEXT NOT NULL DEFAULT 'new',
    "note" TEXT NOT NULL DEFAULT '',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Enquiry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "PostDay_day_idx" ON "PostDay"("day");

-- CreateIndex
CREATE UNIQUE INDEX "Service_slug_key" ON "Service"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Product_slug_key" ON "Product"("slug");

-- CreateIndex
CREATE INDEX "Enquiry_status_createdAt_idx" ON "Enquiry"("status", "createdAt");

-- AddForeignKey
ALTER TABLE "PostDay" ADD CONSTRAINT "PostDay_postId_fkey" FOREIGN KEY ("postId") REFERENCES "Post"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- The seven services
INSERT INTO "Service" ("id", "slug", "name", "line", "audience", "about", "delivers", "proof", "art", "status", "position", "updatedAt") VALUES
    ('service-custom',
     'custom-software-development',
     'Custom software development',
     'Purpose-built systems that bring your operations together, cut manual work and show you how the business is performing.',
     'When spreadsheets and paper can no longer keep up with the business.',
     'We study how your teams work, then engineer one system around them: inventory, sales, approvals, staff records, branches and reporting. Your data sits in one place, and every department works from the same numbers.',
     E'Workflows designed around your operations: Screens and approvals follow the way your teams already work, so people pick it up quickly.\nControlled access for every role and branch: Each person sees and changes only what their job requires.\nLive dashboards and management reports: Sales, stock and performance as they happen, ready to export.',
     'The platform behind techfamz.com',
     'custom',
     'live',
     1, CURRENT_TIMESTAMP)
ON CONFLICT DO NOTHING;

INSERT INTO "Service" ("id", "slug", "name", "line", "audience", "about", "delivers", "proof", "art", "status", "position", "updatedAt") VALUES
    ('service-web',
     'website-development',
     'Website design and development',
     'Fast, secure websites and online stores that present your brand with authority and turn visitors into customers.',
     'When your online presence no longer reflects the quality of your work.',
     'Your website is often the first meeting with a customer. We create company websites, landing pages and online stores that load quickly, read clearly on every phone and are easy for Google to understand.',
     E'Brand-led interface design: A layout drawn for your company, not a template shared with others.\nContent your own team can manage: Update pages, products and articles from a simple admin area.\nTechnical SEO built in from launch: Page titles, structured data, a sitemap and fast loading are part of the build.',
     'techfamz.com',
     'web',
     'live',
     2, CURRENT_TIMESTAMP)
ON CONFLICT DO NOTHING;

INSERT INTO "Service" ("id", "slug", "name", "line", "audience", "about", "delivers", "proof", "art", "status", "position", "updatedAt") VALUES
    ('service-webapp',
     'web-application-development',
     'Web application development',
     'Portals, marketplaces, dashboards and SaaS platforms with secure accounts and a complete back office.',
     'When your service needs to live online and scale with demand.',
     'When a website needs accounts, data and transactions, it becomes a web application. We engineer customer portals, marketplaces, booking systems, dashboards and SaaS platforms that run in any browser.',
     E'Architecture ready for growth: New features, users and regions can be added without starting again.\nSecure authentication and user roles: Protected sign-in, clear permissions and a record of important actions.\nAdministration tools for your team: Manage users, content, orders and support from one back office.',
     'Vesmo',
     'webapp',
     'live',
     3, CURRENT_TIMESTAMP)
ON CONFLICT DO NOTHING;

INSERT INTO "Service" ("id", "slug", "name", "line", "audience", "about", "delivers", "proof", "art", "status", "position", "updatedAt") VALUES
    ('service-mobile',
     'mobile-app-development',
     'Mobile app development',
     'Android and iOS applications, taken from product design and engineering through to store release.',
     'When your customers expect you on their phones.',
     'We take Android and iPhone applications from first concept to the app stores. That covers product design, engineering, testing, store listings and the updates that follow.',
     E'Interfaces designed for everyday use: Clear screens, quick actions and text people can read outdoors.\nTested on the phones your customers use: Performance is checked on affordable devices and slow connections.\nStore submission and release management: We prepare the listing, handle the review and manage each new version.',
     'SlimShot, on Google Play',
     'mobile',
     'live',
     4, CURRENT_TIMESTAMP)
ON CONFLICT DO NOTHING;

INSERT INTO "Service" ("id", "slug", "name", "line", "audience", "about", "delivers", "proof", "art", "status", "position", "updatedAt") VALUES
    ('service-ai',
     'ai-and-automation',
     'AI and automation',
     'Intelligent assistants, document processing and automated workflows that remove repetitive work and speed up decisions.',
     'When skilled people spend their day on routine tasks.',
     'We add AI where it saves real time: answering customer questions, reading invoices and forms, summarising documents, and moving information between systems without retyping.',
     E'Assistants trained on your own documents: Answers come from your policies, products and records.\nText, speech and image processing: Transcription, captions, data extraction and classification.\nHuman review wherever accuracy matters: Your team approves important results before they are used.',
     'SlimShot''s captions and AI voice',
     'ai',
     'live',
     5, CURRENT_TIMESTAMP)
ON CONFLICT DO NOTHING;

INSERT INTO "Service" ("id", "slug", "name", "line", "audience", "about", "delivers", "proof", "art", "status", "position", "updatedAt") VALUES
    ('service-pay',
     'payments-and-integrations',
     'Payments and integrations',
     'Card, bank transfer and mobile money payments, with secure connections between the platforms you already use.',
     'When your systems need to work as one.',
     'We connect your product to the payment methods your customers already use, and link it to your accounting, messaging and delivery tools. Money, orders and records stay in step.',
     E'Payment, wallet and subscription flows: Checkout, top-ups and recurring billing in local currencies.\nAutomated refunds and reconciliation: Failed and duplicate payments are flagged, and your records match the bank.\nAPIs that connect old and new systems: Data moves between platforms without manual entry.',
     'Vesmo''s wallet and automatic refunds',
     'pay',
     'live',
     6, CURRENT_TIMESTAMP)
ON CONFLICT DO NOTHING;

INSERT INTO "Service" ("id", "slug", "name", "line", "audience", "about", "delivers", "proof", "art", "status", "position", "updatedAt") VALUES
    ('service-care',
     'cloud-hosting-and-support',
     'Cloud hosting and support',
     'Managed hosting, monitoring, security updates and continuous improvement, for software we built or software you inherited.',
     'When downtime is not an option.',
     'Software needs attention long after launch. We host it, monitor it, secure it and improve it, whether we built it or another team did.',
     E'Managed hosting and backups: Cloud or private servers, set up, monitored and backed up.\nSecurity updates and issue resolution: Components stay current, and faults are traced and fixed.\nPlanned improvements after launch: A regular cycle of small releases, agreed with you.',
     'We operate our own products every day',
     'care',
     'live',
     7, CURRENT_TIMESTAMP)
ON CONFLICT DO NOTHING;

-- The two products. Their pictures are files of the site, in public/products.
INSERT INTO "Product" ("id", "slug", "name", "title", "kind", "line", "about", "features", "facts", "url", "linkText", "icon", "pictures", "shape", "featured", "status", "position", "updatedAt") VALUES
    ('product-slimshot',
     'slimshot',
     'SlimShot',
     'AI Video Editor',
     'Mobile app',
     'AI video editor for your phone',
     'A complete AI video studio for mobile creators. SlimShot edits footage to the beat, captions every word and keeps the full timeline under the creator''s control.',
     E'AI captions: Speech becomes captions, timed to every word, in 19 languages and 53 styles.\nAuto edit: Choose up to 30 clips and a song. The cuts land on the beat.\nAI voice: Type a script, choose a voice and hear it spoken.\nRemove background: Works on photos, and on videos with people in them.\nExport: SD, HD or 4K on phones that support it, with a WhatsApp Status mode.',
     E'Works on: Android\nPrice: Free, with ads\nAI captions and voice: Use credits. Watch a short ad or invite a friend to get them',
     'https://play.google.com/store/apps/details?id=com.techfamz.slimshotai',
     'Get it on Google Play',
     '/products/slimshot-icon.webp',
     ARRAY['/products/slimshot-edit.webp', '/products/slimshot-home.webp', '/products/slimshot-templates.webp', '/products/slimshot-captions.webp']::TEXT[],
     'phone',
     true,
     'live',
     1, CURRENT_TIMESTAMP)
ON CONFLICT DO NOTHING;

INSERT INTO "Product" ("id", "slug", "name", "title", "kind", "line", "about", "features", "facts", "url", "linkText", "icon", "pictures", "shape", "featured", "status", "position", "updatedAt") VALUES
    ('product-vesmo',
     'vesmo',
     'Vesmo',
     'Virtual Numbers for SMS Codes',
     'Web application',
     'Virtual numbers for SMS codes',
     'Private virtual numbers for online verification in more than 110 countries, with local payment options and automatic credit refunds.',
     E'Prices first: You see the price for every country before you pay.\nYour own currency: Top up once with card, bank transfer or mobile money.\nNo code, no charge: If no code comes before the number expires, your credits come back by themselves.',
     E'Works on: Any browser. Coming soon on Google Play\nCountries: More than 110\nPay with: Card, bank transfer or mobile money',
     'https://vesmo.techfamz.com',
     'Open Vesmo',
     '/products/vesmo-icon.webp',
     ARRAY['/products/vesmo-numbers.webp', '/products/vesmo-start.webp', '/products/vesmo-home.webp', '/products/vesmo-countries.webp']::TEXT[],
     'phone',
     true,
     'live',
     2, CURRENT_TIMESTAMP)
ON CONFLICT DO NOTHING;

COMMIT;
