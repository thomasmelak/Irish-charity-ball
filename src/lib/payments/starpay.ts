import { config } from '#lib/config.ts';
import type { PaymentProvider } from './types';

/**
 * StarPay (Dashen Bank's payment partner): card, mobile money and bank payments,
 * local and international, reconciled in StarPay's portal.
 *
 * PLACEHOLDER until StarPay shares its API docs and sandbox access.
 *
 * Creating a StarPay payment needs a secret key, which can't live in a static site.
 * So the browser posts the order to a small checkout function (VITE_STARPAY_CHECKOUT_URL),
 * which re-prices it, calls StarPay, and answers with StarPay's hosted checkout URL.
 * The contract for that function is in docs/PAYMENTS.md.
 *
 * If StarPay instead offers ready-made payment links per ticket type, this provider
 * can simply return the right link and no function is needed.
 */
export const starpayProvider: PaymentProvider = {
	id: 'starpay',
	description: 'Secure payment by StarPay: card, mobile money or bank.',
	isConfigured: () => Boolean(config.starpayCheckoutUrl),
	async startCheckout(order, urls) {
		const res = await fetch(config.starpayCheckoutUrl, {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify({
				reference: order.reference,
				ticketType: order.ticketType,
				quantity: order.quantity,
				currency: order.currency,
				buyer: order.buyer,
				seating: order.seating,
				returnUrl: urls.returnUrl,
				cancelUrl: urls.cancelUrl
			})
		});
		if (!res.ok) throw new Error(`Checkout could not start (${res.status})`);
		const { checkoutUrl } = (await res.json()) as { checkoutUrl?: string };
		if (!checkoutUrl) throw new Error('Checkout could not start (no payment page returned)');
		return checkoutUrl;
	}
};
