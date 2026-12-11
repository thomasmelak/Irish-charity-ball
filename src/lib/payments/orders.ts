import { priceOrder, type OrderRequest } from '#lib/pricing.ts';
import type { Buyer, Order } from './types';

const KEY = 'icb27-orders';

export function makeReference(random: () => number = Math.random) {
	const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
	let s = '';
	for (let i = 0; i < 5; i++) s += alphabet[Math.floor(random() * alphabet.length)];
	return `ICB27-${s}`;
}

export function createOrder(req: OrderRequest, buyer: Buyer, provider: string, seating?: string): Order {
	return { ...priceOrder(req), reference: makeReference(), buyer, provider, seating, createdAt: new Date().toISOString() };
}

/**
 * The buyer's own copy of their order, kept in their browser so the confirmation
 * page can show it. The record of truth is the payment provider's portal
 * (StarPay's reconciliation portal), keyed by the order reference.
 */
export function saveOrder(order: Order) {
	const all = loadAll();
	all[order.reference] = order;
	localStorage.setItem(KEY, JSON.stringify(all));
}

export function loadOrder(reference: string): Order | undefined {
	return loadAll()[reference];
}

function loadAll(): Record<string, Order> {
	try {
		return JSON.parse(localStorage.getItem(KEY) ?? '{}');
	} catch {
		return {};
	}
}
