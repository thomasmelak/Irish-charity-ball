<script lang="ts">
	import { event } from '#lib/content/event.ts';
	import { tbc } from '#lib/content/types.ts';
	import StoryScrubber from '../StoryScrubber.svelte';
	import Tbc from '../Tbc.svelte';
</script>

<section id="stories" class="stories">
	<div class="wrap">
		<div class="sec-head">
			<h2>Two ancient faiths, one long friendship</h2>
			<p class="lede">
				Ireland and Ethiopia share two of the world’s oldest Christian traditions, a 90-year record of standing
				together, and three decades of partnership as equals. Drag through 1,700 years of their stories.
			</p>
		</div>

		<StoryScrubber />
		<p class="fact-note">Every story is drawn from academic, museum or Irish government sources, linked under each one.</p>

		<div class="share">
			<div>
				<h3>Share your story</h3>
				<p>
					Are you an Irish person who made a home in Ethiopia, or an Ethiopian with a story from Ireland? We would love
					to feature it here.
					{#if event.storiesEmail}Email <a href="mailto:{event.storiesEmail}">{event.storiesEmail}</a>.{:else}Email
						<Tbc value={tbc('stories email address')} fallback="us on Instagram" />.{/if}
				</p>
			</div>
			<a class="btn btn-saffron" href={event.instagram.url} target="_blank" rel="noopener">Follow {event.instagram.handle}</a>
		</div>
	</div>
</section>
