<script lang="ts">
	import type { Copy } from '#lib/content/types.ts';
	import { isDraft } from '#lib/draft.ts';

	let { value, fallback = 'Coming soon' }: { value: Copy; fallback?: string } = $props();
</script>

{#if value === null}
	<span class="soon">{fallback}</span>
{:else if typeof value === 'string'}
	{value}
{:else if isDraft()}
	<span class="ph">{value.tbc}</span>
{:else}
	<span class="soon">{fallback}</span>
{/if}
