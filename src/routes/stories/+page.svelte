<script lang="ts">
	import { resolve } from '$app/paths';
	import Meta from '#lib/components/Meta.svelte';
	import Ribbon from '#lib/components/Ribbon.svelte';
	import { stories } from '#lib/content/stories.ts';

	/** The first sentence or two of a story, kept under about 220 characters. */
	function teaser(text: string) {
		// Split only where a sentence end is followed by a capital, so "€2.1 million" stays whole.
		const sentences = text.split(/(?<!\s[A-Z]\.)(?<=[.!?][”’"]?)\s+(?=[A-Z“‘ÁÉÍÓÚ])/);
		let out = sentences[0].trim();
		if (sentences[1] && out.length + sentences[1].length < 220) out += ' ' + sentences[1].trim();
		return out;
	}
</script>

<Meta title="Ireland & Ethiopia stories | Irish Charity Ball" description="Two ancient faiths, one long friendship: sourced stories of Ireland and Ethiopia." />

<section class="stories story-index">
	<div class="wrap">
		<h1>Two ancient faiths, one long friendship</h1>
		<p class="lede">
			Ireland and Ethiopia share two of the world’s oldest Christian traditions, a 90-year record of standing together,
			and three decades of partnership as equals. Here are {stories.length} of their stories, oldest first.
		</p>
		<ol class="story-cards">
			{#each stories as s}
				<li>
					<p class="when">{s.when}</p>
					<h2><a href={resolve('/stories/[slug]', { slug: s.slug })}>{s.title}</a></h2>
					<p>{teaser(s.paragraphs[0])}</p>
					<a class="read" href={resolve('/stories/[slug]', { slug: s.slug })} aria-label="Read the story: {s.title}">Read the story</a>
				</li>
			{/each}
		</ol>
		<p class="fact-note">Every story is drawn from academic, museum or government sources, linked on its page.</p>
	</div>
</section>
<Ribbon />
