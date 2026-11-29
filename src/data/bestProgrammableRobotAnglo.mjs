/**
 * Copy and SEO metadata for /en/, /uk/, /ca/ best-programmable-robot-for-kids.
 * Native Astro pages per market (not post-build mirror) — see scripts/mirror-en-to-uk-ca.mjs KEEP_IF_PRESENT.
 */
import { fmtMarketPrice } from '../lib/amazonMarket.mjs';
import amazonUk from './amazon-latest-uk.json';

function ukBand(ids) {
	const items = amazonUk.items || {};
	const bits = ids
		.map((asin) => items[asin])
		.filter((r) => r?.prix != null)
		.map((r) => fmtMarketPrice(r.prix, 'uk'));
	if (!bits.length) return '';
	return bits.join('–');
}

const ukBotley = ukBand(['B083T5G5ZK', 'B083T58PKM']);
const ukMbot = amazonUk.items?.B07XR98YYQ?.prix != null ? fmtMarketPrice(amazonUk.items.B07XR98YYQ.prix, 'uk') : '';
const ukMbot2 = amazonUk.items?.B0919F9CKS?.prix != null ? fmtMarketPrice(amazonUk.items.B0919F9CKS.prix, 'uk') : '';

export const BEST_PROGRAMMABLE_ROBOT_ANGLO = {
	us: {
		prefix: '/en/',
		htmlLang: 'en',
		market: 'us',
		title: 'Best programmable coding robots for kids (2026): US parent guide, grades 1–8',
		description:
			'Compare Botley 2.0, Makeblock mBot/mBot2, Codey Rocky and ELEGOO for American families. Amazon.com (roboteducatif-20), block coding, elementary & middle school grades, USD price bands.',
		updated: '29 November 2026',
		intro: `This page is written for <strong>parents and teachers in the United States</strong> choosing a <strong>STEM coding robot</strong> for children in <strong>grades 1–8</strong> (about ages 6–14). Listings open on <strong>Amazon.com</strong> with affiliate tag <strong>roboteducatif-20</strong>. Sales tax is calculated at checkout and varies by state — the comparison table uses our last US Creators API snapshot in <strong>USD</strong> when an ASIN is in the feed; otherwise use typical fall 2026 bands: Botley 2.0 about <strong>$70–$85</strong>, Makeblock mBot about <strong>$85–$110</strong>, mBot2 about <strong>$150–$190</strong>.`,
		specsLead:
			'Manufacturer specs below (October 2026). Before you checkout on Amazon.com, confirm today’s <strong>USD</strong> price and whether the box lists a US power adapter.',
		giftBullets: [
			'Order before <strong>Thanksgiving week</strong> if the robot is a Christmas gift — Prime can still slip on popular Makeblock SKUs in December.',
			'Districts that teach <strong>Scratch</strong> in grades 3–5 (common in CSTA-style curricula) usually pair well with mBot in mBlock; ask your child’s teacher which app the class already uses.',
			'Label lithium batteries for TSA if you fly — carry-on rules apply to robot packs with rechargeable packs.',
		],
		ageBullets: {
			young: 'Kindergarten and grades 1–2 — arrow-card or button robots, often <strong>no laptop</strong> on day one',
			mid: 'Grades 3–5 — Scratch-style blocks in mBlock, 20–40 minutes assembly with an adult',
			older: 'Grades 6–8 — <strong>Python</strong> on mBot2 / CyberPi, Wi‑Fi labs, science-fair depth',
			teen: 'High school with a mentor — Arduino C++ kits such as the ELEGOO Smart Robot Car V4',
		},
		specAgeMbot2: 'Upper elementary through middle school (grades 4–8)',
		mistakeDoc: 'no English quick-start guide or a UK/EU-only power brick in the shipment',
		closing: 'confirm today’s price on Amazon.com (plus your state sales tax)',
		compareTitle: 'Quick comparison — US grades 1–8',
		matchHeading: '1. Match the robot to your child’s grade band, not the box photo',
		criteriaHeading: '2. Three checks before you add to cart on Amazon.com',
		criteriaBody:
			'<strong>Software still updated</strong> (mBlock 5, LEGO Education apps), <strong>at least two sensor challenges</strong> (line follow, obstacle stop, light chase), and <strong>total cost</strong> including AA batteries, a USB cable and storage. If you pick Makeblock, preload <a href="/en/install-mblock-5-windows/">mBlock 5 on Windows</a> before unboxing — many US households use Windows 11 laptops for school.',
		specsHeading: 'Manufacturer specs (reference — not legal advice)',
		guidesHeading: '3. Age guides on this US site',
		guidesLead:
			'Each guide lists classroom-friendly session lengths and typical <strong>Amazon.com</strong> bundles. Start narrow, then open the main comparison again if you hesitate between mBot and mBot2.',
		mistakesHeading: 'Common mistakes we see in US homes',
		mistakesExtra: [
			'Assuming every “STEM” Amazon badge means block coding — read whether the child must type C++ on day one.',
			'Skipping driver install on Windows until December 24 — budget 45 minutes for Bluetooth pairing the first time.',
		],
		schoolsHeading: 'US classrooms and after-school clubs',
		schoolsBody:
			'Public libraries often run <strong>Hour of Code</strong> weeks in December; a home robot that uses the same block language as the library PC reduces friction. For <strong>Title I</strong> or PTA-funded STEM carts, favor kits with spare wheels and documented USB (not app-only) pairing so volunteers can reproduce setup. We do not quote state standards line by line — align purchases with whatever software your district’s <strong>computer science</strong> or <strong>technology</strong> teacher already licenses.',
		shortClosing:
			'<strong>Bottom line:</strong> the best programmable robot is the one your child will touch twice a week — clear software, varied challenges, honest budget. Pick a grade-level guide, then verify the live <strong>USD</strong> price on Amazon.com.',
	},
	uk: {
		prefix: '/uk/',
		htmlLang: 'en-GB',
		market: 'uk',
		title: 'Best programmable robot for kids (2026): UK guide ages 5–14',
		description:
			'Botley 2.0, mBot, mBot2 and ELEGOO compared for UK homes. Amazon.co.uk prices in GBP (VAT included), Key Stage 1–3 tips and age guides.',
		updated: '4 November 2026',
		intro: `This hub helps <strong>UK families</strong> choose a <strong>programmable robot</strong> for children aged <strong>5–14</strong> (Key Stage 1 through Key Stage 3). Shop on <strong>Amazon.co.uk</strong>; displayed prices include VAT where Amazon lists them. Snapshot <strong>11 November 2026</strong>: Botley 2.0 from about <strong>${ukBotley || '£57–£68'}</strong>, Makeblock mBot about <strong>${ukMbot || '£48'}</strong>, mBot2 about <strong>${ukMbot2 || '£115'}</strong> — always re-check the live listing.`,
		specsLead:
			'Manufacturer specs below (October 2026). Our comparison table uses <strong>GBP</strong> from the Amazon.co.uk feed when the ASIN is in that snapshot.',
		giftBullets: [
			'Order early in December — Royal Mail and courier cut-offs bite before Christmas; Prime delivery is not guaranteed on every kit.',
			'If the school mentions <strong>Key Stage 2 computing</strong>, block-based kits such as mBot fit the national curriculum angle without extra software licences.',
		],
		ageBullets: {
			young: 'Ages 5–7 — short sessions, often <strong>no screen</strong>',
			mid: 'Ages 8–10 — Scratch-style blocks in mBlock, 15–30 min assembly',
			older: 'Ages 10–14 — <strong>Python</strong> on mBot2, Wi‑Fi projects, longer challenges',
			teen: 'Ages 13+ with an adult — Arduino C++ kits such as the ELEGOO car',
		},
		specAgeMbot2: 'Key Stage 2–3 (Makeblock curriculum)',
		mistakeDoc: 'no UK English documentation or a US-only plug in the box',
		closing: 'confirm today’s price on Amazon.co.uk (VAT included)',
		compareTitle: 'Quick comparison (ages 5–14)',
		matchHeading: '1. Match the robot to the child, not the marketing',
		criteriaHeading: '2. Three criteria that matter',
		criteriaBody:
			'<strong>Software still maintained</strong> (tutorials, community), <strong>at least two types of challenge</strong> (line follow, obstacle, light…), and <strong>total budget</strong> including batteries and storage. If you choose Makeblock, start with <a href="/uk/install-mblock-5-windows/">installing mBlock 5 on Windows</a>.',
		specsHeading: 'Manufacturer specs (reference)',
		guidesHeading: '3. Age guides on this site',
		guidesLead: '',
		mistakesHeading: 'Common mistakes',
		mistakesExtra: [],
		schoolsHeading: '',
		schoolsBody: '',
		shortClosing:
			'<strong>In short:</strong> the best robot is the one that will actually be used — clear software, varied challenges, honest budget. Start from an age guide, then confirm today’s price on Amazon.co.uk.',
	},
	ca: {
		prefix: '/ca/',
		htmlLang: 'en-CA',
		market: 'ca',
		title: 'Best programmable robot for kids (2026): Canada guide ages 5–14',
		description:
			'Coding robots for Canadian families: mBot, mBot2, Botley and ELEGOO with Amazon.ca links. Grades 1–8, STEM programmes and CAD pricing notes.',
		updated: '4 November 2026',
		intro:
			'This page targets <strong>Canadian households</strong> shopping on <strong>Amazon.ca</strong> (Ontario, Quebec, BC, Alberta and other provinces). Prices in the table appear in <strong>CAD</strong> when our feed lists them; at checkout Amazon adds <strong>GST/HST/PST</strong> depending on your province. Typical listings we see in autumn 2026: Botley 2.0 around <strong>CA$75–CA$95</strong>, mBot around <strong>CA$85–CA$110</strong>, mBot2 around <strong>CA$150–CA$185</strong> — verify on the product page before buying.',
		specsLead:
			'Specs from manufacturers (October 2026). Cross-border US listings do not include Canadian duties — stay on Amazon.ca for STEM classroom and home use.',
		giftBullets: [
			'Holiday shipping to rural addresses often needs an extra week — factor in Canada Post or courier delays.',
			'Many provinces fund <strong>STEM</strong> kits through school boards; keep the receipt if your child’s teacher runs a robotics club.',
		],
		ageBullets: {
			young: 'Grades 1–3 — short sessions, often <strong>no screen</strong>',
			mid: 'Grades 4–6 — Scratch-style blocks, first sensors, bilingual instructions when available',
			older: 'Grades 7–8 — <strong>Python</strong>, Wi‑Fi projects, science-fair depth',
			teen: 'Secondary school with an adult — Arduino C++ kits such as the ELEGOO car',
		},
		specAgeMbot2: 'Upper elementary / junior high (Makeblock curriculum)',
		mistakeDoc: 'a US-only power adapter without a compatible Canadian plug',
		closing: 'confirm today’s price on Amazon.ca including provincial tax',
		compareTitle: 'Quick comparison (ages 5–14)',
		matchHeading: '1. Match the robot to the child, not the marketing',
		criteriaHeading: '2. Three criteria that matter',
		criteriaBody:
			'<strong>Software still maintained</strong> (tutorials, community), <strong>at least two types of challenge</strong> (line follow, obstacle, light…), and <strong>total budget</strong> including batteries and storage. If you choose Makeblock, start with <a href="/ca/install-mblock-5-windows/">installing mBlock 5 on Windows</a>.',
		specsHeading: 'Manufacturer specs (reference)',
		guidesHeading: '3. Age guides on this site',
		guidesLead: '',
		mistakesHeading: 'Common mistakes',
		mistakesExtra: [],
		schoolsHeading: '',
		schoolsBody: '',
		shortClosing:
			'<strong>In short:</strong> the best robot is the one that will actually be used — clear software, varied challenges, honest budget. Start from an age guide, then confirm today’s price on Amazon.ca.',
	},
};