/**
 * Build-time settings. The site is static (GitHub Pages), so these are baked in at
 * build time from .env locally or from repository variables in GitHub Actions.
 * Only public values belong here: never a secret key.
 */
const e = import.meta.env;

export const config = {
	draftMode: (e.VITE_DRAFT_MODE ?? 'true') !== 'false',
	paymentProvider: (e.VITE_PAYMENT_PROVIDER ?? 'sandbox') as 'sandbox' | 'starpay',
	starpayCheckoutUrl: e.VITE_STARPAY_CHECKOUT_URL ?? '',
	siteUrl: (e.VITE_SITE_URL ?? '').replace(/\/$/, '')
};
