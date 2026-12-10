import { tbc, type Copy } from './types';

export const whySponsor = [
	{ title: 'Be seen', text: 'Your brand on the entrance backdrop, the printed programme, the screens in the ballroom, this website and our Instagram.' },
	{ title: 'Bring your team', text: 'Complimentary tickets for your guests, a great evening to thank staff and clients.' },
	{ title: 'Give back', text: 'Stand with an Ethiopian organisation doing vital work, alongside the Irish community and its friends.' }
];

export const sponsorTiers: { name: string; amount: Copy; benefits: string[] }[] = [
	{
		name: 'Headline partner',
		amount: tbc('US$ amount'),
		benefits: ['Logo first on the backdrop, programme and website', 'A reserved table of 10', 'Thanked from the stage']
	},
	{ name: 'Gold sponsor', amount: tbc('US$ amount'), benefits: ['Logo on the backdrop, programme and website', '5 complimentary tickets'] },
	{ name: 'Silver sponsor', amount: tbc('US$ amount'), benefits: ['Logo in the programme and on the website', '2 complimentary tickets'] },
	{
		name: 'In-kind partner',
		amount: 'Goods or services',
		benefits: [
			'Drinks, flowers, printing, screens, travel, raffle prizes or auction lots',
			'Logo in the programme and on the website',
			'Complimentary tickets by value'
		]
	}
];

export const pastSponsors = [
	'Sheraton Addis', 'Heineken', 'Dashen Bank', 'Jameson', 'IDS', 'Pepsi', 'Marathon Drinks',
	'Emirates', 'Makush Gallery', 'Aster Florists', 'Tona Coffee', 'Cactus', 'CR2'
];

export const footerSponsors = 'Sheraton Addis, Heineken, Dashen Bank, Jameson, IDS, Pepsi, Marathon and Makush Gallery';
