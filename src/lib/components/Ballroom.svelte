<script lang="ts">
	import { resolve } from '$app/paths';
	import { onMount } from 'svelte';
	import { ticketTypes } from '#lib/content/event.ts';
	import { formatMoney } from '#lib/pricing.ts';

	/*
		An illustrative plan of the ballroom. Guests pick a whole table or a single seat;
		the choice goes to the booking page as a seating preference that the committee confirms.
	*/
	const W = 1000;
	const H = 780;
	// The stage opens straight onto the céilí dance floor, and the tables circle the floor.
	const floor = { x: 385, y: 230, w: 230, h: 260 };
	const stage = { x: 365, y: 150, w: 270, h: 80 };
	const centre = { x: 500, y: floor.y + floor.h / 2 };
	const SEAT_R = 42;
	const REACH = 52; // a table with its chairs

	type Table = { n: number; x: number; y: number };

	/** Points spaced evenly along an ellipse, starting at the top and going clockwise. */
	function ring(rx: number, ry: number, count: number) {
		const steps = 2000;
		const pts: { x: number; y: number }[] = [];
		let length = 0;
		const lens = [0];
		for (let i = 1; i <= steps; i++) {
			const a0 = ((i - 1) / steps) * Math.PI * 2;
			const a1 = (i / steps) * Math.PI * 2;
			length += Math.hypot(rx * (Math.sin(a1) - Math.sin(a0)), ry * (Math.cos(a1) - Math.cos(a0)));
			lens.push(length);
		}
		for (let k = 0; k < count; k++) {
			const target = ((k + 0.5) / count) * length;
			const i = lens.findIndex((l) => l >= target);
			const a = (i / steps) * Math.PI * 2;
			pts.push({ x: centre.x + rx * Math.sin(a), y: centre.y - ry * Math.cos(a) });
		}
		return pts;
	}

	const clearOfStage = (p: { x: number; y: number }) =>
		!(p.y < stage.y + stage.h + REACH - 8 && p.x > stage.x - REACH && p.x < stage.x + stage.w + REACH);

	const tables: Table[] = [...ring(255, 200, 12), ...ring(425, 318, 20)]
		.filter(clearOfStage)
		.map((p, i) => ({ n: i + 1, x: Math.round(p.x), y: Math.round(p.y) }));

	const seatPos = (t: Table, i: number) => {
		const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
		return { x: t.x + Math.cos(a) * SEAT_R, y: t.y + Math.sin(a) * SEAT_R };
	};

	let selected = $state<{ table: number; seat: number | null } | null>(null);
	let hovered = $state<number | null>(null);
	let lit = $state(false);
	let glow = $state({ x: 500, y: 390 });
	let svgEl: SVGSVGElement;

	onMount(() => {
		// One opening moment: the tables light up from the dance floor outwards.
		requestAnimationFrame(() => (lit = true));
	});

	function move(e: PointerEvent) {
		const r = svgEl.getBoundingClientRect();
		glow = { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H };
	}

	const individual = ticketTypes.find((t) => t.id === 'individual')!;
	const table = ticketTypes.find((t) => t.id === 'table')!;

	const bookHref = $derived(
		selected
			? selected.seat === null
				? `${resolve('/tickets')}?type=table&table=${selected.table}`
				: `${resolve('/tickets')}?type=individual&table=${selected.table}&seat=${selected.seat + 1}`
			: resolve('/tickets')
	);

	const dist = (t: Table) => Math.hypot(t.x - centre.x, t.y - centre.y);
</script>

