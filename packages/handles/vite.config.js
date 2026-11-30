import adapter from '@sveltejs/adapter-node'
import { sveltekit } from '@sveltejs/kit/vite'
import { svelteDevtools } from '@sveltejs/vite-devtools-svelte'
import { defineConfig } from 'vitest/config'

export default defineConfig({
	plugins: [
		svelteDevtools(),
		sveltekit({
			adapter: adapter(),
			alias: { $lib: 'src/lib' },
			csrf: {
				trustedOrigins: ['*'],
			},
		}),
	],
	test: {
		include: ['src/**/*.{test,spec}.{js,ts}'],
	},
	// disable automatic CORS in dev and preview, which is enabled by default and breaks our testing
	// of explicit cors handling
	server: {
		cors: {
			origin: false,
		},
	},
	preview: {
		cors: {
			origin: false,
		},
	},
	devtools: { apply: 'serve', clientAuth: true },
})
