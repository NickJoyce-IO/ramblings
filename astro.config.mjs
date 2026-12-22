// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { rehypeHeadingIds, unified } from '@astrojs/markdown-remark';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';

// https://astro.build/config
export default defineConfig({
	site: 'https://ramblings.nickjoyce.io',
	// Content-Security-Policy, emitted by Astro as a <meta http-equiv> tag in
	// production builds (GitHub Pages can't set response headers). Astro adds
	// hashes for its own inline scripts and styles. Everything else must come
	// from this site, except analytics page views sent to Umami's gateway.
	security: {
		csp: {
			directives: [
				"default-src 'self'",
				"img-src 'self' data:",
				"font-src 'self'",
				"connect-src 'self' https://gateway.umami.is",
				"object-src 'none'",
				"base-uri 'self'",
				"form-action 'none'",
				'upgrade-insecure-requests',
			],
			scriptDirective: {
				// The self-hosted Umami tracker in public/scripts/.
				resources: ["'self'"],
			},
			styleDirective: {
				resources: [
					"'self'",
					// Shiki code highlighting uses style="" attributes; hashes can't
					// cover those, so allow inline styles on attributes only.
					{ resource: "'unsafe-inline'", kind: 'attribute' },
				],
			},
		},
	},
	// Builds sitemap-index.xml from every built page. Drafts are never built in
	// production, so they never appear in it.
	integrations: [sitemap()],
	markdown: {
		// The unified (remark/rehype) pipeline, so the rehype plugin below works.
		// Astro 7's default processor is Satteri, which has a different plugin API.
		processor: unified({
			rehypePlugins: [
				// Autolink needs heading ids to exist first.
				rehypeHeadingIds,
				[
					rehypeAutolinkHeadings,
					{
						behavior: 'append',
						properties: { className: ['heading-anchor'], ariaLabel: 'Link to this section' },
						content: {
							type: 'element',
							tagName: 'span',
							properties: { ariaHidden: 'true' },
							children: [{ type: 'text', value: '#' }],
						},
					},
				],
			],
		}),
		shikiConfig: {
			// Emit both themes as CSS variables; global.css picks one per colour scheme.
			themes: { light: 'github-light', dark: 'github-dark' },
			defaultColor: false,
		},
	},
});
