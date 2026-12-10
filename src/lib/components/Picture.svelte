<script lang="ts">
	import { imageUrl } from '#lib/images.ts';
	let {
		name,
		alt,
		class: klass = '',
		eager = false,
		sizes = '(max-width: 760px) 100vw, 50vw'
	}: { name: string; alt: string; class?: string; eager?: boolean; sizes?: string } = $props();
</script>

<picture>
	<source srcset={imageUrl(name, 'webp')} type="image/webp" {sizes} />
	<img
		src={imageUrl(name)}
		{alt}
		class={klass}
		loading={eager ? 'eager' : 'lazy'}
		decoding="async"
		fetchpriority={eager ? 'high' : 'auto'}
	/>
</picture>
