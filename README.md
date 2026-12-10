# AhmadKarim.github.io

Portfolio site built with [Astro](https://astro.build) and published to GitHub Pages by a GitHub Action on every push to `main`.

Live at **https://ahmadkarim-dev.github.io/AhmadKarim.github.io/**

## The site's address

The address is set in one place, at the top of `astro.config.mjs`:

```js
const SITE = 'https://ahmadkarim-dev.github.io';
const BASE = '/AhmadKarim.github.io';   // the repo name, because this is a project site
```

Everywhere else (config, content, Markdown), write links and file paths from the site root, like `/systems/my-system/` or `/media/clip.mp4`. The build adds `BASE` for you, so nothing else changes if the address does.

- Rename the repo to `ahmadkarim-dev.github.io` and the site moves to https://ahmadkarim-dev.github.io/. Then set `BASE = '/'`.
- Custom domain: set `SITE` to it and `BASE = '/'`.

## One-time setup

### 1. Install Node.js

In PowerShell:

```powershell
node -v
```

You need **v22.23.4 or newer** (Astro 7's minimum). If it says "not recognized" or shows an older version, install the current LTS from https://nodejs.org (Windows installer, default options), then close and reopen PowerShell.

### 2. Install the site's packages

```powershell
cd C:\Users\Ahmad\Documents\GitHub\AhmadKarim.github.io
npm install
```

This creates `node_modules/`, which `.gitignore` already keeps out of git. Run it again only when `package.json` changes.

### 3. Put the deploy workflow in place

GitHub only runs workflows from `.github/workflows/`. If the repo root still has `MOVE-TO-.github-workflows-deploy.yml`:

```powershell
New-Item -ItemType Directory -Force .github\workflows
Move-Item MOVE-TO-.github-workflows-deploy.yml .github\workflows\deploy.yml
```

In File Explorer instead: make a folder named `.github.` (the trailing dot is dropped, giving `.github`), inside it a folder `workflows`, then move the file there and rename it `deploy.yml`.

Check with `dir .github\workflows`, which should list `deploy.yml`.

### 4. Remove the old starter site (if still there)

```powershell
Remove-Item index.html, projects.html, script.js, style.css
Remove-Item -Recurse assets
```

### 5. Switch GitHub Pages to the workflow

On GitHub: repository **Settings → Pages → Source: GitHub Actions**.

## Run it locally

```powershell
npm run dev       # http://localhost:4321/AhmadKarim.github.io/ , reloads on every save, drafts visible with a DRAFT badge
```

Stop it with `Ctrl+C`.

To see exactly what the live site will be (drafts hidden):

```powershell
npm run build     # builds into dist/
npm run preview   # serves dist/ at the address it prints
```

`npm run check` type-checks the project. The same commands work in Rider's terminal.

## Where things live

| What | Where |
|---|---|
| Name, headline, contact, studios, skills, CV paths, section order, feature toggles | `src/site.config.ts` |
| Tags, article types, source labels | `src/taxonomy.ts` |
| Systems (one file each) | `src/content/systems/*.md` or `.mdx` |
| Games (one file each) | `src/content/games/*.md` or `.mdx` |
| Articles (one file each) | `src/content/articles/*.md` or `.mdx` |
| CV PDF and page-1 preview | `public/cv/` (names set in `site.config.ts`) |
| Studio logos | `public/studios/`, named in `site.config.ts` by file name without extension (`logo: 'Kiagu'` finds `Kiagu.jpg`) |
| Game covers and screenshots, hover loops, images | `public/games/`, `public/media/` |
| Colors, fonts, spacing | `src/styles/global.css` (accent colors are in `site.config.ts`) |
| One-off visual effects | `src/components/custom/` (see the README there) |

## Add a system

Create `src/content/systems/my-system.md`:

```yaml
---
title: My system
summary: One or two sentences for the card and link previews.
tags: [gas, networking]          # must exist in src/taxonomy.ts
video:
  youtubeId: dQw4w9WgXcQ         # the part after watch?v=
  # thumbnail: /media/my-system.jpg
preview: /media/my-system.mp4     # optional short muted loop, plays on card hover
clips:
  - { youtubeId: abc123, caption: 'What this clip shows' }
source: public                    # public | private | video-only
repo: https://github.com/...      # optional, shows a "View source" button
glance:
  - { label: Engine, value: UE 5.7 }
related: [my-article]             # article file names
featured: true                    # featured ones show on the home page
order: 1                          # lower first
draft: false
---

## What it does
...

## How it's built
1. ...
2. ...
```

The page lives at `/systems/my-system/`.

## Add a game

Create `src/content/games/my-game.md`:

```yaml
---
title: My Game
studio: rekt                      # a studio id from site.config.ts; leave out for freelance
client: true                      # freelance for a client → "Client project"
role: Senior Gameplay Programmer
genre: 12-player arena shooter
years: 2021 – 2024                # optional, free text
status: early-access              # released | early-access | in-development | canceled | unannounced
summary: One or two lines for the card.
platforms: [PC]
cover: /games/my-game.jpg         # optional; without it the card shows the title on a panel
trailer: dQw4w9WgXcQ              # optional official YouTube trailer
screenshots: [/games/my-game-1.jpg, /games/my-game-2.jpg]
links:
  - { label: Website, url: 'https://…' }
  - { label: Steam, url: 'https://store.steampowered.com/app/…' }
tags: [networking]
systems: [predicted-movement-modes]  # systems shown in this game
page: true                        # its own page at /games/my-game/ (needs text below)
order: 2                          # lower first
---

## The game
...

## What I worked on
- ...
```

Only show what's already public for studio games: official links, trailers and screenshots, plus your role in your own words.

## Add an article

Create `src/content/articles/my-article.md`:

```yaml
---
title: My article
description: One line for lists and link previews.
kind: deep-dive                   # deep-dive | research | tutorial
tags: [gas]
date: 2026-12-20
series: Multiplayer movement      # optional: same name = previous/next links
seriesOrder: 2
system: my-system                 # optional: links to the system page
draft: false
---
```

Write normal Markdown under it. Extras that work:

- Code blocks with a language (` ```cpp `) get colors, a label and a Copy button.
- ` ```mermaid ` blocks become diagrams.
- `> **Rule of thumb:** ...` becomes a highlighted tip box.
- `- [x] item` becomes a checklist.
- In an `.mdx` file you can use `<Callout title="Note">...</Callout>` or import any component.

## Drafts

`draft: true` shows the entry in `npm run dev` (with a DRAFT badge) and keeps it off the live site.
A published system must have `video.youtubeId`; a published article must have a `date`. The build stops and names the file if one is missing, or if a tag isn't in `src/taxonomy.ts`.

## Feature toggles

All in `features` in `src/site.config.ts`: dot grid, HUD corners, filters, hover previews, contents list, reading time, code copy, Mermaid, series links, RSS, comments (GitHub Discussions through giscus).
Home sections are listed in `home.sections`: reorder them, rename labels and titles, or set `enabled: false`.
The **Resume** button in the top bar is `headerButton`: it opens the CV PDF and stays hidden until the file is in `public/cv/`.

## Publishing

Fill in the `[PLACEHOLDERS]` in `src/site.config.ts` first, then push to `main`. The **Actions** tab on GitHub shows the build, and the site updates at https://ahmadkarim-dev.github.io/AhmadKarim.github.io/ in a minute or two. If the build fails, the log names the file and field to fix.