<div class="ballroom">
	<svg
		bind:this={svgEl}
		viewBox="0 0 {W} {H}"
		role="group"
		aria-label="Plan of the ballroom. Choose a table, or a seat at a table."
		onpointermove={move}
		class:lit
	>
		<defs>
			<pattern id="parquet" width="24" height="24" patternUnits="userSpaceOnUse">
				<rect width="24" height="24" fill="#6b4a2b" />
				<path d="M0 0h12v12H0zM12 12h12v12H12z" fill="#7d5733" />
				<path d="M0 6h12M12 18h12M6 12v12M18 0v12" stroke="#5a3d23" stroke-width="1" />
			</pattern>
			<radialGradient id="spot" r="0.5">
				<stop offset="0" stop-color="#f2b227" stop-opacity=".28" />
				<stop offset="1" stop-color="#f2b227" stop-opacity="0" />
			</radialGradient>
		</defs>

		<rect x="8" y="8" width={W - 16} height={H - 16} rx="18" class="room" />
		<circle cx={glow.x} cy={glow.y} r="220" fill="url(#spot)" class="spot" />

		<rect x={stage.x} y={stage.y} width={stage.w} height={stage.h} rx="6" class="stage" />
		<text x={W / 2} y={stage.y + 46} class="label">Stage and band</text>

		<rect x={floor.x} y={floor.y} width={floor.w} height={floor.h} rx="4" fill="url(#parquet)" class="floor" />
		<text x={floor.x + floor.w / 2} y={floor.y + floor.h / 2 + 6} class="label floor-label">Céilí dance floor</text>

		{#each tables as t (t.n)}
			{@const isSel = selected?.table === t.n}
			<g
				role="presentation"
				class="table"
				class:selected={isSel}
				class:hovered={hovered === t.n}
				style="--delay:{Math.round(dist(t) * 1.6)}ms"
				onpointerenter={() => (hovered = t.n)}
				onpointerleave={() => (hovered = null)}
			>
				<circle
					cx={t.x}
					cy={t.y}
					r="27"
					class="top"
					role="button"
					tabindex="0"
					aria-pressed={isSel && selected?.seat === null}
					aria-label="Table {t.n}, ten seats. Choose the whole table."
					onclick={() => (selected = { table: t.n, seat: null })}
					onkeydown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), (selected = { table: t.n, seat: null }))}
				/>
				<text x={t.x} y={t.y + 6} class="num">{t.n}</text>
				{#each Array.from({ length: 10 }, (_, i) => i) as i}
					{@const p = seatPos(t, i)}
					<circle
						cx={p.x}
						cy={p.y}
						r="8"
						class="seat"
						class:chosen={isSel && (selected?.seat === i || selected?.seat === null)}
						role="button"
						tabindex="-1"
						aria-label="Table {t.n}, seat {i + 1}"
						onclick={(e) => (e.stopPropagation(), (selected = { table: t.n, seat: i }))}
						onkeydown={(e) => e.key === 'Enter' && (selected = { table: t.n, seat: i })}
					/>
				{/each}
			</g>
		{/each}

		<text x={W / 2} y={H - 22} class="label">Entrance</text>
	</svg>

	<div class="tray" aria-live="polite">
		{#if !selected}
			<p><strong>Where would you like to sit?</strong> Tap a table to book all ten seats, or a single chair for one seat.</p>
			<a class="btn btn-saffron" href={resolve('/tickets')}>Book without choosing</a>
		{:else if selected.seat === null}
			<p>
				<strong>Table {selected.table}</strong>, all ten seats. {formatMoney(table.price.ETB, 'ETB')} or
				{formatMoney(table.price.USD, 'USD')}.
			</p>
			<a class="btn btn-saffron" href={bookHref}>Reserve table {selected.table}</a>
		{:else}
			<p>
				<strong>Table {selected.table}, seat {selected.seat + 1}</strong>. {formatMoney(individual.price.ETB, 'ETB')} or
				{formatMoney(individual.price.USD, 'USD')}.
			</p>
			<a class="btn btn-saffron" href={bookHref}>Book this seat</a>
		{/if}
		<p class="fine">The plan is a guide. The committee confirms every seating request.</p>
	</div>
</div>

<style>
	.ballroom {
		display: grid;
		gap: 14px;
	}
	svg {
		width: 100%;
		height: auto;
		display: block;
		touch-action: manipulation;
		user-select: none;
	}
	.room {
		fill: #0a2f22;
		stroke: rgba(242, 178, 39, 0.45);
		stroke-width: 2;
	}
	.stage {
		fill: #12402f;
		stroke: rgba(242, 178, 39, 0.6);
	}
	.floor {
		stroke: rgba(242, 178, 39, 0.5);
		stroke-width: 2;
	}
	.label {
		fill: #bccdc2;
		font: 500 17px var(--body);
		text-anchor: middle;
	}
	.floor-label {
		fill: #fff6dc;
		font: 22px var(--display);
	}
	.table {
		cursor: pointer;
		opacity: 0.25;
		transition: opacity 0.5s ease var(--delay);
	}
	svg.lit .table {
		opacity: 1;
	}
	.top {
		fill: #fbfbf8;
		stroke: #0a2f22;
		stroke-width: 3;
		transition: fill 0.15s;
	}
	.num {
		font: 18px var(--display);
		fill: #0f4d36;
		text-anchor: middle;
		pointer-events: none;
	}
	.seat {
		fill: #1d6a4c;
		stroke: #0a2f22;
		stroke-width: 2;
		transition: fill 0.15s, r 0.15s;
	}
	.table.hovered .top,
	.top:focus-visible {
		fill: #fff3c4;
	}
	.table.hovered .seat {
		fill: #2f8a63;
	}
	.seat:hover {
		fill: #f2b227;
		r: 10;
	}
	.table.selected .top {
		fill: #f2b227;
	}
	.seat.chosen {
		fill: #f2b227;
		r: 10;
	}
	.top:focus-visible {
		outline: none;
		stroke: #f2b227;
		stroke-width: 5;
	}
	.spot {
		pointer-events: none;
	}
	.tray {
		display: flex;
		flex-wrap: wrap;
		gap: 12px 20px;
		align-items: center;
		justify-content: space-between;
		background: rgba(10, 47, 34, 0.7);
		border: 1px solid rgba(242, 178, 39, 0.45);
		border-radius: 6px;
		padding: 14px 18px;
		color: var(--on-dark);
	}
	.tray p {
		margin: 0;
		max-width: 46ch;
	}
	.tray .fine {
		flex-basis: 100%;
		font-size: 0.82rem;
		color: var(--on-dark-muted);
	}
	@media (prefers-reduced-motion: reduce) {
		.table {
			transition: none;
			opacity: 1;
		}
		.spot {
			display: none;
		}
	}
</style>
