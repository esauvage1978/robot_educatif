import type { GuideTemplate } from '../../types';
import { thymioVsMbotFr } from './fr';
import { thymioVsMbotEn } from './en';
import { thymioVsMbotDe } from './de';
import { thymioVsMbotIt } from './it';
import { thymioVsMbotEs } from './es';
import { thymioVsMbotNl } from './nl';

function anglo(market: 'uk' | 'ca'): GuideTemplate {
	const local = (href?: string) => (href && href.startsWith('/en/') ? `/${market}/${href.slice(4)}` : href);
	const g = thymioVsMbotEn;
	return {
		...g,
		breadcrumb: g.breadcrumb.map((c) => ({ ...c, href: local(c.href) })),
		faq: g.faq.map((f) => ({ ...f, answerHtml: f.answerHtml.replaceAll('href="/en/', `href="/${market}/`) })),
		readAlso: g.readAlso.map((r) => ({ ...r, href: local(r.href)! })),
		answer: { ...g.answer, html: g.answer.html.replaceAll('href="/en/', `href="/${market}/`) },
		points: g.points.map((p) => ({ ...p, text: p.text.replaceAll('href="/en/', `href="/${market}/`) })),
	};
}

export const thymioVsMbotGuides = {
	fr: thymioVsMbotFr,
	us: thymioVsMbotEn,
	uk: anglo('uk'),
	ca: anglo('ca'),
	de: thymioVsMbotDe,
	it: thymioVsMbotIt,
	es: thymioVsMbotEs,
	nl: thymioVsMbotNl,
} satisfies Record<string, GuideTemplate>;