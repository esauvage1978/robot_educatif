/** Textes et chemins de la page Annoncer / Partenariats (publicité éditoriale). */
export const ANNONCER_LANG_PAIR = {
	fr: '/annoncer/',
	en: '/en/advertise/',
	uk: '/uk/advertise/',
	ca: '/ca/advertise/',
	de: '/de/werben/',
	it: '/it/pubblicita/',
	es: '/es/anunciar/',
	nl: '/nl/adverteren/',
};

const PARTNERSHIP = {
	fr: '/partenariat/',
	en: '/en/partnership/',
	uk: '/uk/partnership/',
	ca: '/ca/partnership/',
	de: '/de/partnerschaft/',
	it: '/it/partnership/',
	es: '/es/colaboracion/',
	nl: '/nl/partnership/',
};

const LEGAL = {
	fr: '/mentions-legales/',
	de: '/de/impressum/',
	it: '/it/note-legali/',
	es: '/es/aviso-legal/',
	en: '/mentions-legales/',
	uk: '/mentions-legales/',
	ca: '/mentions-legales/',
	nl: '/mentions-legales/',
};

/** @type {Record<string, {
  htmlLang: string;
  contentLang: keyof typeof PARTNERSHIP;
  home: string;
  breadcrumbHome: string;
  title: string;
  description: string;
  h1: string;
  updated: string;
  intro: string;
  offerTitle: string;
  offerBody: string;
  topicsTitle: string;
  topics: string[];
  contactTitle: string;
  contactBody: string;
  billingTitle: string;
  billingBody: string;
  linksTitle: string;
  legalLabel: string;
  partnershipLabel: string;
  charterTitle: string;
  charterItems: string[];
}>} */
export const ANNONCER_COPY = {
	fr: {
		htmlLang: 'fr',
		contentLang: 'fr',
		home: '/',
		breadcrumbHome: 'Accueil',
		title: 'Annoncer sur ROBOT éducatif',
		description:
			'Articles sponsorisés sur la robotique éducative : tarifs à partir de 150 € HT, thématiques du site, charte des liens et contact.',
		h1: 'Annoncer / Partenariats publicitaires',
		updated: 'Dernière mise à jour : 4 décembre 2026',
		intro:
			'ROBOT éducatif accueille des annonceurs dont l’offre correspond à nos lecteurs : familles, enseignants et passionnés de robotique, programmation et makers. Cette page concerne les <strong>articles sponsorisés</strong> rémunérés. Pour proposer un <strong>produit à tester</strong> sans achat d’espace, voir la page partenariat.',
		offerTitle: 'Offre articles sponsorisés',
		offerBody:
			'Rédaction et publication d’un article dédié à votre marque, service ou événement, avec maîtrise éditoriale du site. Tarif indicatif <strong>à partir de 150 € HT</strong> selon la longueur, les médias fournis et la visibilité demandée. Devis sur demande.',
		topicsTitle: 'Thématiques acceptées',
		topics: [
			'Robots éducatifs et kits pour enfants',
			'Programmation pour les jeunes (Scratch, Python, blocs)',
			'STEM, makers et impression 3D',
			'Domotique et projets connectés pédagogiques',
		],
		contactTitle: 'Contact',
		contactBody:
			'Pour une proposition commerciale ou un brief : <a href="mailto:contact@robot-educatif.info">contact@robot-educatif.info</a>. Indiquez votre marque, le message souhaité et le calendrier visé.',
		billingTitle: 'Facturation',
		billingBody:
			'Les prestations publicitaires sont facturées par <strong>Sauvtek SARL</strong> (éditeur du site). Identité légale : voir les mentions légales.',
		linksTitle: 'Voir aussi',
		legalLabel: 'Mentions légales',
		partnershipLabel: 'Proposer un produit à tester',
		charterTitle: 'Charte des liens sponsorisés',
		charterItems: [
			'Chaque lien rémunéré vers un annonceur porte l’attribut <code>rel="sponsored"</code> (en complément de <code>nofollow</code> le cas échéant).',
			'Chaque article sponsorisé affiche clairement la mention « Article sponsorisé » et le nom de l’annonceur en tête de contenu.',
			'Refus systématique : casinos et jeux d’argent, crypto-monnaies, produits de santé douteux, ainsi que tout sujet hors thématique du site ou trompeur pour le lecteur.',
			'Volume limité : en principe <strong>1 à 2 articles sponsorisés par mois</strong> maximum, pour préserver la qualité perçue du site.',
			'Le site conserve la <strong>maîtrise éditoriale</strong> : refus possible d’un angle, d’une formulation ou d’un lien non conforme à cette charte.',
		],
	},
	en: {
		htmlLang: 'en',
		contentLang: 'en',
		home: '/en/',
		breadcrumbHome: 'Home',
		title: 'Advertise on ROBOT éducatif',
		description:
			'Sponsored articles on educational robotics: from 150 euros ex VAT, site topics, sponsored-link charter and contact details.',
		h1: 'Advertise / Sponsored partnerships',
		updated: 'Last updated: 4 December 2026',
		intro:
			'ROBOT éducatif welcomes advertisers whose offer fits our readers: families, teachers and robotics, coding and maker enthusiasts. This page covers <strong>paid sponsored articles</strong>. To <strong>offer a product for testing</strong> without buying ad space, see the partnership page.',
		offerTitle: 'Sponsored articles',
		offerBody:
			'Writing and publication of a dedicated article about your brand, service or event, with editorial control retained by the site. Indicative rate <strong>from 150 euros ex VAT</strong> depending on length, assets supplied and visibility. Quote on request.',
		topicsTitle: 'Topics we accept',
		topics: [
			'Educational robots and kits for children',
			'Coding for young people (Scratch, Python, blocks)',
			'STEM, makers and 3D printing',
			'Smart home and connected learning projects',
		],
		contactTitle: 'Contact',
		contactBody:
			'For a commercial proposal or brief: <a href="mailto:contact@robot-educatif.info">contact@robot-educatif.info</a>. Please include your brand, intended message and preferred timeline.',
		billingTitle: 'Invoicing',
		billingBody:
			'Advertising services are invoiced by <strong>Sauvtek SARL</strong> (site publisher). Legal identity: see the legal notice.',
		linksTitle: 'See also',
		legalLabel: 'Legal notice (FR)',
		partnershipLabel: 'Offer a product for testing',
		charterTitle: 'Sponsored links charter',
		charterItems: [
			'Every paid link to an advertiser uses <code>rel="sponsored"</code> (alongside <code>nofollow</code> where appropriate).',
			'Every sponsored article clearly states “Sponsored article” and the advertiser’s name at the top of the content.',
			'We decline casinos and gambling, cryptocurrencies, dubious health products, and any off-topic or misleading subject.',
			'Limited volume: typically <strong>1 to 2 sponsored articles per month</strong> at most, to protect perceived site quality.',
			'The site keeps <strong>editorial control</strong>: we may refuse an angle, wording or link that does not match this charter.',
		],
	},
	de: {
		htmlLang: 'de',
		contentLang: 'de',
		home: '/de/',
		breadcrumbHome: 'Startseite',
		title: 'Werbung auf ROBOT éducatif',
		description:
			'Gesponserte Artikel zur Lernrobotik: ab 150 € zzgl. MwSt., Themen des Sites, Charta für Werbelinks und Kontakt.',
		h1: 'Werbung / Gesponserte Partnerschaften',
		updated: 'Stand: 4. Dezember 2026',
		intro:
			'ROBOT éducatif richtet sich an Familien, Lehrkräfte und Maker. Diese Seite betrifft <strong>bezahlte gesponserte Artikel</strong>. Um ein <strong>Produkt zum Testen</strong> ohne Werbekauf anzubieten, siehe die Partnerschaftsseite.',
		offerTitle: 'Gesponserte Artikel',
		offerBody:
			'Redaktion und Veröffentlichung eines eigenständigen Artikels zu Ihrer Marke, Ihrem Angebot oder Event — mit redaktioneller Kontrolle durch den Site-Betreiber. Richtpreis <strong>ab 150 € zzgl. MwSt.</strong> je nach Umfang, Material und Sichtbarkeit. Angebot auf Anfrage.',
		topicsTitle: 'Themen',
		topics: [
			'Lernroboter und Kits für Kinder',
			'Programmieren für Jugendliche (Scratch, Python, Blöcke)',
			'MINT, Maker und 3D-Druck',
			'Smart Home und vernetzte Lernprojekte',
		],
		contactTitle: 'Kontakt',
		contactBody:
			'Anfragen und Briefings: <a href="mailto:contact@robot-educatif.info">contact@robot-educatif.info</a>. Bitte Marke, Botschaft und gewünschten Zeitplan nennen.',
		billingTitle: 'Abrechnung',
		billingBody:
			'Werbeleistungen werden von der <strong>Sauvtek SARL</strong> (Herausgeber) in Rechnung gestellt. Rechtliche Angaben: Impressum.',
		linksTitle: 'Weiteres',
		legalLabel: 'Impressum',
		partnershipLabel: 'Produkt zum Testen anbieten',
		charterTitle: 'Charta für gesponserte Links',
		charterItems: [
			'Jeder bezahlte Link zum Werbetreibenden trägt <code>rel="sponsored"</code> (ggf. zusätzlich <code>nofollow</code>).',
			'Jeder gesponserte Artikel zeigt oben deutlich „Gesponserter Artikel“ und den Namen des Werbetreibenden.',
			'Ablehnung: Casinos und Glücksspiel, Kryptowährungen, zweifelhafte Gesundheitsprodukte sowie alles Themenfremde oder Irreführende.',
			'Begrenztes Volumen: in der Regel höchstens <strong>1 bis 2 gesponserte Artikel pro Monat</strong>.',
			'Der Site behält die <strong>redaktionelle Kontrolle</strong> und kann Inhalte ablehnen, die dieser Charta widersprechen.',
		],
	},
	it: {
		htmlLang: 'it',
		contentLang: 'it',
		home: '/it/',
		breadcrumbHome: 'Home',
		title: 'Pubblicità su ROBOT éducatif',
		description:
			'Articoli sponsorizzati sulla robotica educativa: da 150 € + IVA, tematiche del sito, carta dei link e contatti.',
		h1: 'Pubblicità / partnership sponsorizzate',
		updated: 'Ultimo aggiornamento: 4 dicembre 2026',
		intro:
			'ROBOT éducatif accoglie inserzionisti in linea con famiglie, insegnanti e appassionati di robotica, coding e maker. Questa pagina riguarda gli <strong>articoli sponsorizzati a pagamento</strong>. Per <strong>proporre un prodotto da testare</strong> senza acquisto di spazio, vedi la pagina partnership.',
		offerTitle: 'Articoli sponsorizzati',
		offerBody:
			'Redazione e pubblicazione di un articolo dedicato al vostro marchio, servizio o evento, con controllo editoriale del sito. Tariffa indicativa <strong>a partire da 150 € + IVA</strong> in base a lunghezza, materiali e visibilità. Preventivo su richiesta.',
		topicsTitle: 'Temi accettati',
		topics: [
			'Robot educativi e kit per bambini',
			'Programmazione per ragazzi (Scratch, Python, blocchi)',
			'STEM, maker e stampa 3D',
			'Domotica e progetti connessi didattici',
		],
		contactTitle: 'Contatto',
		contactBody:
			'Proposte commerciali: <a href="mailto:contact@robot-educatif.info">contact@robot-educatif.info</a>. Indicate marchio, messaggio e calendario desiderato.',
		billingTitle: 'Fatturazione',
		billingBody:
			'Le prestazioni pubblicitarie sono fatturate da <strong>Sauvtek SARL</strong> (editore). Dati legali: note legali.',
		linksTitle: 'Vedi anche',
		legalLabel: 'Note legali',
		partnershipLabel: 'Proporre un prodotto da testare',
		charterTitle: 'Carta dei link sponsorizzati',
		charterItems: [
			'Ogni link retribuito verso un inserzionista ha <code>rel="sponsored"</code> (oltre a <code>nofollow</code> se applicabile).',
			'Ogni articolo sponsorizzato mostra in evidenza « Articolo sponsorizzato » e il nome dell’inserzionista.',
			'Rifiuto di: casinò e giochi d’azzardo, criptovalute, prodotti sanitari dubbi e ogni argomento fuori tema o ingannevole.',
			'Volume limitato: al massimo <strong>1–2 articoli sponsorizzati al mese</strong> di norma.',
			'Il sito mantiene il <strong>controllo editoriale</strong> e può rifiutare angoli o link non conformi.',
		],
	},
	es: {
		htmlLang: 'es',
		contentLang: 'es',
		home: '/es/',
		breadcrumbHome: 'Inicio',
		title: 'Anunciar en ROBOT éducatif',
		description:
			'Artículos patrocinados sobre robótica educativa: desde 150 € + IVA, temas del sitio, carta de enlaces y contacto.',
		h1: 'Anunciar / colaboraciones patrocinadas',
		updated: 'Última actualización: 4 de diciembre de 2026',
		intro:
			'ROBOT éducatif acoge anunciantes alineados con familias, docentes y aficionados a la robótica, la programación y el maker. Esta página trata los <strong>artículos patrocinados de pago</strong>. Para <strong>proponer un producto para probarlo</strong> sin comprar espacio, consulta la página de colaboración.',
		offerTitle: 'Artículos patrocinados',
		offerBody:
			'Redacción y publicación de un artículo dedicado a tu marca, servicio o evento, con control editorial del sitio. Tarifa orientativa <strong>desde 150 € + IVA</strong> según extensión, materiales y visibilidad. Presupuesto bajo petición.',
		topicsTitle: 'Temáticas aceptadas',
		topics: [
			'Robots educativos y kits infantiles',
			'Programación para jóvenes (Scratch, Python, bloques)',
			'STEM, maker e impresión 3D',
			'Domótica y proyectos conectados pedagógicos',
		],
		contactTitle: 'Contacto',
		contactBody:
			'Propuestas comerciales: <a href="mailto:contact@robot-educatif.info">contact@robot-educatif.info</a>. Indica marca, mensaje y calendario deseado.',
		billingTitle: 'Facturación',
		billingBody:
			'Los servicios publicitarios se facturan mediante <strong>Sauvtek SARL</strong> (editor). Identidad legal: aviso legal.',
		linksTitle: 'También',
		legalLabel: 'Aviso legal',
		partnershipLabel: 'Proponer un producto para probarlo',
		charterTitle: 'Carta de enlaces patrocinados',
		charterItems: [
			'Cada enlace de pago hacia un anunciante lleva <code>rel="sponsored"</code> (y <code>nofollow</code> si procede).',
			'Cada artículo patrocinado muestra claramente « Artículo patrocinado » y el nombre del anunciante al inicio.',
			'Rechazamos casinos y juegos de azar, criptomonedas, productos de salud dudosos y cualquier tema ajeno o engañoso.',
			'Volumen limitado: como máximo <strong>1–2 artículos patrocinados al mes</strong> en principio.',
			'El sitio mantiene el <strong>control editorial</strong> y puede rechazar enfoques o enlaces no conformes.',
		],
	},
	nl: {
		htmlLang: 'nl',
		contentLang: 'nl',
		home: '/nl/',
		breadcrumbHome: 'Home',
		title: 'Adverteren op ROBOT éducatif',
		description:
			'Gesponsorde artikelen over educatieve robotica: vanaf € 150 excl. btw, thema’s van de site, charter en contact.',
		h1: 'Adverteren / gesponsorde samenwerkingen',
		updated: 'Laatst bijgewerkt: 4 december 2026',
		intro:
			'ROBOT éducatif richt zich op gezinnen, leerkrachten en makers. Deze pagina gaat over <strong>betaalde gesponsorde artikelen</strong>. Om een <strong>product aan te bieden om te testen</strong> zonder advertentieruimte, zie de partnershippagina.',
		offerTitle: 'Gesponsorde artikelen',
		offerBody:
			'Redactie en publicatie van een artikel over uw merk, dienst of evenement, met redactionele controle door de site. Richtprijs <strong>vanaf € 150 excl. btw</strong> afhankelijk van lengte, materiaal en zichtbaarheid. Offerte op aanvraag.',
		topicsTitle: 'Onderwerpen',
		topics: [
			'Educatieve robots en kits voor kinderen',
			'Programmeren voor jongeren (Scratch, Python, blokken)',
			'STEM, makers en 3D-printen',
			'Smart home en verbonden leerprojecten',
		],
		contactTitle: 'Contact',
		contactBody:
			'Commerciële voorstellen: <a href="mailto:contact@robot-educatif.info">contact@robot-educatif.info</a>. Vermeld merk, boodschap en gewenste planning.',
		billingTitle: 'Facturatie',
		billingBody:
			'Advertentiediensten worden gefactureerd door <strong>Sauvtek SARL</strong> (uitgever). Juridische gegevens: juridische kennisgeving (FR).',
		linksTitle: 'Zie ook',
		legalLabel: 'Juridische kennisgeving (FR)',
		partnershipLabel: 'Product aanbieden om te testen',
		charterTitle: 'Charter gesponsorde links',
		charterItems: [
			'Elke betaalde link naar een adverteerder heeft <code>rel="sponsored"</code> (eventueel ook <code>nofollow</code>).',
			'Elk gesponsord artikel vermeldt bovenaan duidelijk « Gesponsord artikel » en de naam van de adverteerder.',
			'We weigeren casino’s en gokken, crypto, twijfelachtige gezondheidsproducten en elk off-topic of misleidend onderwerp.',
			'Beperkt volume: doorgaans maximaal <strong>1–2 gesponsorde artikelen per maand</strong>.',
			'De site behoudt <strong>redactionele controle</strong> en kan inhoud weigeren die deze charter schendt.',
		],
	},
};

export function annoncerPathsFor(lang) {
	const copy = ANNONCER_COPY[lang] || ANNONCER_COPY.en;
	const cl = copy.contentLang;
	return {
		partnership: PARTNERSHIP[cl],
		legal: LEGAL[cl],
	};
}