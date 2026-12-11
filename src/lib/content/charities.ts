import { tbc, type Copy, type Source } from './types';

export const featuredCharity = {
	year: 2026,
	name: 'Mela For Her',
	image: 'programme-2026-mela-for-her',
	imageAlt: 'Page from the 2026 ball programme introducing Mela For Her',
	paragraphs: [
		'Mela For Her is a women’s social enterprise, founded in 2020, where more than 85% of the staff are women. Mela means “solution” in Amharic. It provides reusable pads and pants together with education, so that girls can stay in school and women can stay at work, and it campaigns for better menstrual health across Ethiopia.',
		'Its reusable products also tackle waste: 90% of disposable pads are plastic and take at least 500 years to decompose.'
	],
	raised: tbc('amount') as Copy,
	quote: tbc('A short quote from Mela For Her on what the money made possible.') as Copy,
	source: 'the 2026 ball programme'
};

export type CharityYear = {
	year: string;
	name: Copy;
	what: Copy;
	raised: Copy;
	detail?: { paragraphs: string[]; image: string; imageAlt: string; centres?: string[] };
};

export const charityYears: CharityYear[] = [
	{ year: '2027', name: tbc("This year's charity"), what: 'Announced soon', raised: 'Your ticket counts' },
	{
		year: '2026',
		name: 'Mela For Her',
		what: 'Reusable menstrual products and education for women and girls',
		raised: tbc('amount')
	},
	{
		year: '2025',
		name: 'TAPCCO',
		what: 'Tesfa Addis Parents Children Cancer Organisation: care for children with cancer and their families in Addis Ababa, Gondar, Jimma and Mekele',
		raised: tbc('amount'),
		detail: {
			paragraphs: [
				'Founded in 2012, TAPCCO works so that children with cancer in Ethiopia get treatment and are cured. From its four centres it supports children and their families through treatment and follow-up, with a home away from home, food and transport. Tesfa means hope.'
			],
			image: 'programme-2025-tapcco',
			imageAlt: 'The 2025 ball programme introducing TAPCCO',
			centres: ['Addis Ababa', 'Gondar', 'Jimma', 'Mekele']
		}
	},
	{
		year: '2024',
		name: 'AWSAD',
		what: 'Association for Women’s Sanctuary and Development: safe houses for women and girls who have survived violence, and support in seeking justice',
		raised: tbc('€45,000, to confirm')
	},
	{ year: '2020–23', name: 'Paused for Covid', what: 'The ball returned in 2024', raised: '' },
	{ year: '2018', name: tbc('Local charities'), what: '650 guests at the Sheraton', raised: tbc('amount') },
	{
		year: 'Earlier',
		name: tbc('Charities from earlier years'),
		what: tbc('Names and years from old programmes'),
		raised: ''
	}
];

export const charityTotal = {
	amount: tbc('Total raised since the first ball') as Copy,
	since: tbc('the year of the first ball') as Copy,
	note: 'Records show the ball dates back to at least 2015.'
};

export type { Source };
