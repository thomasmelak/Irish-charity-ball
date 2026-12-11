<script lang="ts">
	import { resolve } from '$app/paths';
	import Logo from './Logo.svelte';
	import { event } from '#lib/content/event.ts';
</script>

<nav class="nav" aria-label="Main">
	<div class="wrap">
		<a class="brand" href={resolve('/')}><Logo />{event.shortName}</a>
		<a class="link" href={resolve('/') + '#tickets'}>Tickets</a>
		<a class="link" href={resolve('/') + '#charities'}>Charities</a>
		<a class="link" href={resolve('/stories')}>Ireland &amp; Ethiopia</a>
		<a class="link" href={resolve('/') + '#sponsor'}>Sponsor</a>
		<a class="link" href={resolve('/') + '#news'}>News</a>
		<a class="btn btn-saffron btn-small" href={resolve('/tickets')}>Book tickets</a>
	</div>
</nav>
