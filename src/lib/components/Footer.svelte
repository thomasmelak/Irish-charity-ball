<script lang="ts">
	import { resolve } from '$app/paths';
	import { event } from '#lib/content/event.ts';
	import { footerSponsors } from '#lib/content/sponsors.ts';
	import Tbc from './Tbc.svelte';
	import { tbc } from '#lib/content/types.ts';
</script>

<footer>
	<div class="wrap">
		<div style="display:grid;gap:6px;max-width:60ch">
			<strong style="color:var(--on-night)">{event.society}</strong>
			<span>St. Patrick’s Day Charity Ball</span>
			<span>
				Contact:
				{#if event.contactEmail}<a href="mailto:{event.contactEmail}">{event.contactEmail}</a>{:else}<Tbc value={tbc('committee email')} />{/if}
				<br />Instagram <a href={event.instagram.url} target="_blank" rel="noopener">{event.instagram.handle}</a>
			</span>
			<span>With thanks to our 2026 sponsors, including {footerSponsors}. <Tbc value={tbc('2027 sponsors and logos')} fallback="" /></span>
		</div>
		<div style="display:grid;gap:6px;align-content:start">
			<a href={resolve("/tickets")}>Book tickets</a>
			<a href={resolve("/") + "#sponsor"}>Become a sponsor</a>
			<a href={resolve("/stories")}>Ireland &amp; Ethiopia stories</a>
		</div>
	</div>
</footer>

<div class="book-bar">
	<span>20 March 2027<br />{event.venue}</span>
	<a class="btn btn-saffron btn-small" href={resolve("/tickets")}>Book tickets</a>
</div>
