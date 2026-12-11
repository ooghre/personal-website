import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { blogDescription, getPublishedPosts, postPath } from '../blog';

export async function GET({ site }: APIContext) {
  const posts = await getPublishedPosts();

  return rss({
    title: 'Toby Oghre',
    description: blogDescription,
    site: site!,
    items: posts.map(({ id, data: { title, description, pubDate, tags } }) => ({
      title,
      description,
      pubDate,
      categories: tags,
      link: postPath(id),
    })),
  });
}
