<script lang="ts">
	import { isDraft } from '#lib/draft.ts';
	let clean = $state(false);
	$effect(() => {
		document.body.classList.toggle('clean', clean);
	});
</script>

{#if isDraft()}
	<div class="draft-bar">
		<div class="wrap">
			<span><strong>Draft for the committee.</strong> Highlighted items are placeholders until the real details are confirmed.</span>
			<button type="button" onclick={() => (clean = !clean)}>{clean ? 'Show highlights' : 'Hide highlights'}</button>
		</div>
	</div>
{/if}
