/**
 * Liens partenaires (/go/) par produit et marché Amazon — hors Amazon, max 2 par carte.
 * Single source of truth complémentaire à culturaUrl / partnerUrl dans products.json (marché FR).
 */

/** @typedef {{ href: string, label: string, go?: string }} PartnerLink */

/** Boutique ELEGOO régionale (Awin 61127). */
export const ELEGOO_GO_BY_MARKET = {
	fr: { href: '/go/aw-61127-062a870c89/', label: 'ELEGOO', go: 'awin' },
	us: { href: '/go/aw-61127-1e8516ac27/', label: 'ELEGOO', go: 'awin' },
	uk: { href: '/go/aw-61127-a8cb91a6ef/', label: 'ELEGOO', go: 'awin' },
	ca: { href: '/go/aw-61127-6e71f4c33a/', label: 'ELEGOO', go: 'awin' },
	de: { href: '/go/aw-61127-a7eeaab8af/', label: 'ELEGOO', go: 'awin' },
	it: { href: '/go/aw-61127-bf3b106cc5/', label: 'ELEGOO', go: 'awin' },
	es: { href: '/go/aw-61127-bf3b106cc5/', label: 'ELEGOO', go: 'awin' },
	nl: { href: '/go/aw-61127-bf3b106cc5/', label: 'ELEGOO', go: 'awin' },
};

/** Fiche partenaire ELEGOO (fallback multi-marchés). */
export const ELEGOO_PARTNER_FICHE = { href: '/go/aw-61127-bf3b106cc5/', label: 'ELEGOO', go: 'awin' };

const CULTURA = (href) => ({ href, label: 'Cultura', go: 'awin' });

/** @type {Record<string, Partial<Record<string, PartnerLink[]>>>} */
export const PRODUCT_PARTNER_BY_MARKET = {
	'botley-2': { fr: [CULTURA('/go/aw-113876-917273f955/')] },
	'code-and-go-souris': { fr: [CULTURA('/go/aw-113876-9f1cc2866b/')] },
	mbot: { fr: [CULTURA('/go/aw-113876-d7b82f968c/')] },
	mbot2: { fr: [CULTURA('/go/aw-113876-95d1d0fabf/')] },
	'mbot-neo': { fr: [CULTURA('/go/aw-113876-95d1d0fabf/')] },
	'tale-bot-pro': { fr: [CULTURA('/go/aw-113876-b86c02b158/')] },
	'elegoo-robot-car': {
		fr: [CULTURA('/go/aw-113876-76551ad165/'), ELEGOO_GO_BY_MARKET.fr],
		us: [ELEGOO_GO_BY_MARKET.us],
		uk: [ELEGOO_GO_BY_MARKET.uk],
		ca: [ELEGOO_GO_BY_MARKET.ca],
		de: [ELEGOO_GO_BY_MARKET.de],
		it: [ELEGOO_GO_BY_MARKET.it],
		es: [ELEGOO_GO_BY_MARKET.es],
		nl: [ELEGOO_GO_BY_MARKET.nl],
	},
	'elegoo-penguin': {
		fr: [ELEGOO_GO_BY_MARKET.fr],
		us: [ELEGOO_GO_BY_MARKET.us],
		uk: [ELEGOO_GO_BY_MARKET.uk],
		ca: [ELEGOO_GO_BY_MARKET.ca],
		de: [ELEGOO_GO_BY_MARKET.de],
		it: [ELEGOO_GO_BY_MARKET.it],
		es: [ELEGOO_GO_BY_MARKET.es],
		nl: [ELEGOO_GO_BY_MARKET.nl],
	},
	'elegoo-uno-super-starter': {
		fr: [ELEGOO_GO_BY_MARKET.fr],
		us: [ELEGOO_GO_BY_MARKET.us],
		uk: [ELEGOO_GO_BY_MARKET.uk],
		ca: [ELEGOO_GO_BY_MARKET.ca],
		de: [ELEGOO_GO_BY_MARKET.de],
		it: [ELEGOO_GO_BY_MARKET.it],
		es: [ELEGOO_GO_BY_MARKET.es],
		nl: [ELEGOO_GO_BY_MARKET.nl],
	},
	'sonoff-zbdongle-e': {
		fr: [CULTURA('/go/aw-113876-6969c959c8/')],
	},
	'home-assistant-green': {
		fr: [CULTURA('/go/aw-113876-0dcd609f31/')],
	},
	'arduino-alvik': {
		fr: [CULTURA('/go/aw-113876-576bcc92f5/')],
	},
};

const ELEGOO_PREFIXES = ['elegoo-'];

export function elegooPartnerForMarket(market) {
	return ELEGOO_GO_BY_MARKET[market] || ELEGOO_PARTNER_FICHE;
}

export function isElegooProductId(productId) {
	return ELEGOO_PREFIXES.some((p) => productId.startsWith(p));
}