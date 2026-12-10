import { describe, expect, it } from 'vitest';
import { createOrder, makeReference } from './orders';

describe('orders', () => {
	it('makes readable references', () => {
		expect(makeReference(() => 0)).toBe('ICB27-AAAAA');
		expect(makeReference()).toMatch(/^ICB27-[A-Z2-9]{5}$/);
	});

	it('prices the order from site content, not from input', () => {
		const o = createOrder(
			{ ticketType: 'table', quantity: 2, currency: 'ETB' },
			{ name: 'A', email: 'a@example.com', phone: '+251' },
			'sandbox'
		);
		expect(o.total).toBe(300000);
		expect(o.seats).toBe(20);
	});
});
