---
name: add-to-site
description: Puts something new on Ben's personal site, www.benculpin.com, from whatever he shares - a note or essay for the Notebook, a set of photos, a film, a change to the Podcast or About page. Builds it on a preview branch, checks it, opens a draft PR and gives Ben the Cloudflare preview link; Ben merges to go live. Use when Ben says "add this to my site", "new note", "new essay", "here are some photos", "new photo set", "new film", "put this on the website", or shares writing, pictures or a YouTube link for the site.
---

# Add to benculpin.com

Read `CLAUDE.md` in this repo first. Its hard rules, locked IA and rejected
list win over anything here.

## 0. Get set up (every time)

- Work in the live repo `benculpin/benculpin.com`. On Ben's Mac it is
  `~/Projects/benculpin.com`; in a cloud session it is the checked-out repo.
- `git checkout main && git pull`, then `git checkout -b preview/<short-name>`.
- Commits are authored `Ben Culpin <benculpin@gmail.com>`.
- Never push `main`. Never merge. Ben merges.

## 1. Work out what he shared

Ask only for what is missing. One short question, not a form.

| He shares | It becomes | Missing pieces to ask for |
|---|---|---|
| Writing (an essay, a note) | a Notebook note | title; where it sits in the Notebook list (default: top); a cover photo, if any |
| Photos (a folder, Drive link, files) | a Photography set | title; one-liner with the month and year of the trip; which photo is the cover |
| A YouTube link | a Film | the one-line lede, in his words |
| New Podcast or About wording | an edit to that page | nothing; but About is never ghostwritten, so use his words only |

Photos and writing about the same trip are two pages, linked to each other at
the bottom only (see CLAUDE.md, "Locked IA").

## 2. Build it

### A note (Notebook)

- New file `src/pages/notebook/<slug>.md`, front matter like the others:
  ```
  ---
  layout: ../../layouts/NoteLayout.astro
  title: <his title>
  pubDate: <YYYY-MM-DD>
  tags: "#note"
  cover: /images/notebook/<slug>/<file>.jpg   # only if there is a cover
  ---
  ```
- **His words go in exactly as he wrote them.** Only fix formatting (Markdown
  paragraphs, headings, links). Don't touch spelling, tone or length, and don't
  add an intro or a summary. If something looks like a typo, ask.
- Images for the note go in `public/images/notebook/<slug>/`, resized with
  `scripts/resize-photos.py`.
- Add a row to the hand-curated list in `src/pages/notebook/index.astro`, at
  the place Ben said (default: the top). Tag `note`, or `photography` only if it
  has a companion photo set. Never reorder the other rows.
- If it has a photo set, end the note with a link to it, e.g.
  `[Photographs](/photography/<slug>)`.

### A photo set (Photography)

- Folder, not code: `public/images/photography/<slug>/`. Never add objects to
  `src/data/photography.ts`.
- Resize the originals:
  `python3 scripts/resize-photos.py <source folder> public/images/photography/<slug>`
  (2000px long edge, quality 82; needs Pillow: `pip3 install Pillow`).
  Don't upscale anything smaller than that.
- Tag them with the same copyright metadata as every other photo on the site
  (needs exiftool: `brew install exiftool`):
  ```
  exiftool -m -overwrite_original -P -codedcharacterset=utf8 \
    -IFD0:Artist="Ben Culpin" -IFD0:Copyright="© Ben Culpin. All rights reserved." \
    -IPTC:By-line="Ben Culpin" -IPTC:Credit="Ben Culpin" \
    -IPTC:CopyrightNotice="© Ben Culpin. All rights reserved." \
    -IPTC:Source="https://www.benculpin.com/photography" \
    -XMP-dc:Creator="Ben Culpin" -XMP-xmpRights:Marked=True \
    -XMP-xmpRights:WebStatement="https://www.benculpin.com/photography#look" \
    public/images/photography/<slug>/*.jpg
  ```
  This only adds metadata; the pictures are untouched. No watermarks.
- Camera originals belong in Ben's **personal** Google Drive,
  `1. Projects / Websites / benculpin.com-photo-drops`. Never the work Drive.
- `set.txt`: line 1 title, line 2 one-liner with the date (e.g. "May 2026"),
  line 3 `story` for the story layout (the default for travel sets now).
- `cover.jpg` is the landing card and is not repeated in the gallery.
- With `story`, write a `story.txt` (rows of `bleed`, `pair`, `full`; see
  `public/images/photography/HOW-TO-ADD-A-SET.txt`). Open with a `bleed`. Look
  at the photos before choosing the pairs: pair pictures that sit well
  together (same orientation, related subject), and add a `# comment` per row
  saying what the picture is, as the New York set does.
- If it has a write-up, link both ways at the bottom (see above).

### A film

- Add an entry to `src/data/films.ts` (newest first unless Ben says otherwise):
  `id` (slug), `youtube` (the video ID), `title`, `lede` (his words),
  `poster: '/images/films/<id>.jpg'`, `href: '/film/<id>'`.
- Poster: a 1280x720 JPEG in `public/images/films/<id>.jpg`. Use a frame or
  image Ben provides; otherwise the video's YouTube thumbnail
  (`https://i.ytimg.com/vi/<ID>/maxresdefault.jpg`), and tell him that's what
  you used.
- URLs are `/film/...`, never `/films/...`.

### Podcast or About

- Edit `src/pages/podcast.astro` or `src/pages/about.astro` with Ben's exact
  wording. Copy listed under "Copy that must not be improved" in CLAUDE.md is
  changed only when he gives the new words himself.

## 3. Check before showing Ben

- `npm install` (first time only), then `npm run build`: it must finish with no
  errors.
- `npm run preview` and look at the new page and the landing it appears on, at
  desktop and phone width (use the browser pane if there is one). Check photos
  are the right way up, the cover is right and the order is what Ben asked for.
- Nothing else on the site should change. `git status` should only show the new
  content (and the list or data file it was added to).

## 4. Publish the preview

- Commit with a plain message ("Add the Lisbon set, August 2026."), then
  `git push -u origin preview/<short-name>`.
- Open a **draft** PR with `gh pr create --draft`.
- Cloudflare builds the preview at
  `https://preview-<short-name>.benculpin-com-next.pages.dev` (the branch name
  with `/` turned into `-`). Wait for the "Cloudflare Pages" check on the
  commit to pass (`gh pr checks`), open the link and confirm the new page is
  there.
- Give Ben the preview link and the PR link. Stop. When he says "go live" he
  merges the PR himself (or tells you in his own words to merge it).

## 5. Leave the state behind

Update "Where it stands" in `CLAUDE.md` on the same branch: what was added, the
open PR, anything waiting on Ben. That is how the next session, on any machine,
knows where things are.
