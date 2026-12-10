import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { siteDescription } from '../config';
import { getPosts } from '../lib/posts';

// Drafts never reach a production build (see getPosts), so they never reach the feed.
export async function GET(context: APIContext) {
	const posts = await getPosts();
	return rss({
		title: 'Ramblings',
		description: siteDescription,
		site: context.site!,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.date,
			link: `/posts/${post.id}/`,
		})),
		customData: '<language>en-gb</language>',
	});
}
