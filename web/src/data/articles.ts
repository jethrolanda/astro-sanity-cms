import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url';
import { sanityClient } from 'sanity:client';
import { defineQuery } from 'groq';

const imageBuilder = createImageUrlBuilder(sanityClient);

export function getImageUrl(source: SanityImageSource, width: number): string {
	return imageBuilder.image(source).width(width).auto('format').quality(82).url();
}

export interface TextBlock {
	_key: string;
	_type: 'block';
	style?: string;
	listItem?: string;
	children: Array<{
		_key: string;
		_type: 'span';
		text: string;
		marks: string[];
	}>;
	markDefs: Array<{
		_key: string;
		_type: string;
		href?: string;
	}>;
}

export interface InlineImageBlock {
	_key: string;
	_type: 'image';
	alt?: string;
	asset?: { _id?: string; url?: string };
	crop?: { top?: number; bottom?: number; left?: number; right?: number };
	hotspot?: { x?: number; y?: number; width?: number; height?: number };
}

export interface Article {
	_id: string;
	title: string;
	slug: string;
	excerpt: string;
	publishedAt: string;
	dateLabel: string;
	readingTime: number;
	category: { title: string; slug: string };
	author: { name: string; initials: string };
	featured: boolean;
	coverArt: string;
	artCaption: string;
	issue: string;
	coverImage?: {
		asset?: { _id?: string; url?: string };
		alt?: string;
		url?: string;
		crop?: { top?: number; bottom?: number; left?: number; right?: number };
		hotspot?: { x?: number; y?: number; width?: number; height?: number };
	};
	body: Array<TextBlock | InlineImageBlock>;
	seo?: { title?: string; description?: string; noIndex?: boolean };
}

export const ARTICLES_QUERY = defineQuery(`
	*[
		_type == "post" &&
		defined(slug.current) &&
		defined(publishedAt) &&
		publishedAt <= now()
	] | order(publishedAt desc) {
		_id,
		title,
		"slug": slug.current,
		excerpt,
		publishedAt,
		"readingTime": coalesce(readingTime, 6),
		"category": category->{title, "slug": slug.current},
		"author": author->{name, initials},
		featured,
		"coverImage": coverImage{..., "asset": asset->{_id}},
		"body": body[]{..., "asset": asset->{_id}, markDefs[]{..., _key, _type, href}},
		seo{title, description, noIndex}
	}
`);

