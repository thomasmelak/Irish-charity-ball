import { config } from '#lib/config.ts';
import { sandboxProvider } from './sandbox';
import { starpayProvider } from './starpay';
import type { PaymentProvider } from './types';

const providers: Record<string, PaymentProvider> = {
	sandbox: sandboxProvider,
	starpay: starpayProvider
};

/** The provider for new orders, chosen at build time by VITE_PAYMENT_PROVIDER. */
export const activeProvider = (): PaymentProvider => providers[config.paymentProvider] ?? sandboxProvider;

export type { PaymentProvider, Order, Buyer, PaymentStatus } from './types';
