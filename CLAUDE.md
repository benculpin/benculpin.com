# benculpin.com — working notes

Read this before the README, and before changing anything.

## Where it stands (update this section at the end of every session)

- **Last updated 24 Dec 2026.**
- The live repo is `benculpin/benculpin.com` (this one). Until 5 Dec 2026 it was
  called `benculpin.com-next`; GitHub redirects the old name. The old Webflow
  replica that used to be called `benculpin.com` is now
  `benculpin/benculpin.com-webflow-backup`.
- On this Mac the working copy is `~/Projects/benculpin.com`.
- **5 Dec 2026, live:** PR #15 (`preview/optimise`) merged at Ben's request:
  lazy-loaded images with real dimensions, trailing-slash links, sitemap,
  canonical tags, cache headers. No visible change (checked on all 38 pages).
- **5 Dec 2026, live:** PR #7 merged at Ben's request. Copyright metadata is
  in every photo (244, New York included), with pixels byte-identical. For a
  new set, the add-to-site skill tags it after resizing.
- **5 Dec 2026, fixed:** the bare-domain HTTPS hang (issue 1 below). DNS for
  benculpin.com moved from Hover to Cloudflare (zone `benculpin.com`, free
  plan, nameservers `nancy`/`vin.ns.cloudflare.com`), done with Ben signed in.
  Hover is still the registrar; renewal stays there. Details and how to undo it
  are in `docs/bare-domain-fix.md`.
- **5 Dec 2026, same fix for damkind.xyz:** zone `damkind.xyz` in the same
  Cloudflare account; records copied from Hover (MX, Google and Webflow TXT,
  `mail` CNAME DNS-only kept as they were, although Ben has closed the Dam
  Kind email); same redirect rule to www. At 14:30 the .xyz registry had the change
  but its servers had not yet published it; re-check `https://damkind.xyz`.
- **8 Dec 2026, live:** PR #19 `preview/scotland` merged at Ben's request:, the Scotland set (July
  2026, 12 photos + cover, story layout), sent from Ben's phone. Five of its photos were in the deleted Kite day dummy; Ben chose
  them himself for this set, so that rule does not block them.
- **24 Dec 2026, live:** PR #20 merged at Ben's request, four small fixes. The What is Research? slides are
  hosted here instead of SlideShare, using the 21 March 2023 PDF from Ben's
  personal Drive (Ben confirmed the version). Notebook tab title, typos in
  five notes, and a lighter About portrait (1620x1080).
