<script lang="ts">
	import '../app.css';
	import DraftBar from '#lib/components/DraftBar.svelte';
	import Nav from '#lib/components/Nav.svelte';
	import Footer from '#lib/components/Footer.svelte';

	let { children } = $props();
</script>

<DraftBar />
<Nav />
<main>{@render children()}</main>
<Footer />