const starterArticles: Article[] = [
	{
		_id: 'starter-islands',
		title: 'Islands in the stream: a better way to think about JavaScript',
		slug: 'islands-in-the-stream',
		excerpt:
			"Most pages don't need a JavaScript app. Astro lets you keep the web fast by making interactivity an intentional choice.",
		publishedAt: '2025-03-18',
		dateLabel: 'Mar 18, 2025',
		readingTime: 7,
		category: { title: 'Architecture', slug: 'architecture' },
		author: { name: 'Mina Park', initials: 'MP' },
		featured: true,
		coverArt: 'art-islands',
		artCaption: 'HTML FIRST / JS ON DEMAND',
		issue: '01',
		body: [
			paragraph(
				'The default experience of the web is already interactive. Links navigate, forms submit, and HTML arrives ready to read. Yet many sites send a JavaScript application before a visitor can see a sentence.'
			),
			heading('Start with the page, not the app'),
			paragraph(
				'Astro takes a different starting point. Components render to HTML on the server or at build time, then ship no client-side JavaScript unless a component actually needs it. The result is a page that is useful before a bundle has even been considered.'
			),
			paragraph(
				'That is not a rejection of JavaScript. It is a better way to spend it: on the few controls that benefit from it, rather than on every paragraph, heading, and navigation link.'
			),
			heading('Islands make the boundary visible'),
			paragraph(
				'An island is an interactive component surrounded by static HTML. A map can hydrate when it becomes visible, a search control can load when the visitor asks for it, and the rest of the page stays lightweight.'
			),
			codeBlock(
				`---
import Search from "../components/Search.jsx";
---

<header>
  <h1>Field notes</h1>
  <Search client:idle />
</header>`
			),
			paragraph(
				'In this example, the surrounding header remains plain HTML. The Search component is the only island, and client:idle lets the browser hydrate it after the initial page work is complete.'
			),
			heading('A useful default'),
			paragraph(
				'The islands architecture is most useful when a site is primarily content with a few interactive edges. Think articles, documentation, product pages, and storefronts. Astro starts with the fast path, then gives you room to opt in where the experience asks for it.'
			),
		],
	},
	{
		_id: 'starter-content',
		title: 'Content collections, without the mystery',
		slug: 'content-collections-without-the-mystery',
		excerpt:
			'Typed content, trustworthy frontmatter, and clear paths from a Markdown file to a page that is ready to ship.',
		publishedAt: '2025-03-12',
		dateLabel: 'Mar 12, 2025',
		readingTime: 5,
		category: { title: 'Content', slug: 'content' },
		author: { name: 'Theo Rivera', initials: 'TR' },
		featured: false,
		coverArt: 'art-content',
		artCaption: 'CONTENT, WITH SHAPE',
		issue: '02',
		body: [
			paragraph(
				'Content collections give a project a clear contract between its writing and its templates. Instead of discovering missing fields at runtime, you can describe the shape of your content once and let Astro validate it.'
			),
			heading('Give your content a schema'),
			paragraph(
				'Create a collection with defineCollection and a schema. Astro can validate frontmatter with Zod, so a missing title or malformed date becomes a build-time error instead of an awkward empty spot on a page.'
			),
			codeBlock(
				`import { defineCollection, z } from "astro:content";

const posts = defineCollection({
  schema: z.object({
    title: z.string(),
    publishedAt: z.date(),
    description: z.string(),
  }),
});

export const collections = { posts };`
			),
			paragraph(
				'Collections work well when content lives alongside the codebase. If an editor needs a visual workflow, a headless CMS like Sanity can own the content while Astro owns the presentation.'
			),
			heading('Keep content and presentation in their lanes'),
			paragraph(
				'That separation is the useful part. Editors can shape and publish a story in the Studio, while Astro queries only the fields needed to build the page. A well-defined schema makes that handoff predictable.'
			),
		],
	},
	{
		_id: 'starter-performance',
		title: 'The performance budget starts before the build',
		slug: 'performance-budget-before-the-build',
		excerpt:
			'Good Core Web Vitals are the outcome of small decisions: fewer client bundles, responsive images, and useful HTML first.',
		publishedAt: '2025-03-06',
		dateLabel: 'Mar 06, 2025',
		readingTime: 6,
		category: { title: 'Performance', slug: 'performance' },
		author: { name: 'Mina Park', initials: 'MP' },
		featured: false,
		coverArt: 'art-performance',
		artCaption: 'LIGHT BY DEFAULT',
		issue: '03',
		body: [
			paragraph(
				'Performance is not a final polish pass. It is a set of defaults and trade-offs that add up from the first route. Astro helps by making static HTML the baseline, but the quality of the result still depends on what you choose to load.'
			),
			heading('Measure the work you send'),
			paragraph(
				'Start by looking at the page in a production build. Check the amount of JavaScript, the size and format of images, and whether above-the-fold content is visible without waiting on third-party scripts.'
			),
			heading('A few practical defaults'),
			paragraph(
				'Use responsive image widths and descriptive alt text. Lazy-load images that start below the fold. Reserve dimensions to avoid layout shift. Hydrate only the interactive components that need to respond to the visitor.'
			),
			codeBlock(
				`<ProductGallery
  images={images}
  client:visible
/>`
			),
			paragraph(
				'client:visible is a useful signal: the gallery becomes interactive when it approaches the viewport, while the rest of the page stays server-rendered HTML.'
			),
			heading('Make the budget visible'),
			paragraph(
				'A lightweight site is easier to keep lightweight when the team can see the cost of each decision. Keep the page useful with JavaScript disabled, then add interactivity deliberately and measure again.'
			),
		],
	},
	{
		_id: 'starter-routing',
		title: 'A route is just a file (and that is the point)',
		slug: 'a-route-is-just-a-file',
		excerpt:
			'Learn how Astro turns a small, readable pages directory into a predictable site map with dynamic routes.',
		publishedAt: '2025-02-27',
		dateLabel: 'Feb 27, 2025',
		readingTime: 4,
		category: { title: 'Foundations', slug: 'foundations' },
		author: { name: 'Theo Rivera', initials: 'TR' },
		featured: false,
		coverArt: 'art-routing',
		artCaption: 'FILES → URLS',
		issue: '04',
		body: [
			paragraph(
				'Astro routes are easy to find because they are files in src/pages. A file named about.astro becomes /about, and folders make nested paths without a separate routing configuration.'
			),
			heading('Static routes stay simple'),
			paragraph(
				'Use an Astro component when a route needs a custom layout, or Markdown when the content is the main thing. The file-based convention stays visible in the project tree.'
			),
			heading('Dynamic routes are explicit'),
			paragraph(
				'For a blog post, a route such as notes/[slug].astro can generate one page per published Sanity document with getStaticPaths. Each generated page is still a static HTML file, ready for a CDN.'
			),
			codeBlock(
				`export async function getStaticPaths() {
  const posts = await getPosts();

  return posts.map((post) => ({
    params: { slug: post.slug },
    props: { post },
  }));
}`
			),
			paragraph(
				'The route and data dependency are right next to each other. That makes the experience easier to understand, test, and keep fast.'
			),
		],
	},
];

