import type { GuideTemplate } from '../guideTemplates/types';

export type DomotiqueHubLang = 'fr' | 'en' | 'de' | 'it' | 'es' | 'nl';

export interface DomotiqueHubExtras {
	methodologyTitle: string;
	methodologyHtml: string;
	toolsTitle: string;
	toolsHtml: string;
	rubricsTitle: string;
	rubricsHtml: string;
	guidesTitle: string;
	guidesHtml: string;
	productCardsTitle: string;
	productCardIds: string[];
	conclusionTitle: string;
	conclusionHtml: string;
}

export interface DomotiqueHubPagePayload {
	guide: GuideTemplate;
	extras: DomotiqueHubExtras;
	title: string;
	description: string;
	pubDate: Date;
	updatedDate: Date;
	articleSlug: string;
	articlePath: string;
	lang: DomotiqueHubLang;
	htmlLang?: string;
	market: 'fr' | 'uk' | 'de' | 'it' | 'es' | 'nl' | 'us';
	homeHref: string;
	minutes: number;
}