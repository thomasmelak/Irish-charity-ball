<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import type { AssetPath } from '$app/types';
	import { sponsors2027 } from '#lib/content/sponsors.ts';
	import { isDraft } from '#lib/draft.ts';
	import Tbc from '../Tbc.svelte';

	const logoUrl = (file: string) => asset(`/sponsors/${file}` as AssetPath);
</script>

<section class="sponsor-wall" aria-labelledby="sponsor-wall-title">
	<div class="wrap">
		<h2 id="sponsor-wall-title">Made possible by our 2027 sponsors</h2>
		<ul>
			{#each sponsors2027 as s}
				<li>
					<svelte:element this={s.url ? 'a' : 'div'} class="tile" href={s.url} target={s.url ? '_blank' : undefined} rel={s.url ? 'noopener' : undefined}>
						{#if s.logo}
							<img src={logoUrl(s.logo)} alt={s.name} loading="lazy" />
						{:else}
							<span class="wordmark">{s.name}</span>
							{#if isDraft()}<span class="ph">Logo to come</span>{/if}
						{/if}
					</svelte:element>
					{#if s.level}<p class="level"><Tbc value={s.level} fallback="" /></p>{/if}
				</li>
			{/each}
			<li>
				<a class="tile invite" href={resolve('/') + '#sponsor'}>
					<span class="wordmark">Your logo here</span>
					<span>Become a sponsor</span>
				</a>
			</li>
		</ul>
	</div>
</section>

<style>
	.sponsor-wall {
		background: var(--cotton);
		padding-block: 56px 64px;
	}
	h2 {
		font-size: clamp(1.6rem, 3vw, 2.2rem);
		color: var(--emerald);
		margin-bottom: 28px;
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
		gap: 20px;
	}
	li {
		display: grid;
		gap: 8px;
	}
	.tile {
		display: grid;
		place-items: center;
		align-content: center;
		gap: 6px;
		min-height: 150px;
		padding: 24px;
		background: #fff;
		border: 1px solid var(--line);
		border-radius: 8px;
		text-decoration: none;
		color: var(--ink);
		text-align: center;
	}
	a.tile:hover {
		border-color: var(--emerald);
	}
	img {
		max-width: 100%;
		max-height: 100px;
		object-fit: contain;
	}
	.wordmark {
		font: clamp(1.5rem, 2.6vw, 2rem) var(--display);
		color: var(--emerald);
	}
	.invite {
		background: transparent;
		border: 2px dashed rgba(15, 77, 54, 0.35);
		color: var(--muted);
	}
	.invite .wordmark {
		color: var(--muted);
	}
	.level {
		margin: 0;
		font-size: 0.9rem;
		color: var(--muted);
		text-align: center;
	}
</style>
