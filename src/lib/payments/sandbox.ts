import { resolve } from '$app/paths';
import type { PaymentProvider } from './types';

/**
 * A pretend payment page so the whole ticket flow can be shown and tested before
 * StarPay's sandbox is connected. Never takes money.
 */
export const sandboxProvider: PaymentProvider = {
	id: 'sandbox',
	description: 'Test mode: no money is taken.',
	isConfigured: () => true,
	async startCheckout(order) {
		return `${resolve('/tickets/test-payment')}?ref=${encodeURIComponent(order.reference)}`;
	}
};
