import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),

	kit: {
		adapter: adapter({
			// index.html is the prerendered marketing page. Using that same
			// name as the SPA fallback would overwrite it after prerender.
			fallback: '404.html'
		})
	}
};

export default config;
