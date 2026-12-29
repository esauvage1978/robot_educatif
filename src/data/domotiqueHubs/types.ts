import type { GuideTemplate } from '../guideTemplates/types';

export type DomotiqueHubLang = 'fr' | 'en' | 'de' | 'it' | 'es' | 'nl';

export interface DomotiqueHubLinkCard {
	href: string;
	label: string;
	desc?: string;
	image?: string;
}

export interface DomotiqueHubExtras {
	methodologyTitle: string;
	methodologyHtml: string;
	toolsTitle: string;
	toolCards: DomotiqueHubLinkCard[];
	rubricsTitle: string;
	rubricCards: DomotiqueHubLinkCard[];
	guidesTitle: string;
	guideCards: DomotiqueHubLinkCard[];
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