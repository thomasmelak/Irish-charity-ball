<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { onMount } from 'svelte';
	import Meta from '#lib/components/Meta.svelte';
	import { loadOrder } from '#lib/payments/orders.ts';
	import type { Order } from '#lib/payments/index.ts';
	import { formatMoney } from '#lib/pricing.ts';
	import { event } from '#lib/content/event.ts';

	let order = $state<Order | undefined>();
	let status = $state('');
	let ready = $state(false);

	onMount(() => {
		const q = page.url.searchParams;
		order = loadOrder(q.get('ref') ?? '');
		// The provider sends the buyer back with a status. StarPay's exact
		// parameter names are to be confirmed (see docs/PAYMENTS.md).
		status = q.get('status') ?? 'pending';
		ready = true;
	});
</script>

<Meta title="Your booking | Irish Charity Ball" />

<section class="checkout">
	<div class="wrap">
		{#if !ready}
			<p>Loading…</p>
		{:else if status === 'paid'}
			<h1>Thank you, see you at the ball</h1>
			<p class="lede">Your payment went through. Keep your order reference; it’s your ticket at the door.</p>
		{:else if status === 'pending'}
			<h1>We’re confirming your payment</h1>
			<p class="lede">This usually takes a moment. Keep your order reference; you’ll get an email once the payment is confirmed.</p>
		{:else if status === 'cancelled'}
			<h1>Payment cancelled</h1>
			<p class="lede">No payment was taken. You can start again whenever you’re ready.</p>
		{:else}
			<h1>The payment didn’t go through</h1>
			<p class="lede">No money was taken. Try again with another card or payment method, or buy your tickets in person.</p>
		{/if}

		{#if ready && order}
			<div class="panel" style="margin-top:24px">
				<dl class="order-lines">
					<dt>Order reference</dt><dd>{order.reference}</dd>
					<dt>Tickets</dt><dd>{order.description} ({order.seats} {order.seats === 1 ? 'seat' : 'seats'})</dd>
					{#if order.seating}<dt>Seating request</dt><dd>{order.seating}</dd>{/if}
					<dt>Total</dt><dd>{formatMoney(order.total, order.currency)}</dd>
					<dt>Name</dt><dd>{order.buyer.name}</dd>
					<dt>When</dt><dd>{event.dateLabel}, {event.venue}</dd>
				</dl>
			</div>
		{/if}

		<div class="cta-row" style="margin-top:24px">
			{#if status === 'failed' || status === 'cancelled'}<a class="btn btn-emerald" href={resolve('/tickets')}>Try again</a>{/if}
			<a class="btn btn-plain" href={resolve('/')}>Back to the ball</a>
		</div>
	</div>
</section>
