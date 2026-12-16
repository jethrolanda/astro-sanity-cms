# Astro Fieldnotes

An editorial site about building fast, content-rich websites with Astro. The frontend is a statically generated Astro site; Sanity Studio provides the authoring workflow for posts, topics, authors, and search metadata.

## Run locally

```sh
cp .env.example .env
npm install
npm run dev
```

Set `SITE_URL` in `.env` to the canonical origin before building for deployment. The Sanity project and dataset values are public identifiers, not credentials. The frontend reads published content from the public dataset and does not need a token.

## Build

```sh
npm run build
npm run preview
```

The site statically generates the homepage, published notes, topic pages, `robots.txt`, and `sitemap.xml`. If the dataset has no published posts yet, curated starter notes keep the site usable while the CMS is being set up.

## Manage content

Run the Studio from `../studio`:

```sh
npm install
npm run dev
```

Create authors and topics before writing field notes. Posts need a title, slug, summary, body, author, topic, and publication date. Search title and description are optional; the frontend falls back to the post title and summary.
