import { ticketTypes, currencies, type Currency, type TicketTypeId } from './content/event';

export type OrderRequest = { ticketType: TicketTypeId; quantity: number; currency: Currency };

export type PricedOrder = OrderRequest & {
	unitPrice: number;
	total: number;
	seats: number;
	description: string;
};

export function formatMoney(amount: number, currency: Currency): string {
	const n = amount.toLocaleString('en-US');
	return currency === 'USD' ? `US$${n}` : `${n} ${currencies.ETB.symbol}`;
}

/** Prices always come from content/event.ts on the server, never from the browser. */
export function priceOrder(req: OrderRequest): PricedOrder {
	const type = ticketTypes.find((t) => t.id === req.ticketType);
	if (!type) throw new Error(`Unknown ticket type: ${req.ticketType}`);
	if (!(req.currency in currencies)) throw new Error(`Unsupported currency: ${req.currency}`);
	if (!Number.isInteger(req.quantity) || req.quantity < 1 || req.quantity > type.maxQuantity) {
		throw new Error(`Quantity must be between 1 and ${type.maxQuantity}`);
	}
	const unitPrice = type.price[req.currency];
	return {
		...req,
		unitPrice,
		total: unitPrice * req.quantity,
		seats: type.seats * req.quantity,
		description: `${req.quantity} × ${type.name}`
	};
}
