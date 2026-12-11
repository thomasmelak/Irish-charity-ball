<script lang="ts">
	import { resolve } from '$app/paths';
	import { event } from '#lib/content/event.ts';
	import Tbc from '../Tbc.svelte';
</script>

<section class="final">
	<div class="wrap">
		<h2>See you on the dance floor</h2>
		<p class="lede-strong">Book now before tables sell out.</p>
		<p>
			Join us on {event.dateLabel} at the {event.venue}, and help us make this the biggest year yet for
			<Tbc value={event.charityPartner} fallback="this year’s charity partner" />.
		</p>
		<a class="btn btn-saffron" href={resolve("/tickets")}>Book your tickets</a>
	</div>
</section>
