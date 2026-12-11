import { describe, expect, it } from 'vitest';
import { formatMoney, priceOrder } from './pricing';

describe('priceOrder', () => {
	it('prices individual tickets in birr', () => {
		const o = priceOrder({ ticketType: 'individual', quantity: 2, currency: 'ETB' });
		expect(o.total).toBe(33000);
		expect(o.seats).toBe(2);
	});

	it('prices a table in dollars', () => {
		const o = priceOrder({ ticketType: 'table', quantity: 1, currency: 'USD' });
		expect(o.total).toBe(1200);
		expect(o.seats).toBe(10);
	});

	it('rejects bad quantities and unknown types', () => {
		expect(() => priceOrder({ ticketType: 'individual', quantity: 0, currency: 'USD' })).toThrow();
		expect(() => priceOrder({ ticketType: 'table', quantity: 99, currency: 'USD' })).toThrow();
		expect(() => priceOrder({ ticketType: 'vip' as never, quantity: 1, currency: 'USD' })).toThrow();
	});
});

describe('formatMoney', () => {
	it('formats both currencies', () => {
		expect(formatMoney(1200, 'USD')).toBe('US$1,200');
		expect(formatMoney(150000, 'ETB')).toBe('150,000 birr');
	});
});
