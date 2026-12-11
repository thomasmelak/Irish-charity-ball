<script lang="ts">
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { onMount } from 'svelte';
	import Meta from '#lib/components/Meta.svelte';
	import { loadOrder } from '#lib/payments/orders.ts';
	import type { Order } from '#lib/payments/index.ts';
	import { formatMoney } from '#lib/pricing.ts';

	let order = $state<Order | undefined>();
	let ready = $state(false);

	onMount(() => {
		order = loadOrder(page.url.searchParams.get('ref') ?? '');
		ready = true;
	});

	const finish = (status: 'paid' | 'failed' | 'cancelled') =>
		goto(`${resolve('/tickets/confirmation')}?ref=${order!.reference}&status=${status}`);
</script>

<Meta title="Test payment | Irish Charity Ball" />

<section class="checkout">
	<div class="wrap">
		<div class="panel">
			<p class="notice warn">
				This is a stand-in for the StarPay payment page, so the booking flow can be tried out. No money is taken.
			</p>
			{#if !ready}
				<p>Loading…</p>
			{:else if !order}
				<p>This order could not be found. <a href={resolve('/tickets')}>Start a new booking</a>.</p>
			{:else}
				<h1 style="font-size:2rem">Pay {formatMoney(order.total, order.currency)}</h1>
				<dl class="order-lines">
					<dt>Order</dt><dd>{order.reference}</dd>
					<dt>Tickets</dt><dd>{order.description}</dd>
					<dt>Name</dt><dd>{order.buyer.name}</dd>
				</dl>
				<div class="cta-row">
					<button class="btn btn-emerald" onclick={() => finish('paid')}>Pay (test)</button>
					<button class="btn btn-plain" onclick={() => finish('failed')}>Decline payment (test)</button>
					<button class="btn btn-plain" onclick={() => finish('cancelled')}>Cancel</button>
				</div>
			{/if}
		</div>
	</div>
</section>
