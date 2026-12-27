# AI blog writer: design

Date: 23 December 2026
Status: approved by the owner on 23 December 2026. Not built yet.

Items marked **(my call)** were not decided by the owner. They are proposals to check.

## What it is and why

A writer built into the Techfamz admin. Three times a day it finds a current story, researches it from several sources, writes one full article, and saves it as a draft. The owner opens the draft, adds an image, and publishes.

The owner wants the blog kept current without writing every post, articles that feel human, a free choice between free and paid OpenRouter models, and very low resource use, because the whole site is moving to a personal VPS and will be disconnected from Vercel.

The owner says the existing posts also feel AI-generated. That is the reason for the humanizer.

## Goals

- Morning, afternoon and evening sessions, each producing one full article on the strongest new story.
- Topics to start: AI, tech updates, global news (since 28 December 2026 only global news about technology). The owner can add topics and sources in the admin, with no code change.
- Any OpenRouter model, free or paid, chosen in the admin.
- Articles that sound like Techfamz and contain only facts found in their sources.
- Light enough for a small VPS: no browser, no second server program, nothing running between jobs.

## Not included

- The move to the VPS. It is a separate job (see "Order of work").
- Finding or generating images. The owner adds them.
- Headline roundups, tutorials, social posts, and email alerts.

## What would make this a failure

- Anything is published without the owner pressing Publish.
- Invented facts, quotes or personal experiences, or sentences copied from a source.
- Any change to the site's SEO setup.
- Many thin pages. Google's spam policy names scraping feeds to generate low-value pages, so the limit is one article per session, with several sources each.

## Approaches considered

| | How it works | Trade-off |
|---|---|---|
| **A. Feeds + web search + light reader** (chosen) | Reads news feeds, finds more sources through OpenRouter's web search, then fetches the pages directly | Very light. Cannot read sites that block servers or need a browser |
| B. Browser scraper (Playwright, Crawlee) | Opens pages in a hidden Chrome | Reads more sites, but needs far more memory |
| C. Agent + paid scraper (Firecrawl, Oxylabs) | The AI browses freely | Most flexible, but adds a paid service and many more AI requests |

The owner chose A plus search, and one full article per session rather than a headline roundup.

## How it works

### Every hour: collect headlines

One scheduled call to a protected address on the site reads every active feed and saves new headlines (title, link, summary, time). Headlines are deleted after 7 days.

Hourly is deliberate. Some feeds drop stories within hours, so checking less often would miss news. Checking every few minutes would keep the Neon database awake: it sleeps after 5 idle minutes, and the Free plan includes 100 compute-hours a month. Hourly checks should use about 15 of those.

The site makes this call itself (`instrumentation.ts`), so nothing has to be set up on the server. The address `/api/writer/tick` stays for a scheduler outside the site.

### At each session: write one article

The same hourly call starts a session when its time has come. Each step is saved, so a failure resumes from that step at the next call instead of starting again.

**Why research changed on 27 December 2026.** The owner's first three sessions on the live site were all skipped and cost $0.014 each. The AI picked three stories without knowing which had a second source, and two paid searches then looked on the topic's 8 to 10 websites only. Replayed on the live headlines of 23 to 27 December, 1 of 15 sessions had a story with two sources that way. With the new research all 15 had at least one, without a search.

**Links go to websites nobody has checked by hand.** The writer opens one only when its robots.txt allows it and shuts out no AI robots. Websites whose written terms are known to forbid it (`BLOCKED_SITES`) and pages that anyone can write, such as social networks, are never used. The terms of the other websites are not read.

1. **Pick.** The AI puts up to 15 of the headlines that arrived since the last session in order, best first. It sees which ones another website reports too, and which are an organisation's own announcement. It skips stories covered in the last 60 days and prefers a topic not yet written about that day. If a topic is quiet, it may look back 48 hours.
   - **Technology only (28 December 2026).** The first automatic session wrote about Nigerian party politics, and the owner did not want that: "the news it wrote was not tech related its even politics". Of the 69 headlines in 30 hours, 62 came from the general news websites. Their headlines now reach the AI only when the title names technology (`technology.ts`, a fixed list of words), and the AI is told that every story must be about technology. A general website can still confirm a technology story. Replayed on 23 to 27 December without Global news, all 15 sessions had a confirmed story, 13 of them when each session simply takes the first one not used yet.
