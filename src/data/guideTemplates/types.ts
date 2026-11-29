/**
 * Gabarit « guide d'achat » (maquette du 29/11/2026) : données structurées d'un article.
 * Le texte long de l'article reste dans le fichier MDX ; ces données alimentent les blocs
 * réutilisables (réponse en 30 secondes, points à vérifier, fiches produits, FAQ, À lire aussi).
 */
export type GuideIcon = 'age' | 'learn' | 'shield' | 'family' | 'screen' | 'clock' | 'battery' | 'puzzle';

export interface GuidePoint {
	icon: GuideIcon;
	title: string;
	text: string;
}

export interface GuideProduct {
	/** Ancre HTML de la fiche */
	id: string;
	name: string;
	/** Petite ligne sous le nom (marque, type de robot) */
	kicker: string;
	/** ASIN Amazon.fr vérifié (fiche /dp/ du bon modèle) */
	asin: string;
	image: string;
	imageAlt: string;
	imageWidth: number;
	imageHeight: number;
	forWho: string;
	strengths: string;
	toKnow: string;
	/** Autres boutiques partenaires (liens affiliés Awin, réécrits en /go/ au build) */
	partners?: {
		label: string;
		url: string;
		/** Identifiant produit dans le relevé Awin (« mid:id » de src/data/promos/publication.json). Sans lui, pas de prix affiché. */
		feedId?: string;
	}[];
}

export interface GuideFaqItem {
	question: string;
	/** Réponse en HTML simple (liens internes autorisés) */
	answerHtml: string;
}

export interface GuideReadAlso {
	title: string;
	href: string;
	text: string;
	/** Vignette dans /public (facultative) */
	image?: string;
}

export interface GuideTemplate {
	breadcrumb: { label: string; href?: string }[];
	h1: string;
	lede: string;
	authorRole: string;
	illustration: {
		src: string;
		srcSmall: string;
		width: number;
		height: number;
		alt: string;
	};
	answer: {
		title: string;
		html: string;
		ctaLabel: string;
		ctaHref: string;
	};
	pointsTitle: string;
	pointsIntro?: string;
	points: GuidePoint[];
	productsTitle: string;
	productsIntro: string;
	products: GuideProduct[];
	faqTitle: string;
	faq: GuideFaqItem[];
	readAlsoTitle: string;
	readAlso: GuideReadAlso[];
}
