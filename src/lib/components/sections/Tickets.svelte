<script lang="ts">
	import { resolve } from '$app/paths';
	import { event, ticketTypes, ticketInfo, evening } from '#lib/content/event.ts';
	import { formatMoney } from '#lib/pricing.ts';
	import { isDraft } from '#lib/draft.ts';
	import Tbc from '../Tbc.svelte';
	import Picture from '../Picture.svelte';
</script>

<section id="tickets">
	<div class="wrap">
		<div class="sec-head">
			<h2>Take a seat at the ball</h2>
			<p class="lede">
				Last year’s tickets sold fast. Book a single seat or bring your colleagues, friends and family as a table of
				ten.
			</p>
		</div>

		<div class="tickets-grid">
			{#each ticketTypes as t}
				<article class="ticket" class:feature={!!t.label}>
					<div class="ticket-main">
						{#if t.label}<p class="tag">{t.label}</p>{/if}
						<h3>{t.name}</h3>
						<ul>
							{#each t.perks as p}<li>{p}</li>{/each}
						</ul>
						{#if event.onlineSalesOpen}
							<a class="btn btn-emerald" href={resolve("/tickets") + `?type=${t.id}`}>{t.cta}</a>
						{:else}
							<span class="soon">Online sales open in January</span>
						{/if}
					</div>
					<div class="ticket-stub">
						<p class="price">
							{#if t.priceTbc && isDraft()}<span class="ph">{formatMoney(t.price.ETB, 'ETB')}</span>{:else}{formatMoney(t.price.ETB, 'ETB')}{/if}
						</p>
						<p class="price-alt">or {formatMoney(t.price.USD, 'USD')}</p>
						<p class="stub-date">20 March 2027</p>
					</div>
				</article>
			{/each}
		</div>

		<div class="ticket-info">
			<div>
				<h3>How to pay</h3>
				<p>{ticketInfo.howToPay}</p>
			</div>
			<div>
				<h3>Buy in person</h3>
				<p><Tbc value={ticketInfo.buyInPerson} /></p>
			</div>
			<div>
				<h3>Dress code</h3>
				<p>{ticketInfo.dressCode}</p>
			</div>
		</div>

		<div class="evening">
			{#each evening as e, i}
				<div class="ev">
					<h3>{e.title}</h3>
					<p>{e.text}</p>
					{#if isDraft()}<p class="small"><Tbc value={e.pending} fallback="" /></p>{/if}
					{#if i === 0}
						<details class="small">
							<summary>See the 2026 menu</summary>
							<Picture name="menu-2026" alt="The 2026 ball menu" class="menu-img" />
						</details>
					{/if}
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	details :global(.menu-img) {
		width: 100%;
		max-width: 360px;
		border-radius: 10px;
		margin-top: 10px;
		display: block;
	}
	summary {
		cursor: pointer;
		color: var(--emerald);
		font-weight: 600;
	}
</style>
