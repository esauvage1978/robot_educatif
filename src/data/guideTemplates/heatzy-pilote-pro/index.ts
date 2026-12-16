import type { GuideProduct, GuideTemplate } from '../types';
import { heatzyPiloteProFr } from './fr';
import { heatzyPiloteProEn } from './en';
import { heatzyPiloteProDe } from './de';
import { heatzyPiloteProIt } from './it';
import { heatzyPiloteProEs } from './es';
import { heatzyPiloteProNl } from './nl';

/** Variante anglaise pour /uk/ ou /ca/ : liens internes du marché et fiche Homey Pro du bon Amazon. */
function anglo(market: 'uk' | 'ca', homey: Partial<GuideProduct>): GuideTemplate {
	const local = (href?: string) => (href && href.startsWith('/en/') ? `/${market}/${href.slice(4)}` : href);
	const g = heatzyPiloteProEn;
	return {
		...g,
		breadcrumb: g.breadcrumb.map((c) => ({ ...c, href: local(c.href) })),
		products: g.products.map((p) => (p.id === 'homey-pro-2026' ? { ...p, ...homey } : p)),
		faq: g.faq.map((f) => ({ ...f, answerHtml: f.answerHtml.replaceAll('href="/en/', `href="/${market}/`) })),
		readAlso: g.readAlso.map((r) => ({ ...r, href: local(r.href)! })),
	};
}

/**
 * Données du gabarit par marché.
 * Homey Pro (2026) sur Amazon, vérifié via l'API Creators le 30/11/2026 :
 * FR/DE/IT/ES/NL B0G1ZJHG9Y ; UK B0G599J4YH (précommande, date de disponibilité annoncée) ;
 * US/CA non vérifiables (identifiants non liés à ces marchés) : lien officiel homey.app sans affiliation.
 */
export const heatzyPiloteProGuides = {
	fr: heatzyPiloteProFr,
	us: heatzyPiloteProEn,
	uk: anglo('uk', { asin: 'B0G599J4YH', shop: undefined }),
	ca: anglo('ca', { asin: undefined, shop: { label: 'homey.app', url: 'https://homey.app/en-ca/homey-pro/' } }),
	de: heatzyPiloteProDe,
	it: heatzyPiloteProIt,
	es: heatzyPiloteProEs,
	nl: heatzyPiloteProNl,
} satisfies Record<string, GuideTemplate>;
