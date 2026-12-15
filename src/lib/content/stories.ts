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
		slug: 'painted-gospels',
		when: 'First millennium',
		title: 'Two treasures of the painted Gospels',
		paragraphs: [
			'High in the hills near Adwa, the monks of Abba Garima monastery have cared for their Gospel books for well over a thousand years. Carbon dating carried out in 2012 places the oldest of the Garima Gospels between about 330 and 660 AD, which makes them among the oldest illuminated Gospel books known anywhere. They include the earliest surviving set of portraits of the four evangelists. Tradition says that God held the sun in the sky so that Abba Garima could finish writing in a single day.',
			'Some centuries later, around the year 800, monks of St Columba’s community, probably on Iona, made the Book of Kells. It has been cared for at Trinity College Dublin since the 17th century.',
			'Two old Christian lands, two of the world’s great painted books.'
		],
		sources: [
			{ label: 'Bausi, review of McKenzie and Watson, The Garima Gospels, Aethiopica 20, University of Hamburg, 2017', url: 'https://journals.sub.uni-hamburg.de/aethiopica/article/download/1089/1078/3169' },
			{ label: 'University of Oxford, Garima Gospels exhibition, 2017', url: 'https://ox.ac.uk/node/514019' },
			{ label: 'Trinity College Dublin Library, Book of Kells', url: 'https://www.tcd.ie/library/research-collections/book-of-kells.php' }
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
		slug: 'ireland-fellows',
		when: 'Since 1974',
		title: 'Ethiopian fellows in Irish universities',
		paragraphs: [
			'For fifty years the Ireland Fellows Programme has brought professionals from partner countries to study for a master’s degree in Ireland. Almost 4,000 Fellows from over 90 countries have taken part since 1974, and Ethiopia has been one of the countries taking part. Ethiopian alumni have their own network, the Ethiopia Irish Alumni Association.',
			'Hikmet Abdella was a Fellow in 2003 to 2004. She studied business and information systems at UCD’s Smurfit Business School, became one of the first Ethiopian staff at the Irish Embassy, and now works in government. Her advice to new Fellows: “Make the most of your time outside of your country.”',
			'In 2026, Ireland Fellow Alemi Desta spoke on the Embassy’s podcast about studying at UCD and the “shared values between Ireland and Ethiopia”.'
		],
		sources: [
			{ label: 'Ireland.ie, Ireland Fellows Programme', url: 'https://www.ireland.ie/en/ireland-fellows-programme/ireland-fellows-programme-overview/' },
			{ label: 'Ireland Fellows Programme 1974–2024, 50th anniversary book, Irish Aid and ICOS (PDF)', url: 'https://iaf-static.netlify.app/sites/default/files/newsletters/pdfs/ireland_fellows_programme_book_1974-2024.pdf' },
			{ label: 'Ireland.ie, Diplomatic Éirewaves', url: 'https://www.ireland.ie/en/ethiopia/addisababa/news-and-events/news-archive/diplomatic-%C3%A9irewaves-podcast/' }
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
			{ label: 'Ireland.ie, embassy history', url: 'https://www.ireland.ie/en/ethiopia/addisababa/about/embassy-history/' },
			{ label: 'Ireland.ie', url: 'https://www.ireland.ie/en/ethiopia/irelands-relationship-with-ethiopia/' },
			{ label: 'Department of Foreign Affairs, 2024', url: 'https://www.gov.ie/en/department-of-foreign-affairs/press-releases/t%C3%A1naiste-meets-ethiopian-president-and-prime-minister/' },
			{ label: 'Ireland.ie, development programme', url: 'https://www.ireland.ie/en/ethiopia/development-programme/' }
		]
	},
	{
		slug: 'state-visit-2014',
		when: 'November 2014',
		title: 'A state visit for twenty years of friendship',
		paragraphs: [
			'To mark twenty years of diplomatic relations, President Michael D. Higgins began his African state visit in Ethiopia in November 2014. He met the President and the Prime Minister, and the two governments agreed new accords on taxation, air transport and cooperation, and began work on a twenty-year roadmap for the relationship.',
			'In Africa Hall, the historic home of the UN Economic Commission for Africa in Addis Ababa, the President said that “relationships with African countries have long formed an important strand of Ireland’s foreign policy.” He went on to Mekelle and the hills of Tigray, met the Chairperson of the African Union Commission, and ended his visit at the Hamlin Fistula Hospital in Addis Ababa.'
		],
		sources: [
			{ label: 'President of Ireland, address at the UN Economic Commission for Africa, 5 Nov 2014', url: 'https://president.ie/media-library/speeches/independence-and-inter-dependence-in-africa-address-to-the-un-economic-comm' },
			{ label: 'DFA, visit by the President of Ireland to Ethiopia, 2014 (archived)', url: 'https://www.dfa.ie/irish-embassy/ethiopia/news-and-events/2014/visit-by-the-president-of-ireland-to-ethiopia/' },
			{ label: 'President of Ireland, speech at a reception in Addis Ababa, 2014', url: 'https://president.ie/media-library/speeches/speech-at-a-reception-hosted-by-ambassador-aidan-ohara' }
		]
	},
	{
		slug: 'direct-flight-2015',
		when: 'June 2015',
		title: 'Addis Ababa to Dublin, direct',
		paragraphs: [
			'One of the agreements made during the 2014 state visit was an air transport agreement, which opened the way for direct flights between the two capitals. On 19 June 2015 Ethiopian Airlines began flying a Boeing 787 Dreamliner from Addis Ababa to Dublin and on to Los Angeles, three times a week. It was the first service linking Dublin and Los Angeles with Africa, and for the first time Irish and Ethiopian friends could travel between the two cities on one flight.'
		],
		sources: [
			{ label: 'DFA, visit by the President of Ireland to Ethiopia, 2014 (archived)', url: 'https://www.dfa.ie/irish-embassy/ethiopia/news-and-events/2014/visit-by-the-president-of-ireland-to-ethiopia/' },
			{ label: 'Ethiopian Airlines (state-owned), press release, 19 June 2015', url: 'https://corporate.ethiopianairlines.com/Press-release-open-page/ethiopian-starts-flights-to-dublin-and-los-angeles-the-first-service-linking-the-two-cities-with-africa--19-june-2015' }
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
		slug: 'partnership-2026',
		when: 'February 2026',
		title: 'A partnership that keeps growing',
		paragraphs: [
			'On 18 February 2026, in Addis Ababa, Ireland’s Minister of State Neale Richmond and Ethiopia’s State Minister for Foreign Affairs, Hadera Abera, signed a Memorandum of Understanding to widen cooperation between the two countries. Ethiopia’s State Minister said the relationship now “extends beyond humanitarian efforts and into vital areas like business and investment.”',
			'Minister Richmond described the Embassy in Addis Ababa as Ireland’s largest diplomatic mission in Africa and one of its five largest anywhere in the world. Thirty-two years after the Embassy opened, the friendship is wider than ever: health, education, business, culture and, every March, a ballroom full of friends.'
		],
		sources: [
			{ label: 'Ethiopian News Agency, 18 Feb 2026', url: 'https://www.ena.et/web/eng/w/eng_8339202' },
			{ label: 'Department of Foreign Affairs, 18 Feb 2026', url: 'https://www.gov.ie/en/department-of-foreign-affairs/press-releases/minister-richmond-announces-funding-for-maternal-and-child-health-and-to-tackle-gender-based-violence-in-ethiopia/' }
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
			{ label: 'Ireland.ie, New to Ethiopia', url: 'https://www.ireland.ie/en/ethiopia/addisababa/services/new-to-ethiopia/' }
		]
	}
];

export const storyBySlug = (slug: string) => stories.find((s) => s.slug === slug);
