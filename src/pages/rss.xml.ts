import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { PERSON_DESCRIPTION, SITE_URL } from '../data/site';

export async function GET(_context: APIContext) {
  const posts = (await getCollection('writing', ({ data }) => !data.draftReview))
    .sort(
      (a, b) =>
        b.data.publishedDate.getTime() - a.data.publishedDate.getTime() ||
        a.data.order - b.data.order,
    );

  return rss({
    title: 'Musabbir Rahman — Writing & Build Notes',
    description: PERSON_DESCRIPTION,
    site: SITE_URL,
    trailingSlash: false,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.publishedDate,
      description: post.data.description,
      link: `/writing/${post.id}`,
    })),
  });
}
