// @ts-check

import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import sanity from '@sanity/astro';

const env = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');

export default defineConfig({
	site: env.SITE_URL || undefined,
	integrations: [
		sanity({
			projectId: env.PUBLIC_SANITY_PROJECT_ID || 'v2vrlvqc',
			dataset: env.PUBLIC_SANITY_DATASET || 'production',
			useCdn: false,
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