let articlesPromise: Promise<Article[]> | undefined;

export function getArticles(): Promise<Article[]> {
	if (import.meta.env.DEV) return loadArticles();

	articlesPromise ??= loadArticles();
	return articlesPromise;
}

async function loadArticles(): Promise<Article[]> {
	const publishedArticles = await sanityClient.fetch<Article[]>(ARTICLES_QUERY);
	if (publishedArticles.length === 0) return starterArticles;

	const artStyles = ['art-islands', 'art-content', 'art-performance', 'art-routing'];
	return publishedArticles.map((article, index) => {
		const publishedDate = new Date(`${article.publishedAt.slice(0, 10)}T12:00:00`);
		const authorName = article.author.name;
		const coverImage = article.coverImage?.asset
			? {
					...article.coverImage,
					url: getImageUrl(article.coverImage, 1200),
				}
			: undefined;
		return {
			...article,
			dateLabel: new Intl.DateTimeFormat('en-US', {
				month: 'short',
				day: '2-digit',
				year: 'numeric',
			}).format(publishedDate),
			readingTime: article.readingTime || 6,
			author: {
				...article.author,
				initials: article.author.initials || authorName.split(/\s+/).map((part) => part[0]).join('').slice(0, 2),
			},
			featured: article.featured || index === 0,
			coverArt: artStyles[index % artStyles.length],
			artCaption: article.category.title.toUpperCase(),
			issue: String(index + 1).padStart(2, '0'),
			coverImage,
			body: (article.body ?? []).map((block) =>
				block._type === 'image' && block.asset
					? { ...block, asset: { ...block.asset, url: getImageUrl(block, 1400) } }
					: block,
			),
		};
	});
}

export async function getArticle(slug: string): Promise<Article | undefined> {
	const articles = await getArticles();
	return articles.find((article) => article.slug === slug);
}

function paragraph(text: string): TextBlock {
	return {
		_key: text.slice(0, 12).replace(/\s/g, '-'),
		_type: 'block',
		style: 'normal',
		children: [{ _key: 'span', _type: 'span', text, marks: [] }],
		markDefs: [],
	};
}

function heading(text: string): TextBlock {
	return {
		...paragraph(text),
		style: 'h2',
	};
}

function codeBlock(text: string): TextBlock {
	return {
		...paragraph(text),
		style: 'blockquote',
	};
}
