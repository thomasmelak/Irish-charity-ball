<script lang="ts">
	import { whySponsor, sponsorTiers, pastSponsors } from '#lib/content/sponsors.ts';
	import { event } from '#lib/content/event.ts';
	import { tbc } from '#lib/content/types.ts';
	import Tbc from '../Tbc.svelte';
</script>

<section class="sponsor" id="sponsor">
	<div class="wrap">
		<div class="sec-head">
			<h2>Sponsor the ball</h2>
			<p class="lede">
				The ball brings together more than 600 guests from the Irish and Ethiopian communities, embassies,
				international organisations and business in Addis Ababa. Sponsors make the night possible, so that more of
				every ticket goes to the charity partner.
			</p>
		</div>

		<div class="why">
			{#each whySponsor as w}
				<div class="ev"><h3>{w.title}</h3><p>{w.text}</p></div>
			{/each}
		</div>

		<div class="tiers">
			{#each sponsorTiers as t}
				<div class="tier">
					<h3 style="font-size:1.15rem">{t.name}</h3>
					<span class="amt"><Tbc value={t.amount} fallback="On request" /></span>
					<ul>{#each t.benefits as b}<li>{b}</li>{/each}</ul>
				</div>
			{/each}
		</div>

		<div class="past">
			<h3 style="font-size:1.2rem">Thank you to our past sponsors</h3>
			<ul class="past-list">{#each pastSponsors as name}<li>{name}</li>{/each}</ul>
		</div>

		<div class="share">
			<div>
				<h3>Talk to us about sponsorship</h3>
				<p>
					{#if event.sponsorshipEmail}Email <a href="mailto:{event.sponsorshipEmail}">{event.sponsorshipEmail}</a>{:else}Email
						<Tbc value={tbc('sponsorship email address')} fallback="the committee" />{/if}
					and a member of the committee will send you our sponsorship pack.
				</p>
			</div>
			<a
				class="btn btn-saffron"
				href={event.sponsorshipEmail ? `mailto:${event.sponsorshipEmail}?subject=Sponsoring the Irish Charity Ball 2027` : event.instagram.url}
				>Become a sponsor</a
			>
		</div>
	</div>
</section>
