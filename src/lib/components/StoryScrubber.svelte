<script lang="ts">
	import { resolve } from '$app/paths';
	import { stories } from '#lib/content/stories.ts';
	import { isDraft } from '#lib/draft.ts';
	import Picture from './Picture.svelte';
	import Sources from './Sources.svelte';

	/* Drag, tap or use the arrow keys to travel from 4th-century Aksum and Ireland to today. */
	let i = $state(0);
	const s = $derived(stories[i]);
	const last = stories.length - 1;
</script>

<div class="scrubber">
	<div class="track">
		<input
			type="range"
			min="0"
			max={last}
			step="1"
			bind:value={i}
			aria-label="Choose a moment in the Ireland and Ethiopia story"
			aria-valuetext="{s.when}: {s.title}"
			style="--p:{(i / last) * 100}%"
		/>
		<ol class="stops">
			{#each stories as st, k}
				<li style="--x:{(k / last) * 100}%">
					<button type="button" class:on={k === i} class:done={k < i} onclick={() => (i = k)} aria-label="{st.when}: {st.title}">
						<span>{st.when}</span>
					</button>
				</li>
			{/each}
		</ol>
	</div>

	{#key i}
		<article class="moment" class:has-image={!!s.image}>
			<div class="moment-body">
				<p class="moment-when">{s.when}</p>
				<h3>{s.title}</h3>
				{#each s.paragraphs as p}<p>{p}</p>{/each}
				{#if s.pending && isDraft()}<p><span class="ph">{s.pending}</span></p>{/if}
				<Sources sources={s.sources} />
				<div class="moment-nav">
					<button type="button" class="btn btn-line btn-small" disabled={i === 0} onclick={() => (i -= 1)}>Earlier</button>
					<button type="button" class="btn btn-saffron btn-small" disabled={i === last} onclick={() => (i += 1)}>Later</button>
					<a href={resolve('/stories/[slug]', { slug: s.slug })}>Share this story</a>
				</div>
			</div>
			{#if s.image}<Picture name={s.image.name} alt={s.image.alt} class="moment-img" sizes="280px" />{/if}
		</article>
	{/key}
</div>

<style>
	.scrubber {
		display: grid;
		gap: 36px;
	}
	.track {
		position: relative;
		padding: 0 6px 96px;
	}
	input[type='range'] {
		-webkit-appearance: none;
		appearance: none;
		width: 100%;
		height: 6px;
		border-radius: 3px;
		margin: 0;
		background: linear-gradient(90deg, var(--irish-green), #fff 30%, var(--orange) 45%, var(--eth-yellow) 70%, var(--red)) 0 0 / var(--p) 100% no-repeat,
			rgba(243, 246, 241, 0.2);
		cursor: pointer;
		position: relative;
		z-index: 2;
	}
	input[type='range']::-webkit-slider-thumb {
		-webkit-appearance: none;
		width: 28px;
		height: 28px;
		transform: rotate(45deg);
		background: var(--saffron);
		border: 3px solid var(--emerald-deep);
		box-shadow: 0 0 0 2px var(--saffron);
	}
	input[type='range']::-moz-range-thumb {
		width: 24px;
		height: 24px;
		transform: rotate(45deg);
		background: var(--saffron);
		border: 3px solid var(--emerald-deep);
		border-radius: 0;
	}
	.stops {
		list-style: none;
		margin: 0;
		padding: 0;
		position: absolute;
		inset: 0 6px;
	}
	.stops li {
		position: absolute;
		left: var(--x);
		top: 26px;
		transform: translateX(-50%);
	}
	.stops li:nth-child(even) {
		top: 56px;
	}
	.stops li::before {
		content: '';
		position: absolute;
		left: 50%;
		top: -12px;
		width: 1px;
		height: 10px;
		background: rgba(243, 246, 241, 0.35);
	}
	.stops li:nth-child(even)::before {
		top: -42px;
		height: 40px;
	}
	.stops li:first-child::before {
		left: 4px;
	}
	.stops li:last-child::before {
		left: auto;
		right: 4px;
	}
	.stops li:first-child {
		transform: none;
	}
	.stops li:last-child {
		transform: translateX(-100%);
	}
	.stops button {
		position: relative;
		background: var(--emerald);
		border: 0;
		padding: 4px;
		font: 500 0.82rem/1.2 var(--body);
		color: var(--on-dark-muted);
		cursor: pointer;
		white-space: nowrap;
		text-align: center;
	}
	.stops button.on {
		color: var(--saffron);
		font-weight: 700;
	}
	@media (max-width: 760px) {
		.stops button span {
			display: none;
		}
		.stops button {
			width: 14px;
			height: 14px;
			border-radius: 50%;
			background: rgba(243, 246, 241, 0.3);
		}
		.stops button.on,
		.stops button.done {
			background: var(--saffron);
		}
		.track {
			padding-bottom: 40px;
		}
		.stops li,
		.stops li:nth-child(even) {
			top: 20px;
		}
		.stops li::before {
			display: none;
		}
	}
	.moment {
		display: grid;
		grid-template-columns: minmax(0, 64ch);
		gap: 40px;
		animation: arrive 0.35s ease-out;
	}
	.moment.has-image {
		grid-template-columns: minmax(0, 58ch) 260px;
	}
	@keyframes arrive {
		from {
			opacity: 0;
			transform: translateY(8px);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.moment {
			animation: none;
		}
	}
	.moment-body {
		display: grid;
		gap: 12px;
		align-content: start;
	}
	.moment-when {
		font: 1.6rem var(--display);
		color: var(--saffron);
	}
	.moment h3 {
		font-size: clamp(2rem, 4.4vw, 3rem);
	}
	.moment-body > p {
		color: var(--on-dark-muted);
		font-size: 1.08rem;
	}
	.moment-nav {
		display: flex;
		flex-wrap: wrap;
		gap: 10px 14px;
		align-items: center;
		margin-top: 6px;
	}
	.moment-nav a {
		color: var(--on-dark);
		font-weight: 600;
	}
	.moment :global(.moment-img) {
		width: 100%;
		aspect-ratio: 3 / 4;
		object-fit: cover;
		border-radius: 6px;
		display: block;
	}
	.moment :global(.cite) {
		color: var(--on-dark-muted);
	}
	.moment :global(.cite a) {
		color: var(--on-dark);
	}
	@media (max-width: 820px) {
		.moment.has-image {
			grid-template-columns: 1fr;
		}
		.moment :global(.moment-img) {
			max-width: 240px;
		}
	}
</style>
