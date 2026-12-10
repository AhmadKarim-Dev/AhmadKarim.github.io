import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TAG_IDS, KIND_IDS, SOURCE_IDS, STATUS_IDS } from './taxonomy';
import { site } from './site.config';

const STUDIO_IDS = site.studios.items.map((s) => s.id) as [string, ...string[]];

const tags = z.array(z.enum(TAG_IDS)).min(1);

/** One system = one file in src/content/systems/ (.md or .mdx). */
const systems = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/systems' }),
  schema: z
    .object({
      title: z.string(),
      /** One or two sentences for cards and link previews. */
      summary: z.string(),
      tags,
      /** Main breakdown video. Required once the entry is not a draft. */
      video: z
        .object({
          youtubeId: z.string().default(''),
          /** Optional custom thumbnail in public/. */
          thumbnail: z.string().optional(),
        })
        .default({ youtubeId: '' }),
      /** Short muted loop (mp4/webm in public/) played on card hover. */
      preview: z.string().optional(),
      clips: z
        .array(z.object({ youtubeId: z.string(), caption: z.string() }))
        .default([]),
      source: z.enum(SOURCE_IDS),
      repo: z.url().optional(),
      /** Rows of the "At a glance" panel. */
      glance: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      /** Article ids (file names without extension). */
      related: z.array(reference('articles')).default([]),
      /** Game ids this system was built for or used in (file names without extension). */
      games: z.array(reference('games')).default([]),
      featured: z.boolean().default(false),
      /** Lower comes first. */
      order: z.number().default(100),
      /** Optional component in src/components/custom/ drawn above the video (custom effects later). */
      customHero: z.string().optional(),
      draft: z.boolean().default(false),
    })
    .superRefine((d, ctx) => {
      if (!d.draft && !d.video.youtubeId) {
        ctx.addIssue({ code: 'custom', path: ['video', 'youtubeId'], message: 'A published system needs a video.youtubeId (or set draft: true).' });
      }
    }),
});

/** One article = one file in src/content/articles/ (.md or .mdx). */
const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      kind: z.enum(KIND_IDS),
      tags,
      date: z.coerce.date().optional(),
      updated: z.coerce.date().optional(),
      /** Articles with the same series name get previous / next links. */
      series: z.string().optional(),
      seriesOrder: z.number().optional(),
      /** The system this article belongs to (file name without extension). */
      system: reference('systems').optional(),
      customHero: z.string().optional(),
      draft: z.boolean().default(false),
    })
    .superRefine((d, ctx) => {
      if (!d.draft && !d.date) {
        ctx.addIssue({ code: 'custom', path: ['date'], message: 'A published article needs a date (or set draft: true).' });
      }
    }),
});

/** One game = one file in src/content/games/ (.md or .mdx). Text under the front matter fills its page (page: true). */
const games = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/games' }),
  schema: z.object({
    title: z.string(),
    /** Studio id from site.config.ts studios. Leave out for freelance work. */
    studio: z.enum(STUDIO_IDS).optional(),
    /** Freelance work for a client: shown as "Client project". */
    client: z.boolean().default(false),
    role: z.string(),
    genre: z.string(),
    /** Free text: '2023', '2021 – 2024', '2026 –'. */
    years: z.string().optional(),
    status: z.enum(STATUS_IDS),
    /** One or two lines for the card. */
    summary: z.string().optional(),
    platforms: z.array(z.string()).default([]),
    /** Image in public/ (official key art or screenshot). Empty = title panel. */
    cover: z.string().optional(),
    /** YouTube ID of an official trailer. */
    trailer: z.string().optional(),
    /** Images in public/, shown as a gallery on the game's page. */
    screenshots: z.array(z.string()).default([]),
    /** Buttons such as Website or Steam. */
    links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    tags: z.array(z.enum(TAG_IDS)).default([]),
    /** Systems shown in this game (file names without extension). */
    systems: z.array(reference('systems')).default([]),
    /** Give this game its own page (needs some text under the front matter). */
    page: z.boolean().default(false),
    /** Lower comes first. */
    order: z.number().default(100),
    customHero: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { systems, articles, games };
