import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [
		sveltekit({
			// Fully static site, deployed to GitHub Pages by .github/workflows/deploy.yml.
			adapter: adapter({ fallback: '404.html' }),
			paths: {
				// On GitHub Pages without a custom domain the site lives under /<repo-name>.
				// Leave BASE_PATH empty once the ball's own domain points at Pages.
				base: (process.env.BASE_PATH ?? '') as '' | `/${string}`
			}
		})
	],
	test: {
		include: ['src/**/*.test.ts']
	}
});
