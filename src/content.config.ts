import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// A Post is exactly one of these kinds (see CONTEXT.md).
export const postKinds = ['essay', 'build-log', 'note'] as const;

// The only Series a Post can belong to (see CONTEXT.md). A misspelt name
// would otherwise silently start a new Series, so the build rejects it.
export const seriesNames = ['Building with agents', 'Leading through it', 'Growing engineers'] as const;

const posts = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
	schema: z
		.object({
			title: z.string(),
			description: z.string(),
			kind: z.enum(postKinds),
			date: z.coerce.date(),
			// Optional: the Series this Post belongs to.
			series: z.enum(seriesNames).optional(),
			// Drafts are never published.
			draft: z.boolean().default(false),
			// Set to 'passed' once the Publishing Checklist (docs/publishing-checklist.md)
			// has been worked through for this Post.
			checklist: z.literal('passed').optional(),
		})
		// No Post is published without passing the Publishing Checklist (see CONTEXT.md).
		.refine((post) => post.draft || post.checklist === 'passed', {
			message: 'Published Posts need `checklist: passed`. Work through docs/publishing-checklist.md first.',
			path: ['checklist'],
		}),
});

export const collections = { posts };
