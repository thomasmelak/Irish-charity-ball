<script lang="ts">
	import { resolve } from '$app/paths';
	import { event } from '#lib/content/event.ts';
	import Tbc from '../Tbc.svelte';
	import Countdown from '../Countdown.svelte';
	import Ribbon from '../Ribbon.svelte';
	import Ballroom from '../Ballroom.svelte';
</script>

<header class="hero" id="top">
	<div class="wrap hero-grid">
		<div class="hero-copy">
			<p class="presents">{event.society} presents</p>
			<h1>St. Patrick’s Day Charity Ball 2027</h1>
			<p class="greet">
				<span lang="ga" class="ga">Fáilte</span>
				<span lang="am" class="am">እንኳን ደህና መጡ</span>
				<span class="en">Welcome</span>
			</p>
			<dl class="facts">
				<div><dt>Date</dt><dd>{event.dateLabel}</dd></div>
				<div><dt>Venue</dt><dd>{event.venue}</dd></div>
				<div><dt>Time</dt><dd><Tbc value={event.time} fallback="Evening, time to come" /></dd></div>
			</dl>
			<p class="intro">
				Dinner, drinks and dancing at one of Ethiopia’s largest charity fundraisers. Every ticket supports
				<Tbc value={event.charityPartner} fallback="this year’s charity partner" />, chosen by the committee from
				Ethiopian organisations doing vital work.
			</p>
			<Countdown target={event.startsAt} />
			<a class="link-on-dark" href="#charities">See who we support</a>
		</div>
		<div class="hero-plan">
			<Ballroom />
		</div>
	</div>
	<Ribbon />
</header>

<div class="proverb">
	<div class="wrap">
		<blockquote lang="ga">Ní neart go cur le chéile.</blockquote>
		<p>There is no strength without unity. An Irish proverb, and the spirit of the evening.</p>
	</div>
</div>
