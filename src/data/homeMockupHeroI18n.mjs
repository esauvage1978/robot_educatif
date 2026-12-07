/**
 * Copie héros accueil alignée sur la maquette validée (corps de page — le <title> reste SEO).
 */
export const HOME_MOCKUP_HERO = {
	fr: {
		h1: 'Apprendre à programmer. Créer sans limites.',
		h1Em: 'Connecter son quotidien.',
		lead: 'Le site de référence pour la robotique éducative, la programmation, la domotique et les projets Maker.',
		ctaPrimary: 'Découvrir les guides',
		ctaPrimaryHref: '/blog/',
		ctaSecondary: 'Voir la vidéo (1 min)',
	},
	en: {
		h1: 'Learn to code. Create without limits.',
		h1Em: 'Connect your everyday life.',
		lead: 'Guides and tutorials for educational robots, coding, smart home and maker projects.',
		ctaPrimary: 'Browse guides',
		ctaPrimaryHref: '/en/buying-guides/',
		ctaSecondary: 'Watch the video (1 min)',
	},
	uk: {
		h1: 'Learn to code. Create without limits.',
		h1Em: 'Connect your everyday life.',
		lead: 'Guides for educational robots, coding, smart home and maker projects.',
		ctaPrimary: 'Browse guides',
		ctaPrimaryHref: '/uk/buying-guides/',
		ctaSecondary: 'Watch the video (1 min)',
	},
	ca: {
		h1: 'Learn to code. Create without limits.',
		h1Em: 'Connect your everyday life.',
		lead: 'Guides for educational robots, coding, smart home and maker projects.',
		ctaPrimary: 'Browse guides',
		ctaPrimaryHref: '/ca/buying-guides/',
		ctaSecondary: 'Watch the video (1 min)',
	},
	de: {
		h1: 'Programmieren lernen. Grenzenlos gestalten.',
		h1Em: 'Den Alltag vernetzen.',
		lead: 'Ratgeber zu Lernrobotern, Programmierung, Smart Home und Maker-Projekten.',
		ctaPrimary: 'Ratgeber entdecken',
		ctaPrimaryHref: '/de/kaufberater/',
		ctaSecondary: 'Video ansehen (1 Min.)',
	},
	it: {
		h1: 'Imparare a programmare. Creare senza limiti.',
		h1Em: 'Collegare la quotidianità.',
		lead: 'Guide su robot educativi, programmazione, domotica e progetti maker.',
		ctaPrimary: 'Scopri le guide',
		ctaPrimaryHref: '/it/marchi/',
		ctaSecondary: 'Guarda il video (1 min)',
	},
	es: {
		h1: 'Aprender a programar. Crear sin límites.',
		h1Em: 'Conectar el día a día.',
		lead: 'Guías de robots educativos, programación, domótica y proyectos maker.',
		ctaPrimary: 'Ver las guías',
		ctaPrimaryHref: '/es/marcas/',
		ctaSecondary: 'Ver el vídeo (1 min)',
	},
	nl: {
		h1: 'Leren programmeren. Creëren zonder grenzen.',
		h1Em: 'Je dagelijks leven verbinden.',
		lead: 'Gidsen over leerrobots, programmeren, slimme woning en makerprojecten.',
		ctaPrimary: 'Gidsen bekijken',
		ctaPrimaryHref: '/nl/lego-education-merk/',
		ctaSecondary: 'Bekijk de video (1 min)',
	},
};

export function homeMockupHero(lang) {
	return HOME_MOCKUP_HERO[lang] || HOME_MOCKUP_HERO.en;
}