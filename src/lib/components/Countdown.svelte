<script lang="ts">
	import { onMount } from 'svelte';
	let { target }: { target: string } = $props();

	let now = $state(Date.now());
	onMount(() => {
		const t = setInterval(() => (now = Date.now()), 30_000);
		return () => clearInterval(t);
	});

	const parts = $derived.by(() => {
		const ms = Math.max(0, new Date(target).getTime() - now);
		const mins = Math.floor(ms / 60_000);
		return { days: Math.floor(mins / 1440), hours: Math.floor((mins % 1440) / 60), minutes: mins % 60, done: ms === 0 };
	});
</script>

<div class="countdown" aria-live="off">
	{#if parts.done}
		<span>The ball is on tonight. Sláinte!</span>
	{:else}
		<span><b>{parts.days}</b>days</span>
		<span><b>{parts.hours}</b>hours</span>
		<span><b>{parts.minutes}</b>minutes</span>
		<span style="align-self:flex-end">until the ball</span>
	{/if}
</div>
