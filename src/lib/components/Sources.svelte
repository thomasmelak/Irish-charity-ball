<script lang="ts">
	import type { Source } from '#lib/content/types.ts';
	let { sources }: { sources: Source[] } = $props();
</script>

{#if sources.length}
	<p class="cite">
		{sources.length > 1 ? 'Sources' : 'Source'}:
		{#each sources as s, i}<a href={s.url} target="_blank" rel="noopener">{s.label}</a>{i < sources.length - 1 ? '; ' : ''}{/each}
	</p>
{/if}
