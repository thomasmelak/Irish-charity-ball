import type { PricedOrder } from '#lib/pricing.ts';

export type Buyer = { name: string; email: string; phone: string; organisation?: string };

export type Order = PricedOrder & {
	/** Short reference guests can quote at the door, e.g. ICB27-7K3QD. */
	reference: string;
	buyer: Buyer;
	provider: string;
	/** Seating preference picked on the ballroom plan, e.g. "Table 12, seat 4". Confirmed by the committee. */
	seating?: string;
	createdAt: string;
};

export type PaymentStatus = 'paid' | 'pending' | 'failed' | 'cancelled';

/**
 * Every payment provider implements this. The ticket pages only talk to this
 * interface, so StarPay (or Chapa, Telebirr, Stripe...) can be swapped in without
 * touching them. The site is static, so anything that needs a secret key lives in
 * the provider's own hosted checkout or a small serverless function, never here.
 */
export interface PaymentProvider {
	readonly id: string;
	/** Shown to the buyer under the pay button. */
	readonly description: string;
	/** False when the provider is not set up yet; the checkout then explains how else to pay. */
	isConfigured(): boolean;
	/** Starts payment and returns the URL to send the buyer to. */
	startCheckout(order: Order, urls: { returnUrl: string; cancelUrl: string }): Promise<string>;
}
