import type { Source } from './types';

/**
 * Ireland & Ethiopia stories. Each one gets a card on the home page and its own
 * shareable page at /stories/<slug>. Only academic, museum and government sources.
 * To add a story, copy one block and give it a new slug.
 */
export type Story = {
	slug: string;
	when: string;
	title: string;
	paragraphs: string[];
	sources: Source[];
	image?: { name: string; alt: string };
	pending?: string;
	wide?: boolean;
};

export const stories: Story[] = [
	{
		slug: 'two-ancient-faiths',
		when: '4th and 5th centuries',
		title: 'Two ancient faiths, one celebration',
		paragraphs: [
			'Long before St Patrick reached Ireland, Christianity had taken root in the Ethiopian highlands. The kings of Aksum adopted the faith around 330 to 340 AD. Emperor Ezana was the first ruler in the world to put the cross on his coins, and Frumentius became the first bishop of Aksum.',
			'A century later Patrick, a young Briton once enslaved in Ireland, returned as a missionary. In both lands monasteries became centres of learning and of beautiful handmade books. Each March the ball brings these two old traditions to one table.'
		],
		sources: [
			{ label: 'Seland, African Archaeological Review, 2014', url: 'https://link.springer.com/article/10.1007/s10437-014-9172-5' },
			{ label: 'Metropolitan Museum of Art', url: 'https://www.metmuseum.org/essays/african-christianity-in-ethiopia' },
			{ label: 'Royal Irish Academy', url: 'https://confessio.ie/more/article_kelly' },
			{ label: 'CELT, University College Cork', url: 'https://celt.ucc.ie/published/L201060/header.html' }
		]
	},
	{
		slug: 'ethiopian-treasures-in-dublin',
		when: '1769 to 1777',
		title: 'Ethiopian treasures in the heart of Dublin',
		paragraphs: [
			'The Chester Beatty in Dublin cares for books made by Ethiopian scribes and painters. One is a Miracles of Mary, written in Geʿez between 1769 and 1777, with 43 stories and 48 paintings. Another is an 18th-century book of the Gospels illustrated with 31 scenes from the life of Christ.',
			'Ethiopia’s Christian art is among the oldest and richest in the world, and Ireland’s capital is one of the places where it is studied.'
		],
		sources: [
			{ label: 'Princeton PEMM project', url: 'https://pemm.princeton.edu/en-us/manuscripts/CBD914' },
			{ label: 'Beta maṣāḥǝft, University of Hamburg', url: 'https://betamasaheft.eu/CBD912' }
		]
	},
	{
		slug: 'dublin-brothers',
		when: '1838',
		title: 'The Dublin brothers who travelled to Ethiopia',
		paragraphs: [
			'In 1838 two young brothers landed at Massawa on the Red Sea to begin a decade in Ethiopia. Antoine and Arnaud d’Abbadie were born in Dublin to an Irish mother and a French Basque father.',
			'Speaking in Addis Ababa in 2014, President Michael D. Higgins used their story to show that the ties between the two countries “go back much further” than modern diplomacy.'
		],
		sources: [
			{ label: 'President of Ireland, speech in Addis Ababa, 2014', url: 'https://president.ie/media-library/speeches/speech-at-a-reception-hosted-by-ambassador-aidan-ohara' }
		]
	},
	{
		slug: 'a-small-nation-speaks-up',
		when: '1935 to 1936',
		title: 'A small nation speaks up',
		paragraphs: [
			'When Mussolini’s Italy invaded Ethiopia, Ireland was a young state with a small voice, and Éamon de Valera used it. On 16 September 1935 he told the League of Nations: “The final test of the League and all that it stands for has come.”',
			'In July 1936, after Emperor Haile Selassie’s own appeal, de Valera urged the nations to “read the speech delivered here by the Emperor of Ethiopia.” As a small nation, he said, the Irish might feel “more sensitive than others to the plight of Ethiopia.”'
		],
		sources: [
			{ label: 'Documents on Irish Foreign Policy no. 279', url: 'https://www.difp.ie/volume-4/1935/speech-by-de-valera-at-league/1648/' },
			{ label: 'no. 347', url: 'https://www.difp.ie/volume-4/1936/failure-of-the-league-of-nations/1716/' }
		]
	},
	{
		slug: 'remembering-hunger-together',
		when: '1984 to 1985',
		title: 'Remembering hunger together',
		paragraphs: [
			'Ireland carries its own memory of famine. When drought and famine struck Ethiopia in 1984 and 1985, Irish people felt it deeply. By October 1984 the Government and Irish agencies had sent money, volunteers and medical supplies, and Irish farmers had given grain worth £50,000.',
			'President Higgins later linked Band Aid and Live Aid to this shared Irish understanding of famine. That solidarity is remembered on both sides, and it grew into something lasting.'
		],
		sources: [
			{ label: 'Dáil Éireann, 25 Oct 1984', url: 'https://www.oireachtas.ie/ga/debates/debate/dail/1984-10-25/14/' },
			{ label: 'President of Ireland, 2014', url: 'https://president.ie/media-library/speeches/speech-at-a-reception-hosted-by-ambassador-aidan-ohara' }
		]
	},
	{
		slug: 'thirty-years-as-partners',
		when: '1994 to today',
		title: 'Thirty years as partners',
		paragraphs: [
			'Ireland opened its embassy in Addis Ababa in 1994, and in 2008 Síle Maguire became the first resident Irish ambassador. In 2024 the two countries marked 30 years of diplomatic relations with a visit by the Tánaiste.',
			'Ethiopia is home to Ireland’s largest development partnership in the world, working with Ethiopian government, UN and civil society partners on food, health, gender equality and governance.'
		],
		sources: [
			{ label: 'Ireland.ie, embassy history', url: 'https://api.ireland.ie/en/ethiopia/addisababa/about/embassy-history/' },
			{ label: 'Ireland.ie', url: 'https://api.ireland.ie/en/ethiopia/irelands-relationship-with-ethiopia/' },
			{ label: 'Department of Foreign Affairs, 2024', url: 'https://www.gov.ie/en/department-of-foreign-affairs/press-releases/t%C3%A1naiste-meets-ethiopian-president-and-prime-minister/' },
			{ label: 'Ireland.ie, development programme', url: 'https://api.ireland.ie/en/ethiopia/development-programme/' }
		]
	},
	{
		slug: 'learning-side-by-side',
		when: '2018 to today',
		title: 'Learning side by side',
		paragraphs: [
			'Some of the strongest ties are between classrooms. Since 2018 University College Dublin and Wolaita Sodo University have shared a €2.1 million programme on community resilience, led jointly by Dr Pat Gibbons and Dr Berhanu Kuma. UCD and Addis Ababa University now train humanitarian workers together.',
			'SETU has spent ten years researching with Wolaita Sodo. As SETU’s Dr David Ryan put it, the work “is just as relevant in the southeast of Ireland as it is in southwest Ethiopia.”'
		],
		sources: [
			{ label: 'UCD News, 2018', url: 'https://www.ucd.ie/newsandopinion/news/2018/february/14/horizon2020programmetohelpbuildresilientcommunitiesinethiopia' },
			{ label: 'UCD Global', url: 'https://www.ucd.ie/globalengagement/newsandevents/fromdublintoaddis' },
			{ label: 'SETU', url: 'https://www.setu.ie/news/setu-celebrates-ten-years-of-successful-research-collaborations-with-african-universities' }
		]
	},
	{
		slug: 'every-march-in-addis',
		when: 'Every March in Addis',
		title: 'Ní neart go cur le chéile',
		wide: true,
		image: { name: 'tote-irish-flag-addis', alt: 'A tote bag with the Irish flag, held up on a street in Addis Ababa at night' },
		paragraphs: [
			'Every year around St Patrick’s Day, Irish and Ethiopian friends gather in Addis Ababa for dinner, music, dancing and a silent auction, and the night’s proceeds go to an Ethiopian organisation doing remarkable work. The Irish embassy describes the ball as enjoyed by over 600 people each year. It is a celebration first, and a partnership always.'
		],
		pending: 'The year of the first ball and how the Irish Society of Ethiopia began.',
		sources: [
			{ label: 'Department of Foreign Affairs, Irish community in Ethiopia', url: 'https://dfa.ie/irish-embassy/ethiopia/our-role/irish-community/' }
		]
	}
];

export const storyBySlug = (slug: string) => stories.find((s) => s.slug === slug);
