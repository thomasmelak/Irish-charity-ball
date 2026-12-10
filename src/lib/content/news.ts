import type { Source } from './types';

/** Newest first. Set `pending` to show a highlighted placeholder instead of text. */
export type NewsItem = { when: string; title: string; paragraphs: string[]; sources: Source[]; pending?: boolean };

export const news: NewsItem[] = [
	{
		when: '17 November 2026',
		title: 'A new Irish ambassador in Addis Ababa',
		paragraphs: [
			'Ambassador Ciarán Madden presented his credentials to President Taye Atske Selassie. He described the Addis Ababa mission as Ireland’s largest embassy and said that “initiatives to strengthen cultural ties will take place soon.”'
		],
		sources: [
			{ label: 'Embassy of Ireland, Ethiopia', url: 'https://www.ireland.ie/en/ethiopia/addisababa/' },
			{ label: 'Ethiopian News Agency', url: 'https://allafrica.com/stories/202611180047.html' }
		]
	},
	{
		when: 'Since July 2026',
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
			{ label: 'DFA embassy news, 2015', url: 'https://dfa.ie/irish-embassy/ethiopia/news-and-events/2015/' },
			{ label: 'DFA embassy news archive', url: 'https://dfa.ie/irish-embassy/ethiopia/news-and-events/' }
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
