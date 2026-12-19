import type { GuideTemplate } from '../../types';
import { homeyProVsMiniFr } from './fr';
import { homeyProVsMiniEn } from './en';
import { homeyProVsMiniDe } from './de';
import { homeyProVsMiniIt } from './it';
import { homeyProVsMiniEs } from './es';
import { homeyProVsMiniNl } from './nl';

function anglo(market: 'uk' | 'ca'): GuideTemplate {
	const local = (href?: string) => (href && href.startsWith('/en/') ? `/${market}/${href.slice(4)}` : href);
	const g = homeyProVsMiniEn;
	return {
		...g,
		breadcrumb: g.breadcrumb.map((c) => ({ ...c, href: local(c.href) })),
		faq: g.faq.map((f) => ({ ...f, answerHtml: f.answerHtml.replaceAll('href="/en/', `href="/${market}/`) })),
		readAlso: g.readAlso.map((r) => ({ ...r, href: local(r.href)! })),
		answer: { ...g.answer, html: g.answer.html.replaceAll('href="/en/', `href="/${market}/`) },
		points: g.points.map((p) => ({ ...p, text: p.text.replaceAll('href="/en/', `href="/${market}/`) })),
	};
}

export const homeyProVsMiniGuides = {
	fr: homeyProVsMiniFr,
	us: homeyProVsMiniEn,
	uk: anglo('uk'),
	ca: anglo('ca'),
	de: homeyProVsMiniDe,
	it: homeyProVsMiniIt,
	es: homeyProVsMiniEs,
	nl: homeyProVsMiniNl,
} satisfies Record<string, GuideTemplate>;