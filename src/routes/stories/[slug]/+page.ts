import { error } from '@sveltejs/kit';
import { stories, storyBySlug } from '#lib/content/stories.ts';

export const entries = () => stories.map((s) => ({ slug: s.slug }));

export function load({ params }) {
	const story = storyBySlug(params.slug);
	if (!story) error(404, 'Story not found');
	const i = stories.indexOf(story);
	return { story, prev: stories[i - 1] ?? null, next: stories[i + 1] ?? null };
}
