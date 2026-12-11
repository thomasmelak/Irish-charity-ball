<script lang="ts">
	import { gallery } from '#lib/content/gallery.ts';
	import { isDraft } from '#lib/draft.ts';
	import Picture from '../Picture.svelte';
</script>

<section style="padding-top:0">
	<div class="wrap">
		<div class="sec-head">
			<h2>Last year’s ball in pictures</h2>
			{#if isDraft()}<p><span class="ph">Add 2026 photos when the committee shares them.</span></p>{/if}
		</div>
		<div class="gallery">
			{#each gallery as g}
				<figure>
					<Picture name={g.name} alt={g.alt} class="tall" sizes="(max-width: 760px) 50vw, 33vw" />
					<figcaption>{g.caption}</figcaption>
				</figure>
			{/each}
		</div>
	</div>
</section>

<style>
	.gallery :global(picture) {
		display: contents;
	}
</style>
