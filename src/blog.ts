import { getCollection } from 'astro:content';

export const blogDescription = 'Writing about software engineering, from backend systems to mobile development.';

export async function getPublishedPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime() || a.id.localeCompare(b.id));
}

export function postPath(id: string) {
  return `/blog/${id}/`;
}

export const postDate = new Intl.DateTimeFormat('en-CA', {
  dateStyle: 'long',
  timeZone: 'UTC',
});