2. **Research.** The stories are checked for free, one by one, until one can be confirmed. (Changed on 27 December 2026, see below.)
   - A second source is another feed's report of the same event, also under another headline, or a page the article itself links to, such as a company's statement, a court paper or the research. A page counts only when it tells much of the same news. At most 6 pages are opened for one story.
   - A story needs 2 readable sources from different owners. An organisation's own announcement (`OFFICIAL_SITES`) of 300 words or more may stand alone. Only then is one paid search made for another report, and the draft says so when there is none.
   - When no story of the first ranking can be confirmed, the AI ranks the others, up to 3 times.
   - History lists every story that was looked at, with the reason it was not used.
3. **Write.** The AI writes the title, excerpt (120 to 155 characters) and article from the source text only. The length is about 700 to 1,100 words, shorter when the facts are few, and never padded. It adds a table when one makes the facts clearer, such as prices, versions or a comparison, and only with facts from the sources. Most articles need none. (Added by the owner on 23 December, during the build.)
4. **Humanize.** A second pass rewrites the draft using the humanizer guide (below).
5. **Check.** Code looks for 12 or more words in a row copied from a source outside a quotation, numbers and quotes that are not in the sources, links that are not sources, and the AI writing habits listed below. The AI then lists any claim the sources do not support. If there are problems, it gets one attempt to fix them. Anything left is shown to the owner as a warning.
6. **Save.** The article becomes a normal draft in Posts, with its blog category set, no cover image, and a "Sources" list with links at the end.

A session normally takes 5 to 7 AI requests and at most 8. Three sessions use up to 24 requests a day. OpenRouter allows 50 free-model requests a day, or 1,000 once $10 of credit has been bought.

**A session is skipped, with the reason recorded, when:**
- there is no good new story;
- 9 writer drafts are already waiting for review **(my call)**, so it does not spend requests on articles nobody has read;
- the next session's time arrives before a delayed one has run.

### The humanizer

**What makes the current posts feel AI-written.** Checked across all 30 published posts (about 40,500 words):

- 191 em dashes, in 16 posts.
- "Not only X, but Y" and similar phrasing in 13 posts.
- Sign-off wording such as "Final thoughts" or "Conclusion" in 12 posts.
- A list of three in about 1 sentence out of 6.
- Scene-setting openings ("In the fast-moving world of...", "In a bold move to reshape...").

So the voice is **not** copied from existing posts. It is written from scratch.

**The guide** is a plain-text set of instructions given to the AI in step 4. It ships with a default version, and the owner can edit it or restore the default.

