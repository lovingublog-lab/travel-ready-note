import {getCollection} from 'astro:content';

const esc = value => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET({site}) {
  const now = new Date();
  const base = new URL('/', site);
  const posts = await getCollection('blog', ({data}) => !data.draft && data.pubDate <= now);
  const staticPaths = ['', ...(posts.length > 0 ? ['articles/'] : []), 'about/', 'privacy/', 'contact/'];
  const urls = [
    ...staticPaths.map(path => ({loc: new URL(path, base).href})),
    ...posts.map(post => ({
      loc: new URL(`blog/${post.slug}/`, base).href,
      lastmod: (post.data.updatedDate || post.data.pubDate).toISOString(),
    })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(url => `<url><loc>${esc(url.loc)}</loc>${url.lastmod ? `<lastmod>${url.lastmod}</lastmod>` : ''}</url>`).join('')}</urlset>`;
  return new Response(xml, {headers: {'Content-Type': 'application/xml; charset=utf-8'}});
}
