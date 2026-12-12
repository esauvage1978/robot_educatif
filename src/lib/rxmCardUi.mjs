/** Libellés cartes rxm (cmp-c / conclusion) — parité GuideProductCard / comparisonLabels. */

export const RXM_CARD_UI = {
	fr: {
		indicative: 'Tarif indicatif',
		amazon: 'Voir le prix du jour<br>sur Amazon',
		seePrice: 'Voir le prix sur Amazon',
		checked: 'Relevé le',
		pros: 'Points forts',
		affiliate: 'Lien affilié',
	},
	en: {
		indicative: 'Indicative price',
		amazon: "See today's price<br>on Amazon",
		seePrice: 'See price on Amazon',
		checked: 'Checked on',
		pros: 'Strengths',
		affiliate: 'Affiliate link',
	},
	de: {
		indicative: 'Richtpreis',
		amazon: 'Tagespreis bei Amazon<br>ansehen',
		seePrice: 'Preis bei Amazon',
		checked: 'Stand',
		pros: 'Stärken',
		affiliate: 'Affiliate-Link',
	},
	it: {
		indicative: 'Prezzo indicativo',
		amazon: 'Vedi il prezzo del giorno<br>su Amazon',
		seePrice: 'Prezzo su Amazon',
		checked: 'Rilevato il',
		pros: 'Punti di forza',
		affiliate: 'Link affiliato',
	},
	es: {
		indicative: 'Precio orientativo',
		amazon: 'Ver precio del día<br>en Amazon',
		seePrice: 'Precio en Amazon',
		checked: 'Consultado el',
		pros: 'Puntos fuertes',
		affiliate: 'Enlace de afiliado',
	},
	nl: {
		indicative: 'Richtprijs',
		amazon: 'Bekijk de prijs van vandaag<br>op Amazon',
		seePrice: 'Prijs op Amazon',
		checked: 'Gecontroleerd op',
		pros: 'Sterke punten',
		affiliate: 'Affiliatelink',
	},
};

export function rxmLocaleFromPath(pathname = '', langProp) {
	if (langProp && RXM_CARD_UI[langProp]) return langProp;
	const p = pathname || '';
	if (p.startsWith('/de/')) return 'de';
	if (p.startsWith('/it/')) return 'it';
	if (p.startsWith('/es/')) return 'es';
	if (p.startsWith('/nl/')) return 'nl';
	if (p.startsWith('/en/') || p.startsWith('/uk/') || p.startsWith('/ca/')) return 'en';
	return 'fr';
}