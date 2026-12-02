import type { GuideTemplate } from '../types';
import { logicielMblockFr } from './fr';
import { logicielMblockEn } from './en';
import { logicielMblockDe } from './de';
import { logicielMblockIt } from './it';
import { logicielMblockEs } from './es';
import { logicielMblockNl } from './nl';

/** Variante anglaise pour /uk/ ou /ca/ : liens internes du marché (miroir post-build). */
function anglo(market: 'uk' | 'ca'): GuideTemplate {
	const local = (href?: string) => (href && href.startsWith('/en/') ? `/${market}/${href.slice(4)}` : href);
	const g = logicielMblockEn;
	return {
		...g,
		breadcrumb: g.breadcrumb.map((c) => ({ ...c, href: local(c.href) })),
		faq: g.faq.map((f) => ({ ...f, answerHtml: f.answerHtml.replaceAll('href="/en/', `href="/${market}/`) })),
		readAlso: g.readAlso.map((r) => ({ ...r, href: local(r.href)! })),
		answer: {
			...g.answer,
			html: g.answer.html.replaceAll('href="/en/', `href="/${market}/`),
		},
		points: g.points.map((p) => ({
			...p,
			text: p.text.replaceAll('href="/en/', `href="/${market}/`),
		})),
	};
}

export const logicielMblockGuides = {
	fr: logicielMblockFr,
	us: logicielMblockEn,
	uk: anglo('uk'),
	ca: anglo('ca'),
	de: logicielMblockDe,
	it: logicielMblockIt,
	es: logicielMblockEs,
	nl: logicielMblockNl,
} satisfies Record<string, GuideTemplate>;