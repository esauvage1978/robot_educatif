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
	/** ASIN Amazon vérifié (fiche /dp/ du bon modèle) sur le marché de la page ; absent si le produit n'est pas vendu sur ce marché */
	asin?: string;
	/** EAN du produit (rattachement aux relevés de prix des boutiques partenaires) */
	ean?: string;
	image: string;
	imageAlt: string;
	imageWidth: number;
	imageHeight: number;
	forWho: string;
	strengths: string;
	toKnow?: string;
	/** Autres boutiques partenaires (liens affiliés Awin, réécrits en /go/ au build) */
	partners?: {
		label: string;
		url: string;
		/** Identifiant Awin de la boutique (mid) : sert à lire son prix dans src/data/promos/prix-suivis.json. */
		mid?: string;
	}[];
	/** Boutique officielle de la marque (lien non affilié) : prix public et date de relevé saisis à la main */
	shop?: {
		label: string;
		url: string;
		price?: string;
		date?: string;
	};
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
		/** CTA affilié optionnel (ex. mBot2 en /go/), au-dessus de la ligne de flottaison. */
		ctaProductLabel?: string;
		ctaProductHref?: string;
	};
	pointsTitle: string;
	pointsIntro?: string;
	points: GuidePoint[];
	productsTitle: string;
	productsIntro?: string;
	products: GuideProduct[];
	faqTitle: string;
	faq: GuideFaqItem[];
	readAlsoTitle: string;
	readAlso: GuideReadAlso[];
	/** Retire les liens Cultura / partenaire des encarts prix du jour quand ces boutiques ne vendent pas les modèles de l'article. */
	hidePartnerShopsInPriceBlocks?: boolean;
	/** Passe 3 RRI-17 — choix rapide (3 puces, texte de l'article). */
	quickPicks?: { kind: 'best' | 'budget' | 'further'; text: string; image?: string; imageAlt?: string }[];
	/** Bande d'avertissement (HTML existant). */
	warningBandHtml?: string;
}
