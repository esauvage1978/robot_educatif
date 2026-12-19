import type { GuideTemplate } from '../../types';
import { mbot2VsSpheroFr } from './fr';
import { mbot2VsSpheroEn } from './en';
import { mbot2VsSpheroDe } from './de';
import { mbot2VsSpheroIt } from './it';
import { mbot2VsSpheroEs } from './es';
import { mbot2VsSpheroNl } from './nl';

function anglo(market: 'uk' | 'ca'): GuideTemplate {
	const local = (href?: string) => (href && href.startsWith('/en/') ? `/${market}/${href.slice(4)}` : href);
	const g = mbot2VsSpheroEn;
	return {
		...g,
		breadcrumb: g.breadcrumb.map((c) => ({ ...c, href: local(c.href) })),
		faq: g.faq.map((f) => ({ ...f, answerHtml: f.answerHtml.replaceAll('href="/en/', `href="/${market}/`) })),
		readAlso: g.readAlso.map((r) => ({ ...r, href: local(r.href)! })),
		answer: { ...g.answer, html: g.answer.html.replaceAll('href="/en/', `href="/${market}/`) },
		points: g.points.map((p) => ({
			...p,
			text: p.text.replaceAll('href="/en/', `href="/${market}/`),
		})),
	};
}

export const mbot2VsSpheroBoltPlusGuides = {
	fr: mbot2VsSpheroFr,
	us: mbot2VsSpheroEn,
	uk: anglo('uk'),
	ca: anglo('ca'),
	de: mbot2VsSpheroDe,
	it: mbot2VsSpheroIt,
	es: mbot2VsSpheroEs,
	nl: mbot2VsSpheroNl,
} satisfies Record<string, GuideTemplate>;