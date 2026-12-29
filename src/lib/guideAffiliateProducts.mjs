import { MARKET_CONFIG, amazonDpUrl } from './amazonMarket.mjs';

/** ASIN vérifiés (Creators / fiches produit du site). */
const ASIN = {
	'bee-bot': 'B01A5YMCH4',
	'blue-bot': 'B01A5YMCH4',
	'code-go-mouse': 'B01A5YMCH4',
	'tale-bot-pro': 'B09LYTM5BC',
	'botley-2': 'B083T58PKM',
	mbot: 'B07XR98YYQ',
	mbot2: 'B0919F9CKS',
	'codey-rocky': 'B07CGH8NZ7',
	'elegoo-car': 'B078Y9RYM2',
	'elegoo-robot-car': 'B078Y9RYM2',
	'elegoo-penguin': 'B07GVD6GQH',
	cyberpi: 'B0BBZY9L59',
	'raspberry-pi-5-8gb': 'B0CK2FCG1K',
};

/** Requêtes marché US/CA (pas de /dp/ non vérifié). */
const SEARCH_QUERY = {
	'bee-bot': 'Learning Resources Code Go Robot Mouse',
	'blue-bot': 'TTS Bee-Bot',
	'code-go-mouse': 'Learning Resources Code Go Robot Mouse',
	'tale-bot-pro': 'Matatalab Tale-Bot Pro',
	'botley-2': 'Learning Resources Botley 2.0',
	mbot: 'Makeblock mBot',
	mbot2: 'Makeblock mBot2',
	'codey-rocky': 'Makeblock Codey Rocky',
	'elegoo-car': 'ELEGOO Smart Robot Car Kit V4',
	'elegoo-robot-car': 'ELEGOO Smart Robot Car Kit V4',
	'elegoo-penguin': 'ELEGOO Penguin Bot',
	cyberpi: 'Makeblock CyberPi',
	'raspberry-pi-5-8gb': 'Raspberry Pi 5 8GB',
};

function normalizeMarket(market) {
	if (market === 'en') return 'us';
	return market || 'fr';
}

/** URL Amazon affiliée (/dp/ ASIN) pour un produit clé et un marché. */
export function productAmazonUrl(productKey, market = 'fr') {
	const m = normalizeMarket(market);
	const asin = ASIN[productKey];
	if (asin) return amazonDpUrl(asin, m);
	return null;
}

/** Liens directs FR pour contenus MD/MDX (réécrits en /go/ au build). */
export const FR_PRODUCT_LINKS = {
	beeBot: '/go/az-fr-2868446409/',
	blueBot: '/go/az-fr-2868446409/',
	taleBotPro: '/go/az-fr-0dbac98d92/',
	taleBot: '/go/az-fr-0dbac98d92/',
	codeGoMouse: '/go/az-fr-2868446409/',
	botley: '/go/az-fr-27225e4e5c/',
	mbot: '/go/az-fr-0b15bc9655/',
	mbot2: '/go/az-be-07d440958e/',
	codeyRocky: '/go/az-fr-08d5adb19d/',
	elegooCar: '/go/az-fr-501904de2c/',
	elegooPenguin: '/go/az-fr-3aae765c74/',
	cyberpi: '/go/az-fr-051fc1178c/',
};