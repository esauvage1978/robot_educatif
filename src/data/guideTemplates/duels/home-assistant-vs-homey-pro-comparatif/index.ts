import type { GuideTemplate } from '../../types';
import { haVsHomeyProFr } from './fr';
import { haVsHomeyProEn } from './en';
import { haVsHomeyProDe } from './de';
import { haVsHomeyProIt } from './it';
import { haVsHomeyProEs } from './es';
import { haVsHomeyProNl } from './nl';

function anglo(market: 'uk' | 'ca'): GuideTemplate {
	const local = (href?: string) => (href && href.startsWith('/en/') ? `/${market}/${href.slice(4)}` : href);
	const g = haVsHomeyProEn;
	return {
		...g,
		breadcrumb: g.breadcrumb.map((c) => ({ ...c, href: local(c.href) })),
		faq: g.faq.map((f) => ({ ...f, answerHtml: f.answerHtml.replaceAll('href="/en/', `href="/${market}/`) })),
		readAlso: g.readAlso.map((r) => ({ ...r, href: local(r.href)! })),
		answer: { ...g.answer, html: g.answer.html.replaceAll('href="/en/', `href="/${market}/`) },
		points: g.points.map((p) => ({ ...p, text: p.text.replaceAll('href="/en/', `href="/${market}/`) })),
	};
}

export const homeAssistantVsHomeyProGuides = {
	fr: haVsHomeyProFr,
	us: haVsHomeyProEn,
	uk: anglo('uk'),
	ca: anglo('ca'),
	de: haVsHomeyProDe,
	it: haVsHomeyProIt,
	es: haVsHomeyProEs,
	nl: haVsHomeyProNl,
} satisfies Record<string, GuideTemplate>;