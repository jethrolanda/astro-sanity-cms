import type { APIRoute } from 'astro';
import { getArticles } from '../data/articles';

export const GET: APIRoute = async ({ site }) => {
	const articles = (await getArticles()).filter((article) => !article.seo?.noIndex);
	if (!site) {
		return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>', {
			headers: { 'Content-Type': 'application/xml; charset=utf-8' },
		});
	}
	const categorySlugs = [...new Set(articles.map((article) => article.category.slug))];
	const urls: Array<{ loc: string; lastmod?: string }> = [
		{ loc: new URL('/', site).toString() },
		...articles.map((article) => ({
			loc: new URL(`/notes/${article.slug}/`, site).toString(),
			lastmod: article.publishedAt,
		})),
		...categorySlugs.map((slug) => ({
			loc: new URL(`/topics/${slug}/`, site).toString(),
		})),
	];
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(({ loc, lastmod }) => `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>`;

	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' },
	});
};
