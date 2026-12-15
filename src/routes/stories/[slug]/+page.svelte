<script lang="ts">
	import { resolve } from '$app/paths';
	import Meta from '#lib/components/Meta.svelte';
	import Picture from '#lib/components/Picture.svelte';
	import Sources from '#lib/components/Sources.svelte';
	import { isDraft } from '#lib/draft.ts';

	let { data } = $props();
	const s = $derived(data.story);
</script>

<Meta
	title="{s.title} | Ireland & Ethiopia"
	description={s.paragraphs[0].slice(0, 160)}
	image={s.image?.name}
/>

<article class="article">
	<div class="wrap">
		<a href={resolve('/stories')} class="back">All stories</a>
		<p class="when">{s.when}</p>
		<h1>{s.title}</h1>
		{#if s.image}<Picture name={s.image.name} alt={s.image.alt} class="article-img" />{/if}
		{#each s.paragraphs as p}<p>{p}</p>{/each}
		{#if s.pending && isDraft()}<p><span class="ph">{s.pending}</span></p>{/if}
		<Sources sources={s.sources} />
		<nav class="story-nav" aria-label="More stories">
			{#if data.prev}
				<a class="prev" href={resolve('/stories/[slug]', { slug: data.prev.slug })}>
					<span>Previous story</span>{data.prev.title}
				</a>
			{/if}
			{#if data.next}
				<a class="next" href={resolve('/stories/[slug]', { slug: data.next.slug })}>
					<span>Next story</span>{data.next.title}
				</a>
			{/if}
		</nav>
		<div class="cta-row">
			<a class="btn btn-emerald" href={resolve('/tickets')}>Book your tickets</a>
		</div>
	</div>
</article>
