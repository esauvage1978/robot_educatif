import type { GuideTemplate } from '../guideTemplates/types';

export type StemAgeBand = '4-7' | '6-9' | '8-12' | '10-14';

export type StemHubLang = 'fr' | 'en' | 'de' | 'it' | 'es' | 'nl';

export interface StemAgeHubExtras {
	methodologyTitle: string;
	methodologyHtml: string;
	learningTitle: string;
	learningHtml: string;
	pillarTitle: string;
	pillarHtml: string;
	productCardsTitle: string;
	productCardIds: string[];
	gscCompareTitle: string;
	gscCompareIntro: string;
}

export interface StemAgeHubPagePayload {
	guide: GuideTemplate;
	extras: StemAgeHubExtras;
	title: string;
	description: string;
	pubDate: Date;
	updatedDate: Date;
	articleSlug: string;
	articlePath: string;
	lang: StemHubLang;
	htmlLang?: string;
	market: 'fr' | 'uk' | 'ca' | 'de' | 'it' | 'es' | 'nl' | 'us';
	homeHref: string;
	minutes: number;
	categories: string[];
}