- **24 Dec 2026, open draft PR #21 (`claude/project-thread-01qm8z`):** About page.
  First commit: a line above My Roots, and Jason's quote ending at "We love
  working with him". Second commit: quotes from Jason, Jon Haywood and
  Pierre-Laurent Baudey side by side (words from Ben's 2024 resume), and the
  client logos as one even row (trimmed grey copies in `images/about/logos/`),
  which also fixes the sideways scroll on phones. Waiting on Ben to approve it
  all, and on Jon and Pierre-Laurent to OK their names and photos before it goes
  live. Until then their photos are initials.
- **Adding content:** follow `.claude/skills/add-to-site/SKILL.md`. Ben shares
  a note, photos, a film or a podcast change; Claude puts it on a preview
  branch, sends him the preview link, and he merges.

## What this repo is

**This is the live site.** https://www.benculpin.com is built from `main` in this
repo by Cloudflare Pages (project `benculpin-com-next`; Cloudflare can't rename
projects, so that name stays and only shows in preview URLs). A push to `main`
publishes. There is no staging step in between.

Two other repos exist and are easy to confuse with this one:

| Repo | What it is |
|---|---|
| `benculpin/benculpin.com` | **this one — live** (was `benculpin.com-next` until 5 Dec 2026) |
| `benculpin/benculpin.com-webflow-backup` | archived Webflow replica (was `benculpin.com`). Do not edit, attach a domain or move DNS to it |
| `benculpin/damkind.xyz-next` | the **live** podcast site, Pages project `damkind-xyz-next` |
| `benculpin/damkind.xyz` | refund-safe replica of the old Webflow podcast site |

Dam Kind is a separate site. Never move Photography, Notebook or About onto it.
Its audio stays on the Anchor RSS feed, `https://anchor.fm/s/f2c1e7f4/podcast/rss`.

Dam Kind is **no longer on Webflow**. Verified 24 Aug 2026: `www.damkind.xyz` is a
CNAME to `damkind-xyz-next.pages.dev`, served by Cloudflare. Any note saying it is
"still on Webflow" is stale. Both live sites now sit on Cloudflare Pages, and
Webflow refunded $363 on 17 Aug 2026.

## Stack

Astro 5 (`astro ^5.13.0`). Static output, no React, no CMS, no client framework.
`astro.config.mjs` sets `site: https://www.benculpin.com`.

```
npm install
npm run dev      # astro dev --host, http://localhost:4321
npm run build    # output to dist
npm run preview
```

A `bun.lock` is committed. If you run `npm install` it will create a
`package-lock.json` — do not commit it.

## Hard rules

Unless Ben says otherwise, in the session, in his own words:

1. **Never push or force-push `main`.** Branch as `preview/…` or `experiment/…`.
2. **Preview first.** Nothing goes live until Ben says "go live". He merges, not you.
3. No unasked redesign of type, colour or IA. Quiet local experiments are fine,
   but they are not a proposal for the live site.
4. Do not ghostwrite About. Do not rewrite Notebook essays.
5. Do not touch work / CoWork / DEPT accounts from here.
6. **No X, no Instagram.** He is off X and Instagram is deactivated. Footer
   socials are LinkedIn and YouTube, and that is the whole list.
7. Film lives at `/film`, never `/films`. Keep the 301s. The `films.ts` filename
   and the image folder names stay as they are.
8. **No contact form on About**, and no Contact button that jumps to one.
   `mailto:benculpin@gmail.com` is enough. Do not restore Formspree.
9. Do not watermark photos. Do not print the email address on photography pages.
10. No "all rights reserved" beside the look line. A quiet `© Ben Culpin` in the
    site footer is allowed only if he asks for it.
11. Do not shrink the Nuance set. It is deliberately the one full-size set here.
12. Commits on Ben's machine are authored `Ben Culpin <benculpin@gmail.com>`.

## Locked IA (17 Aug 2026)

Nav is Notebook · Photography · Film · Podcast · About. The `BC` wordmark is the
home door.

**Photography is only photographs. Notebook is only writing. Neither is an
aggregator.** A photo set and its write-up are two separate pages. Each links to
the other at the bottom, and only at the bottom: photo pages lead with pictures
then the link, notes lead with the writing then the link. Do not list the same
piece on both landings just to cross-link it.

Notebook landing tags are a single word, no hash: `note`, `photography`, or
`film`. The word names the *other* door, not the page you are on. A note that
also has a photo set is tagged `photography` only — Nuance is the one example.
Most rows are `note`. Never stack two words.

Alignment is a left spine shared with the BC logo: titles, one-liners, photo
grids, note text and bottom links all sit on that edge. Notes use
`--measure: 40rem`.

Home is "Hi, I'm Ben." / "Considered listener, creative thinker." / Learn more →
About. `/home` redirects to `/photography`. The Podcast page is a quiet door —
Host and Subscribe stay split, and the show itself lives at damkind.xyz. About is
v4 (Roots / Frontiers); he is Head of Research at DEPT.

## Copy that must not be "improved" without asking

- Look line: *These photos are here to look at. Please ask before using them.*
- Home: *Hi, I'm Ben.* / *Considered listener, creative thinker.*
- Podcast: *Amsterdam based researcher, Ben Culpin, explores humane perspectives
  from those with lived experience.*
- Nuance lede: *Pushing the limits of an iPhone.*
- Portraits lede: *Selected portraits of dear friends, loved ones, and strangers.*

## Design tokens

Source Sans 3 for body, Source Serif 4 for headings. From `src/styles/global.css`:
`--black #111`, `--text #222`, `--muted #5c5c5c`, `--tag #7a7a7a`,
`--hairline #e8e8e8`, `--pale #f6f6f5`, `--story-gap 24px`.

Photography landing is a two-up gallery (`.photo-index`). On a story page the
first photo is full-bleed and the title sits with it. Row kinds are
`bleed | pair | full`. Keep it quiet.

## Photography

New sets are **folders, not code**. Do not add objects to `photography.ts`.

```
public/images/photography/<slug>/
  set.txt          # line 1 title, line 2 one-liner/date, line 3 "story"
  cover.jpg        # landing card only, never repeated in the gallery
  01.jpg 02.jpg …
```

Line 2 sorts the landing by trip date, newest first. Full instructions for Ben
are in `public/images/photography/HOW-TO-ADD-A-SET.txt` — keep that file in plain
language, it is written for someone who does not know GitHub.

Three legacy sets are still hardcoded in `src/data/photography.ts` and skipped by
`loadFolderSets`: `nuance-of-experience`, `portraits-and-moments`, `saudi-arabia`.

Story row order is currently hardcoded in `src/pages/photography/[slug].astro` as
`TAIWAN_STORY`, `PHILIPPINES_STORY` and so on. **PR #11 replaces this with a
`story.txt` per folder** — check whether it has merged before touching that file.

Image sizes: most travel sets are 2000px on the long edge. Spain and Christmas
are 1086px iPhone shares, so do not upscale them. Portraits and Saudi are ~1600.
Nuance is 4032×3024 and is meant to stay that way. Camera originals live in
Drive, not here: `My Drive / 1. Projects / Websites / benculpin.com-photo-drops`.

The look/ask block carries `id="look"` so the TDM policy can point at `#look`.
Ask is `mailto:benculpin@gmail.com?subject=Photography`; the address is never
printed as text.

## Notebook

Posts are `.md` files in `src/pages/notebook/` using `NoteLayout.astro`. The
landing list in `index.astro` is hardcoded and **its order is hand-curated, not
derivable** — ten notes share `pubDate: 2023-01-30`, and `freelance.md` is dated
2023-03-01 yet sits eleventh. Any rewrite must preserve that order explicitly.
The one-word landing tag *is* derivable: a `photography:` key in frontmatter
means `photography`, everything else is `note`.

"Memoirs of a Gringo" is off-limits.

## Workflow

```
git checkout -b preview/<name>
# work, commit
git push -u origin preview/<name>
```

Cloudflare builds a preview at
`https://preview-<name>.benculpin-com-next.pages.dev`. Open a **draft** PR, give
Ben the preview URL, and stop. He merges.

## Known live issues, found 24 Aug 2026

Do not "discover" them again. All three were fixed on 5 Dec 2026: 1 by
moving the DNS for benculpin.com and damkind.xyz to Cloudflare, 2 and 3 in
PR #15.

1. **Both apex domains time out over HTTPS.** `https://benculpin.com` and
   `https://damkind.xyz` both hang and return nothing. DNS is at Hover
   (`ns1.hover.com`), not Cloudflare, and both apexes point at Hover's redirect
   service (`216.40.34.41`), which serves HTTP but has no working TLS. Over HTTP
   the redirect is fine — a consistent 302 to `www` across repeated tries. So
   anyone following a link or a search result is unaffected; anyone *typing* the
   bare domain into a modern browser, which tries HTTPS first, can hit a ~15s
   hang. Introduced by the 17 Aug cutover and not noticed at the time. Fixing it
   means changing the apex at Hover, or moving nameservers to Cloudflare — Ben's
   call, and he has asked not to have Hover opened without him.
2. **`trailingSlash: "never"` is not what actually happens.** Pages 308-redirects
   `/photography/tunisia` to `/photography/tunisia/`, the opposite of the config.
   Every internal link pays a redirect hop. Checked with Site Steward on 24 Aug:
   there is no record of what this setting was for, so it is safe to change.
   *Fix:* the setting is removed, and `src/integrations/optimise.mjs` adds the
   slash to internal links after each build.
3. **No `sitemap.xml`** — it 404s, while `robots.txt` advertises `search=yes`.
   *Fix:* `src/integrations/optimise.mjs` writes `sitemap.xml` from the built
   pages (no dependency added), and `robots.txt` points to it.

## Post-build optimisation (`src/integrations/optimise.mjs`)

Runs after every `astro build`, on the finished HTML. It must never change how
the site looks. It adds trailing slashes to internal links, gives every `<img>`
its real width and height (read from the file, EXIF rotation respected), makes
all but the first two images on a page load lazily, and writes `sitemap.xml`.
Source files stay as they are; write links without the slash as before.
`public/_headers` sets cache headers (a year for hashed `/_astro/*` files, a
day for `/images/*`). Layout.astro adds canonical and absolute og:image tags.

## Rejected — do not propose these again

Ben has already considered and turned all of these down. Re-proposing them costs
him the same conversation twice.

- Notebook as an aggregator of other sections.
- Listing one piece on both landings to cross-link it.
- A contact form, or a Contact button on About.
- A visible email address on Photography — the Ask button exists instead.
- Any more coded rewrite of the look line, including
  "Look as you like. Using one needs a yes from me."
- "All rights reserved" beside the look line. Watermarks. Printing the email.
- The look line centred at the bottom (PR #8) — "felt stuck". Under the title
  (PR #9) — he chose beside, which shipped as #10. **#8 and #9 are dead and can
  be closed.**
- X or Instagram in the footer. An extra Contact pitch there. Merging Dam Kind's
  "Subscribe Now" with the host photo.
- Hashtag piles on the Notebook landing, or stacking "note photography".
- `/films` as the live URL.
- A full redesign. A publisher-bot that ships unreviewed. Granting other AIs
  GitHub or Cloudflare write access.
- The Kite day dummy set — deleted, must never go live.
- Photography, Notebook or About on Dam Kind.
- A print shop or selling prints, for now.
- Upscaling the Spain and Christmas 1086px shares. Those *are* the originals —
  the Drive copies are the same size, so there is nothing better to go back to.
- Shrinking Nuance.

PR #7 (`preview/photo-copyright`, 226 JPEGs tagged, pixels unchanged) is the one
open draft still worth keeping. It is waiting on Ben to say go live.

## Preparing photos for the web

Use `scripts/resize-photos.py` (needs Pillow):
`python3 scripts/resize-photos.py <camera folder> public/images/photography/<slug>`.
It matches what produced the sets already live, so a new set does not look
different from its neighbours:

- Long edge **2000px** max, JPEG **quality 82**
- Honour EXIF orientation (`ImageOps.exif_transpose` in Pillow, `.rotate()` in sharp)
- **LANCZOS** resampling, output sRGB RGB JPEG
- No crops, no sharpening pass, no watermarks
- Ibiza used `sharp` with mozjpeg; Taiwan, Philippines, Spain, Christmas and the
  About Frontiers images used Python Pillow. Both settle on the same numbers.

Camera masters stay in Ben's personal Drive at
`1. Projects / Websites / benculpin.com-photo-drops` — never on the work Drive.

## Also never

On top of the hard rules above:

- Do not edit the `benculpin/benculpin.com-webflow-backup` or `benculpin/damkind.xyz` replicas,
  and do not attach a domain or move DNS to either.
- Do not put site files on the work or CoWork Drive.
- Do not give other AI tools GitHub or Cloudflare write access. Cursor already
  has GitHub.
- Do not spend money, and do not open Hover unless Ben asks — he renews
  damkind.xyz himself.
- There is **no Cloudflare API token** anywhere, and no deploy hook. Pages
  settings can only be reached through the dashboard for `benculpin@gmail.com`,
  project `benculpin-com-next`. Deploys happen purely through the GitHub ↔ Pages
  connection.
- Backups: `benculpin/website-backups`, release `2026-08-17-benculpin.com`
  (189 MB) plus a Dam Kind twin, with matching zips on Ben's Mac.

## Do not start with

Webflow export cleanup, restoring the contact form, putting Photography onto Dam
Kind, or a loud portfolio redesign. None of these are wanted.
