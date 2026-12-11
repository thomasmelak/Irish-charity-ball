<script lang="ts">
	import { featuredCharity as f, charityYears, charityTotal } from '#lib/content/charities.ts';
	import Tbc from '../Tbc.svelte';
	import Picture from '../Picture.svelte';

	const tapcco = charityYears.find((c) => c.name === 'TAPCCO');
</script>

<section class="charities" id="charities">
	<div class="wrap">
		<div class="sec-head">
			<h2>The charities behind the ball</h2>
			<p class="lede">
				For more than a decade, with a pause for Covid, the ball has partnered each year with an Ethiopian
				organisation doing vital work in its own community. Every ticket and every bid on the night goes toward their
				work.
			</p>
		</div>

		<div class="feature-charity">
			<Picture name={f.image} alt={f.imageAlt} />
			<div class="copy">
				<p class="kicker">Our {f.year} charity partner</p>
				<h3>{f.name}</h3>
				{#each f.paragraphs as p}<p>{p}</p>{/each}
				<p>The {f.year} ball raised <Tbc value={f.raised} fallback="funds" /> for {f.name}.</p>
				<p><Tbc value={f.quote} fallback="" /></p>
				<p class="cite">Source: {f.source}.</p>
			</div>
		</div>

		{#if tapcco?.detail}
			<div class="feature-charity">
				<Picture name={tapcco.detail.image} alt={tapcco.detail.imageAlt} />
				<div class="copy">
					<p class="kicker">Our 2025 charity partner</p>
					<h3>TAPCCO</h3>
					{#each tapcco.detail.paragraphs as p}<p>{p}</p>{/each}
					{#if tapcco.detail.centres}
						<div class="centres">{#each tapcco.detail.centres as c}<span>{c}</span>{/each}</div>
					{/if}
				</div>
			</div>
		{/if}

		<h3 style="margin-bottom:16px">Year by year</h3>
		<ol class="timeline">
			{#each charityYears as c}
				<li>
					<span class="yr">{c.year}</span>
					<span class="what"><strong><Tbc value={c.name} /></strong><span><Tbc value={c.what} /></span></span>
					<span class="raised"><Tbc value={c.raised} /></span>
				</li>
			{/each}
		</ol>

		<p class="total">
			<strong><Tbc value={charityTotal.amount} fallback="Many thousands" /></strong>
			<span>for charities across Ethiopia since <Tbc value={charityTotal.since} fallback="the first ball" />. {charityTotal.note}</span>
		</p>
		<p class="fact-note">Each charity approves its own description before launch.</p>
	</div>
</section>
