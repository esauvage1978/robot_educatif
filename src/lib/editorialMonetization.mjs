import { normalizePath } from './gscIntentPages.mjs';
import { isMonetizationExcluded } from './monetizationExclude.mjs';

/** @type {{ test: RegExp, products: string[] }[]} */
const RULES = [
	{ test: /\/programmation\//, products: ['mbot2', 'mbot'] },
	{ test: /mblock|scratch.*robot|robot.*scratch/i, products: ['mbot2', 'mbot'] },
	{ test: /esp32|esphome/i, products: ['esp32-c6-devkitc', 'sonoff-zbdongle-e'] },
	{ test: /zigbee|z2m|zha|matter|thread|home-assistant|domotique|smart-home|domotica/i, products: ['sonoff-zbdongle-e', 'home-assistant-green'] },
	{ test: /robot.*aspir|aspirateur|roborock|dreame|vacuum/i, products: ['roborock-q7-m5'] },
	{ test: /mbot|makeblock|cyberpi/i, products: ['mbot2', 'mbot'] },
	{ test: /raspberry|pi\s*5|homey|gmktec/i, products: ['raspberry-pi-5-4gb', 'gmktec-m6-ultra'] },
	{ test: /arduino|alvik|osoyoo|elegoo|kit.*robot/i, products: ['arduino-alvik', 'elegoo-robot-car'] },
	{ test: /lego|spike|stem|college|classe|ecole|school/i, products: ['mbot2', 'codey-rocky'] },
	{ test: /rubrique\/esp32/i, products: ['esp32-c6-devkitc', 'sonoff-zbdongle-e'] },
	{ test: /rubrique\/robots-aspirateurs/i, products: ['roborock-q7-m5'] },
	{ test: /outil-|calculator|configurateur|quiz/i, products: ['mbot', 'botley-2'] },
];

const DEFAULT_PRODUCTS = ['mbot2', 'mbot'];

/**
 * Suggestions produits pour pages éditoriales sans bloc affilié explicite (max 3).
 * @param {string} pathname
 * @param {{ max?: number }} [opts]
 * @returns {string[]}
 */
export function editorialMonetizationProductIds(pathname, opts = {}) {
	const max = opts.max ?? 3;
	const path = normalizePath(pathname);
	if (isMonetizationExcluded(path)) return [];
	if (/\/partenaires\/|\/partners\/|\/partner\/|\/socios\//.test(path)) return [];
	if (/\/code-erreur\/|\/error\//.test(path)) return [];

	for (const rule of RULES) {
		if (rule.test.test(path)) {
			return rule.products.filter(Boolean).slice(0, max);
		}
	}
	if (/\/blog\/|categorie\/|\/quel-robot|guide-achat/i.test(path)) {
		return DEFAULT_PRODUCTS.slice(0, max);
	}
	return [];
}