import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),

	kit: {
		adapter: adapter(),
		paths: {
			// 404.html is reused for unknown URLs of any depth. Relative asset
			// paths would resolve under that URL and miss /_app.
			relative: false
		},
		prerender: {
			// /404 is not linked from the site. List it so build/404.html is emitted.
			entries: ['*', '/404']
		}
	}
};

export default config;