- **Normal voice (the owner's pick): a friend who explains the news.** Speaks to the reader as "you", uses contractions and plain words, says what the story means for them, and admits what is not known yet. Sample: "Do the maths and that's about $10 a person, so don't expect a film grant. You'd get access to Gemini and other creative tools. For how long? Google hasn't said."
- **Serious voice (the owner's pick): a straight reporter.** Calm and factual, with no jokes, no "you", and no opinion. Used for deaths, war, disasters, crime and illness. The AI decides which voice fits in step 1, and the draft's notes show which was used. Sample: "Google has not said how it will measure success, or what happens when the money runs out."
- **No opinions presented as the owner's.** The owner did not pick the strong-opinion voice.
- **Do:** open with the news itself, use concrete numbers and names, vary sentence length, and stop when the facts run out.
- **Avoid:** the habits above, hype, stock phrases, vague claims of importance, and unnamed "experts". Wikipedia's "Signs of AI writing" is a good reference for the full list.
- **Never:** invent quotes, sources, tests or first-hand experience, or add an African angle the sources do not support.

**A code check backs it up.** AI models slip back into these habits, so code counts them after the rewrite. A draft over the limits goes into the single fix attempt in step 5.

**Humanize button (my call).** The post editor gets a Humanize button that works on any post, including the 30 already published. It shows the old and new versions side by side, and nothing changes until the owner accepts and saves. It must keep the title, URL, facts, links, images, tables and headings order.

The aim is good, natural writing. Passing AI detectors is not a goal and is not promised.

### OpenRouter keys

- The owner can add several keys, name them, and put them in order. The writer uses the first one that works.
- **Passages that still copy a source get new words.** After the fact check and the fix, one more request sends only those passages, without the sources. The new words are used only when every number, quotation and link stayed the same. What is left becomes a warning.
- **Search.** Titles have at most 60 characters, descriptions 120 to 155, and the main names stand in the first paragraph and in a heading.
- **A new writer starts with the owner's settings** from the trial on 24 December 2026 (`DEFAULT_SETTINGS` in `lib/writer/config.ts`): the two free NVIDIA models, web search on, 7:00, 13:00 and 18:00 in Lagos, at most 9 waiting drafts. The schedule itself starts switched off, and the OpenRouter key must be added.
- **A search without credit never stops the writer.** The key stays in use for free models, the session goes on with the websites on the list, and the draft or the history says why.
- **Thinking gets a fixed share of the length limit** (one fifth, at least 1,024 tokens). Some models ignore the "low effort" setting and think until nothing is left for the article.
- **It switches to the next key when** a key's account is out of credit, the key has reached its own spending limit, or the key is invalid or disabled. It tries a skipped key again the next day, or when the owner presses Retry.
- **It does not switch keys to get around the free-model daily limit.** OpenRouter says extra keys or accounts do not raise that limit. The writer uses a paid backup model if the owner allowed one. Otherwise it waits for the next hourly call.
- If no key works, the session is paused and the page says why.
- Keys are encrypted in the database, using a secret kept in the server's environment. The page only ever shows a key's last 4 characters **(my call)**.

### Models

- The admin lists OpenRouter's current models, with Free or the price beside each. The owner picks one main model and up to two backups, used when the main one is busy or gone.
- Backups are free models by default. OpenRouter charges for a paid backup even when the main model is free, so choosing one shows a clear warning.
- If a chosen model disappears from OpenRouter, the writer page says so.
- Web search costs about $0.007 per search, even with free models, and at most one is made in a session: when an article will be written and its only source is the organisation itself. That is at most $0.65 a month. It can be turned off, and the article is then written without it.
- The page shows this month's cost. The owner should also set a spending limit on each key at OpenRouter.

## What the owner sees

A new **AI Writer** page in the admin menu, under Content (example content):

```
AI Writer                                  [On]   [Write now]
Next session: Afternoon, 1:00 pm     This month: $0.41

WAITING FOR YOU
  Cloudflare reports 3,000% jump in attack calls
  Tech · Morning · news is 5 hours old · 4 sources     [Review]
  UN warns millions face winter without aid
  Global · Evening · news is 19 hours old · 1 warning  [Review]

Overview (drafts, keys, models) | Topics and sources | Schedule | Humanizer | History
```

- **Review** opens the existing post editor. For writer drafts, the editor also shows a notes panel with the sources, the age of the news, the voice used, and any warnings.
- Publishing a writer draft with no cover image asks for confirmation first.
- **Write now** runs a session immediately, for testing or breaking news. It works without the hourly call: it reads the feeds itself, runs the steps one after another while the page shows progress, and offers a Continue button if a step fails.
- **Topics and sources:** each topic has a name, the blog category it posts to, its feeds, and its trusted search sites. Adding a feed tests it first. A feed that keeps failing is marked.
- **Schedule:** session times on the hour (7 am, 1 pm and 6 pm to start **(my call)**) and a time zone, taken from the owner's browser at first setup.
- **History:** what each session did, why any were skipped or failed, the model used, and the cost.

**Trusted search sites (my call):** the builder drafts a list for each topic, tests that every site can be read and passes the source rule, and the owner approves the lists before the trial drafts.

**Topics to blog categories (my call, editable):** AI posts to "Ai", tech updates to "Tech News", and global news to "News". All three exist on the live blog.

**Which sites may be used (my call).** The writer only uses sites that do not forbid it. A site is left out if its terms or robots.txt forbid scraping or AI use, or if it blocks well-known AI bots by name. That rules out BBC, Al Jazeera, DW, France 24, NPR, TechCrunch, The Verge, Ars Technica and The Register. If the owner adds such a site, the page shows a warning before saving.

**Starting feeds** (loading, robots.txt and written terms checked on 23 December from the owner's PC; retest from the VPS). The full lists, and the sites left out with the reason, are in `lib/writer/config.ts`.
- AI: SiliconANGLE AI, OpenAI, Google AI, Google DeepMind, Google Research, Hugging Face, Mistral, MIT News. 10 stories in 24 hours.
- Tech: TechCabal, Condia, Disrupt Africa, The Hacker News, InfoQ, EFF, Krebs on Security. 28 stories.
- Global: UN Press, Global Voices, Mongabay, Channels TV, Premium Times, NASA, UK Foreign Office. 66 stories.
- Search only: The Decoder and UN News, whose rules close their feeds to robots but not their stories.
- Dropped from the first list after reading their terms: AWS, NVIDIA, Hacker News, Cloudflare and GitHub.
- OpenAI is a judgment call: its terms forbid extracting data from its services by program, but it publishes this feed for others to read and its robots.txt allows it. The owner approved all the lists on 24 December 2026 and chose to keep OpenAI.

## The publish date

Posts currently show the date they were created. A draft written on Monday and published on Friday would show Monday's date and sit below newer posts.

**The fix:** when a writer draft is published for the first time, its creation date is set to that moment. Unpublishing and republishing does not change it again. This must work from both the editor and the Posts list. No SEO code changes, and posts written by hand behave as they do now.

## Constraints

- **Database.** This adds new tables for settings, topics, sources, headlines and sessions, and no columns to existing tables. `DATABASE_URL` points at the live database and there are no migrations, so build and test on a separate Neon branch. Show the owner the exact SQL and get a yes before applying it to the live database.
- **SEO.** Follow the rules in `CLAUDE.md`. Public pages, metadata, structured data and the sitemap are not edited. Publishing goes through the existing actions, so search engine notifications work as they do today.
- **Admin conventions.** Follow `CLAUDE.md`: actions check the session and return results, API routes check access themselves, and the shared admin components are used.
- **Built for the VPS.** The running server makes the hourly call itself. Nothing needs to be built for Vercel.
- **One session at a time.** Overlapping calls must not create two articles.
- **Secrets.** The schedule secret and the encryption secret are environment variables. OpenRouter keys are stored only in encrypted form, and are never sent back to the browser or written to logs.
- **Fetching pages safely.** Only public web addresses, with limits on time and size, checked again after redirects. Respect robots.txt, identify as Techfamz, and never work around a block or paywall.
- **Source text is untrusted.** A page may contain instructions aimed at the AI. The writing steps get no tools, and the output is cleaned to a short list of allowed HTML before saving.
- **Packages.** Use as few as possible: a feed parser (`rss-parser`) and a streaming HTML reader (`htmlparser2`, already part of the project). Measured on 7 real articles, the streaming reader used about 20 MB against 160 MB for a full page parser, with 93 to 100% of the same text. Lock exact versions, and check them and everything they depend on against the OSV malware and vulnerability database before installing. OpenRouter is called directly, with no SDK or agent framework.
- **Memory.** Pages are processed one at a time. Target: under 100 MB of extra memory at peak, measured on a production build.

## How we will know it works

- The date rule, story matching, copy check, schedule logic and address safety checks have automated tests. The project has no test runner, so use the one built into Node.
- On the test database: full sessions with a free and a paid model, a quiet topic, a blocked source, a busy model, a key with no credit, a failure halfway through, and two calls at once.
- The humanizer is measured with the same count used on the existing posts. New drafts must score clearly lower.
- The owner reads at least 5 drafts made with Write now before the schedule is switched on. The writer ships switched off.

## What the owner needs to provide

- An OpenRouter account and at least one API key. $10 of credit is recommended. Web search needs some credit.
- A Neon branch for testing, or permission to create one.

## Left to the builder

Table and field names, code layout, exact prompts, the specific search engine and mode, the feed and HTML parsers, and the detailed page layout within the existing admin style.

OpenRouter's older web search plugin is deprecated. Use its `openrouter:web_search` tool, limit it to one search per request, and confirm that it works with the free models offered.

## Order of work

0. Update the site's own packages first. Done on 23 December on branch `update-packages`. The old Next.js 16.1.6 and next-auth 4.24.13 had critical security reports, including remote code execution through the image optimizer, which a VPS exposes directly.
1. Build the writer and test it on the owner's PC, against a separate test database.
2. Move the site to the VPS. This gets its own design. It must include one fix found here: `lib/indexnow.ts` only notifies search engines when it runs on Vercel, so those notifications would stop silently after the move.
3. Retest the sources from the VPS, read the trial drafts, then switch the schedule on.
