import { tbc, type Copy } from './types';

/**
 * The details the committee changes most often live here.
 * Anything wrapped in tbc(...) shows as a highlighted placeholder in draft mode.
 */
export const event = {
	name: "St. Patrick's Day Charity Ball 2027",
	shortName: 'Irish Charity Ball',
	society: 'The Irish Society of Ethiopia',
	dateLabel: 'Saturday 20 March 2027',
	/** Countdown target: 18:30 Addis Ababa time (UTC+3). */
	startsAt: '2027-03-20T18:30:00+03:00',
	venue: 'Sheraton Addis',
	time: tbc('6:30pm till late') as Copy,
	/** This year's charity partner. Replace with the name once announced. */
	charityPartner: tbc("this year's charity partner") as Copy,
	instagram: {
		handle: '@irishsocietyethiopia',
		url: 'https://www.instagram.com/irishsocietyethiopia/'
	},
	contactEmail: null as string | null,
	storiesEmail: null as string | null,
	sponsorshipEmail: null as string | null,
	/** When false, the ticket buttons link to the contact route instead of online checkout. */
	onlineSalesOpen: true
};

export type TicketTypeId = 'individual' | 'table';
export type Currency = 'USD' | 'ETB';

export type TicketType = {
	id: TicketTypeId;
	name: string;
	label?: string;
	/** Whole units (dollars, birr). Server-side checkout prices come from here. */
	price: Record<Currency, number>;
	/** True while the price is still last year's and awaits committee sign-off. */
	priceTbc: boolean;
	seats: number;
	perks: string[];
	cta: string;
	maxQuantity: number;
};

export const ticketTypes: TicketType[] = [
	{
		id: 'individual',
		name: 'Individual ticket',
		price: { USD: 130, ETB: 16500 },
		priceTbc: true,
		seats: 1,
		perks: [
			'Three-course dinner with Irish and Ethiopian dishes',
			'Drinks, a live band, céilí dancing and a DJ',
			'The silent auction and raffle'
		],
		cta: 'Buy individual ticket',
		maxQuantity: 9
	},
	{
		id: 'table',
		name: 'Table of 10',
		label: 'Best for groups',
		price: { USD: 1200, ETB: 150000 },
		priceTbc: true,
		seats: 10,
		perks: [
			'Everything in the individual ticket, for ten guests',
			'Your own reserved table',
			'A great way for companies to support the cause'
		],
		cta: 'Reserve a table',
		maxQuantity: 5
	}
];

export const currencies: Record<Currency, { label: string; symbol: string }> = {
	USD: { label: 'US dollars', symbol: 'US$' },
	ETB: { label: 'Ethiopian birr', symbol: 'birr' }
};

export const ticketInfo = {
	howToPay: 'Payment in US$ or birr, by cash, card or bank transfer, or online right here.',
	buyInPerson: tbc(
		'Dates, times and places for in-person ticket sales, for example at the Sheraton and the ICS Farmers Market.'
	) as Copy,
	dressCode: 'Dress to impress. A touch of green is always welcome.'
};

export const evening = [
	{
		title: 'Dinner',
		text: "Last year's menu brought Ireland to the table: Galway Guinness beef stew, Shannon shepherd's pie and Waterford fish and chips, alongside eggplant parmigiana and braised cabbage, potatoes and lentils. Dessert was a trio of éclair, apple crumble and chocolate gâteau.",
		pending: tbc('2027 menu') as Copy
	},
	{
		title: 'Music and dancing',
		text: 'A live band leads the céilí, so no one stays in their seat for long, and a DJ keeps the dance floor full until late.',
		pending: tbc('Band and DJ names') as Copy
	},
	{
		title: 'Silent auction and raffle',
		text: 'Bid on your phone during the evening for artwork, travel and more. Every birr raised goes to the charity partner. Winning bids are paid at the Dashen Bank desk on the night.',
		pending: tbc('Auction link and prize list') as Copy
	}
];
