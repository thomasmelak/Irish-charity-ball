<script lang="ts">
	import { news } from '#lib/content/news.ts';
	import { isDraft } from '#lib/draft.ts';
	import Sources from '../Sources.svelte';
</script>

<section class="news" id="news">
	<div class="wrap">
		<div class="sec-head">
			<h2>News from the Embassy and the community</h2>
		</div>
		<div class="news-grid">
			{#each news.filter((n) => !n.pending || isDraft()) as n}
				<article class="news-item">
					<span class="when">{n.when}</span>
					<h3>{n.title}</h3>
					{#each n.paragraphs as p}<p>{#if n.pending}<span class="ph">{p}</span>{:else}{p}{/if}</p>{/each}
					<Sources sources={n.sources} />
				</article>
			{/each}
		</div>
	</div>
</section>
