<script lang="ts">
	import { event } from '#lib/content/event.ts';
	import Tbc from '../Tbc.svelte';
	import Picture from '../Picture.svelte';
	import Countdown from '../Countdown.svelte';
	import Ribbon from '../Ribbon.svelte';
</script>

<header class="hero" id="top">
	<div class="wrap">
		<div class="hero-copy">
			<p class="presents">{event.society} presents</p>
			<h1>St. Patrick’s Day Charity Ball 2027</h1>
			<p class="greet">
				<span class="ga" lang="ga">Fáilte</span>
				<span class="am" lang="am">እንኳን ደህና መጡ</span>
				<span class="en">Welcome</span>
			</p>
			<div class="facts">
				<div><small>Date</small><strong>{event.dateLabel}</strong></div>
				<div><small>Venue</small><strong>{event.venue}</strong></div>
				<div><small>Time</small><strong><Tbc value={event.time} fallback="Evening, time to come" /></strong></div>
			</div>
			<p style="color:var(--on-night-muted);max-width:52ch">
				Dinner, drinks and dancing at one of Ethiopia’s largest charity fundraisers. Every ticket supports
				<Tbc value={event.charityPartner} fallback="this year’s charity partner" />, chosen by the committee from
				Ethiopian organisations doing vital work.
			</p>
			<div class="cta-row">
				<a class="btn btn-gold" href="#tickets">Book your tickets</a>
				<a class="btn btn-ghost" href="#charities">See who we support</a>
			</div>
			<Countdown target={event.startsAt} />
		</div>
		<figure class="hero-photo" style="margin:0">
			<Picture
				name="hero-ballroom-table"
				alt="A set table at the 2025 ball, with starters and wine glasses in the ballroom"
				eager
			/>
			<figcaption>The ballroom, St. Patrick’s Day Charity Ball 2025</figcaption>
		</figure>
	</div>
	<Ribbon />
</header>

<div class="proverb">
	<div class="wrap">
				<blockquote lang="ga">Ní neart go cur le chéile.</blockquote>
		<p>There is no strength without unity. An Irish proverb.</p>
	</div>
</div>
