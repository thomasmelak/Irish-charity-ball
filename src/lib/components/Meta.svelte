<script lang="ts">
	import { config } from '#lib/config.ts';

	let {
		title = "St. Patrick's Day Charity Ball 2027 | Irish Society of Ethiopia",
		description = 'Dinner, drinks and dancing at one of Ethiopia’s largest charity fundraisers. Saturday 20 March 2027, Sheraton Addis.',
		image = 'hero-ballroom-table'
	}: { title?: string; description?: string; image?: string } /* image: name in static/images, no extension */ = $props();
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content="{config.siteUrl}/images/{image}.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
