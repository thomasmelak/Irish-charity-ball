import type { Source } from './types';

/** Newest first. Set `pending` to show a highlighted placeholder instead of text. */
export type NewsItem = { when: string; title: string; paragraphs: string[]; sources: Source[]; pending?: boolean };

export const news: NewsItem[] = [
	{
		when: '17 November 2026',
		title: 'A new Irish ambassador in Addis Ababa',
		paragraphs: [
			'Ambassador Ciarán Madden presented his credentials to President Taye Atske Selassie. He described the Addis Ababa mission as Ireland’s largest embassy in Africa and said that “initiatives to strengthen cultural ties will take place soon.”'
		],
		sources: [
			{ label: 'Embassy of Ireland, Ethiopia', url: 'https://www.ireland.ie/en/ethiopia/addisababa/' },
			{ label: 'Ethiopian News Agency', url: 'https://allafrica.com/stories/202611180047.html' }
		]
	},
	{
		when: '18 February 2026',
		title: 'Ireland and Ethiopia sign a new partnership agreement',
		paragraphs: [
			'In Addis Ababa, Ireland’s Minister of State for International Development and Diaspora, Neale Richmond, and Ethiopia’s State Minister for Foreign Affairs, Hadera Abera, signed a Memorandum of Understanding to widen cooperation between the two countries. Speaking for Ethiopia, the State Minister said the partnership now “extends beyond humanitarian efforts and into vital areas like business and investment.”',
			'On the same visit Ireland committed €5 million in 2026 for mothers’ and newborns’ health, through Ethiopia’s own health plan, and €2 million to prevent gender-based violence and support survivors. The Minister also opened a clinic and counselling rooms at a safe house in Addis Ababa.'
		],
		sources: [
			{ label: 'Department of Foreign Affairs, 18 Feb 2026', url: 'https://www.gov.ie/en/department-of-foreign-affairs/press-releases/minister-richmond-announces-funding-for-maternal-and-child-health-and-to-tackle-gender-based-violence-in-ethiopia/' },
			{ label: 'Ethiopian News Agency, 18 Feb 2026', url: 'https://www.ena.et/web/eng/w/eng_8339202' }
		]
	},
	{
		when: 'Summer 2026',
		title: 'Listen: Diplomatic Éirewaves',
		paragraphs: [
			'The Embassy’s own podcast puts Ethiopian voices at the centre of the friendship. Episode 2 features Ireland Fellow Alemi Desta on studying at UCD and the “shared values between Ireland and Ethiopia”. Episode 6 meets 18-year-old Netanya Edilu, “Ambassador for a Day”.'
		],
		sources: [
			{ label: 'Ireland.ie, Diplomatic Éirewaves', url: 'https://www.ireland.ie/en/ethiopia/addisababa/news-and-events/news-archive/diplomatic-%C3%A9irewaves-podcast/' }
		]
	},
	{
		when: 'Every March',
		title: 'Ethiopian landmarks go green',
		paragraphs: [
			'On St Patrick’s Day 2015 the Axum stelae were lit green for the first time, in the city where Ethiopia’s Christian kingdom began. In 2018 the Lion of Judah monument in Addis Ababa went green too, joining landmarks around the world.'
		],
		sources: [
			{ label: 'DFA, Axum stelae go green, 2015', url: 'https://www.dfa.ie/irish-embassy/ethiopia/news-and-events/2015/axum-stelae-going-green-saint-patricks-day/' },
			{ label: 'DFA, The Lion goes green, press release, 13 March 2018 (PDF)', url: 'https://www.dfa.ie/media/missions/ethiopia/The-Lion-goes-green-for-St-Patricks-Day---Press-release-13-March-2018.pdf' }
		]
	},
	{
		when: 'Date to come',
		title: 'Embassy of Ireland book launch',
		paragraphs: ['Title, author, date and venue, with two or three lines on the book.'],
		sources: [],
		pending: true
	}
];
