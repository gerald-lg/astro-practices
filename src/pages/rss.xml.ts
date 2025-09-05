import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

import { siteConfig } from '../conf/site-config';
import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ params, request, site }) => {
  const posts = await getCollection('blog');
  return rss({
    title: siteConfig.title,
    description: siteConfig.description,
    site: site!,
    items: posts.map(({data, slug}) => ({
      title: data.title,
      description: '',
      link: `${site}/${slug}`,
    })),
  });
}