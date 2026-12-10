import { getCollection, type CollectionEntry } from 'astro:content';
import fs from 'node:fs';
import path from 'node:path';
import { site } from '../site.config';

export type System = CollectionEntry<'systems'>;
export type Article = CollectionEntry<'articles'>;

const showDrafts = import.meta.env.DEV && site.features.draftsInDev;
const visible = (e: { data: { draft: boolean } }) => showDrafts || !e.data.draft;

export async function getSystems(): Promise<System[]> {
  const all = await getCollection('systems', visible);
  return all.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

export async function getFeaturedSystems(limit?: number): Promise<System[]> {
  const all = await getSystems();
  const featured = all.filter((s) => s.data.featured);
  const list = featured.length ? featured : all;
  return limit ? list.slice(0, limit) : list;
}

export async function getArticles(): Promise<Article[]> {
  const all = await getCollection('articles', visible);
  return all.sort((a, b) => (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0));
}

export function readingTime(body = ''): number {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(d?: Date): string {
  if (!d) return '';
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

/** Ids of the collection references, filtered to ones that are visible. */
export async function resolveArticles(refs: { id: string }[]): Promise<Article[]> {
  const all = await getArticles();
  return refs.map((r) => all.find((a) => a.id === r.id)).filter((a): a is Article => !!a);
}

export function youtubeThumb(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

/** Lets entries pick an optional custom component from src/components/custom/ by file name. */
const customComponents = import.meta.glob('../components/custom/*.astro', { eager: true }) as Record<string, { default: unknown }>;
export function getCustomComponent(name?: string): any {
  if (!name) return null;
  const key = Object.keys(customComponents).find((k) => k.endsWith(`/${name}.astro`) || k.endsWith(`/${name}`));
  if (!key) {
    console.warn(`[site] customHero "${name}" not found in src/components/custom/`);
    return null;
  }
  return customComponents[key].default;
}

/** True when a file exists in public/ (paths written from the site root, e.g. "/cv/file.pdf"). */
export function inPublic(p?: string): boolean {
  return !!p && fs.existsSync(path.join(process.cwd(), 'public', p));
}

/** The CV section shows on the live site only once the PDF exists; while developing it always shows (with a reminder). */
export function cvVisible(): boolean {
  return inPublic(site.cv.pdf) || import.meta.env.DEV;
}
