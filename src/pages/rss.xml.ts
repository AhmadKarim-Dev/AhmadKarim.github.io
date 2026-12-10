import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getArticles } from '../lib/content';
import { site } from '../site.config';

export async function GET(context: APIContext) {
  const articles = (await getArticles()).filter((a) => !a.data.draft);
  return rss({
    title: `${site.name} · Articles`,
    description: site.pages.articles.intro,
    site: context.site!,
    items: site.features.rss
      ? articles.map((a) => ({
          title: a.data.title,
          description: a.data.description,
          pubDate: a.data.date,
          link: `/articles/${a.id}/`,
        }))
      : [],
  });
}
