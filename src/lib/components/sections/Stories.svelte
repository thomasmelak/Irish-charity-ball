<script lang="ts">
	import { resolve } from '$app/paths';
	import { stories } from '#lib/content/stories.ts';
	import { event } from '#lib/content/event.ts';
	import { isDraft } from '#lib/draft.ts';
	import { tbc } from '#lib/content/types.ts';
	import Picture from '../Picture.svelte';
	import Sources from '../Sources.svelte';
	import Tbc from '../Tbc.svelte';
</script>

<section id="stories" class="stories">
	<div class="wrap">
		<div class="sec-head">
			<h2>Two ancient faiths, one long friendship</h2>
			<p class="lede">
				Ireland and Ethiopia share two of the world’s oldest Christian traditions, a 90-year record of standing
				together, and three decades of partnership as equals. These are some of their stories.
			</p>
		</div>

		<!-- The chronology hangs from the joined flags: orange, white and green above, green, yellow and red below. -->
		<ol class="chronicle">
			{#each stories as s}
				<li class:with-image={!!s.image}>
					<p class="when">{s.when}</p>
					<div class="body">
						<h3><a href={resolve('/stories/[slug]', { slug: s.slug })}>{s.title}</a></h3>
						{#each s.paragraphs as p}<p>{p}</p>{/each}
						{#if s.pending && isDraft()}<p><span class="ph">{s.pending}</span></p>{/if}
						<Sources sources={s.sources} />
					</div>
					{#if s.image}<Picture name={s.image.name} alt={s.image.alt} class="chronicle-img" sizes="240px" />{/if}
				</li>
			{/each}
		</ol>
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
			<a class="btn btn-gold" href={event.instagram.url} target="_blank" rel="noopener">Follow {event.instagram.handle}</a>
		</div>
	</div>
</section>
