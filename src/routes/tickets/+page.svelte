<script lang="ts">
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { onMount } from 'svelte';
	import Meta from '#lib/components/Meta.svelte';
	import { event, ticketTypes, currencies, ticketInfo, type Currency, type TicketTypeId } from '#lib/content/event.ts';
	import { formatMoney } from '#lib/pricing.ts';
	import { activeProvider } from '#lib/payments/index.ts';
	import { createOrder, saveOrder } from '#lib/payments/orders.ts';
	import { config } from '#lib/config.ts';

	const provider = activeProvider();

	let ticketType = $state<TicketTypeId>('individual');
	let quantity = $state(1);
	let currency = $state<Currency>('ETB');
	let name = $state('');
	let email = $state('');
	let phone = $state('');
	let organisation = $state('');
	let busy = $state(false);
	let error = $state('');
	let seating = $state('');

	onMount(() => {
		const t = page.url.searchParams.get('type');
		if (t === 'individual' || t === 'table') ticketType = t;
		const table = page.url.searchParams.get('table');
		const seat = page.url.searchParams.get('seat');
		if (table && /^\d{1,3}$/.test(table)) seating = seat && /^\d{1,2}$/.test(seat) ? `Table ${table}, seat ${seat}` : `Table ${table}`;
	});

	const type = $derived(ticketTypes.find((t) => t.id === ticketType)!);
	$effect(() => {
		if (quantity > type.maxQuantity) quantity = type.maxQuantity;
	});
	const total = $derived(type.price[currency] * quantity);
	const seats = $derived(type.seats * quantity);

	async function submit(e: SubmitEvent) {
		e.preventDefault();
		error = '';
		busy = true;
		try {
			const order = createOrder(
				{ ticketType, quantity, currency },
				{ name: name.trim(), email: email.trim(), phone: phone.trim(), organisation: organisation.trim() || undefined },
				provider.id,
				seating || undefined
			);
			saveOrder(order);
			const origin = config.siteUrl || location.origin;
			const confirm = `${origin}${resolve('/tickets/confirmation')}?ref=${order.reference}`;
			const url = await provider.startCheckout(order, {
				returnUrl: confirm,
				cancelUrl: `${confirm}&status=cancelled`
			});
			if (url.startsWith('http')) location.href = url;
			else await goto(url);
		} catch (err) {
			error = err instanceof Error ? err.message : 'Checkout could not start.';
			busy = false;
		}
	}
</script>

<Meta title="Book tickets | St. Patrick's Day Charity Ball 2027" />

<section class="checkout">
	<div class="wrap">
		<a href={resolve('/') + '#tickets'} class="back">Back to the ball</a>
		<h1>Book your tickets</h1>
		<p class="lede">{event.dateLabel}, {event.venue}. Every ticket supports this year’s charity partner.</p>

		{#if !event.onlineSalesOpen || !provider.isConfigured()}
			<div class="notice warn">
				Online payment is being set up and opens in January. {ticketInfo.howToPay}
			</div>
		{:else}
			<form class="panel" onsubmit={submit}>
				{#if provider.id === 'sandbox'}
					<p class="notice warn">Test mode. This preview walks through the full booking, but no money is taken.</p>
				{/if}

				<fieldset class="field">
					<legend>Ticket</legend>
					<div class="choices">
						{#each ticketTypes as t}
							<label class="choice">
								<input type="radio" name="type" value={t.id} bind:group={ticketType} />
								<span>
									<strong>{t.name}</strong>
									<span>{formatMoney(t.price.USD, 'USD')} or {formatMoney(t.price.ETB, 'ETB')}</span>
								</span>
							</label>
						{/each}
					</div>
				</fieldset>

				<div class="field-row">
					<div class="field">
						<label for="qty">{ticketType === 'table' ? 'Tables' : 'Tickets'}</label>
						<select id="qty" bind:value={quantity}>
							{#each Array.from({ length: type.maxQuantity }, (_, i) => i + 1) as n}<option value={n}>{n}</option>{/each}
						</select>
					</div>
					<div class="field">
						<label for="cur">Pay in</label>
						<select id="cur" bind:value={currency}>
							{#each Object.entries(currencies) as [code, c]}<option value={code}>{c.label}</option>{/each}
						</select>
					</div>
				</div>

				<div class="field">
					<label for="name">Full name</label>
					<input id="name" autocomplete="name" required bind:value={name} />
				</div>
				<div class="field-row">
					<div class="field">
						<label for="email">Email</label>
						<input id="email" type="email" autocomplete="email" required bind:value={email} />
						<span class="hint">Your tickets are sent here.</span>
					</div>
					<div class="field">
						<label for="phone">Phone</label>
						<input id="phone" type="tel" autocomplete="tel" required placeholder="+251" bind:value={phone} />
					</div>
				</div>
				<div class="field">
					<label for="org">Company or organisation <span class="hint">(optional, for tables)</span></label>
					<input id="org" autocomplete="organization" bind:value={organisation} />
				</div>

				{#if seating}
					<p class="notice">
						Seating request: <strong>{seating}</strong>. The committee confirms seating before the night.
						<button type="button" class="linkish" onclick={() => (seating = '')}>Remove</button>
					</p>
				{/if}

				<div class="summary">
					<span>{seats} {seats === 1 ? 'seat' : 'seats'}</span>
					<strong>{formatMoney(total, currency)}</strong>
				</div>

				{#if error}<p class="field err" role="alert">{error}. Please try again, or book in person.</p>{/if}

				<button class="btn btn-emerald" type="submit" disabled={busy}>{busy ? 'Opening payment…' : `Pay ${formatMoney(total, currency)}`}</button>
				<p class="hint">{provider.description}</p>
			</form>
		{/if}
	</div>
</section>
