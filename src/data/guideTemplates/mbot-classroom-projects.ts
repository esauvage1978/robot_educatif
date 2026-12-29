import type { GuideTemplate } from './types';

type MbotLang = 'fr' | 'en' | 'de' | 'it' | 'es';

const shells: Record<MbotLang, Omit<GuideTemplate, 'h1' | 'lede' | 'faq' | 'readAlso'>> = {
	fr: {
		breadcrumb: [
			{ label: 'Accueil', href: '/' },
			{ label: 'Blog', href: '/blog/' },
			{ label: '10 projets mBot gratuits pour la classe' },
		],
		authorRole: 'Éditeur de ROBOT éducatif',
		illustration: {
			src: '/images/illustrations/robot-pedagogique-ecole.webp',
			width: 960,
			height: 540,
			alt: '10 projets mBot gratuits pour la classe',
		},
		answer: {
			title: 'La réponse en 30 secondes',
			html:
				'<strong>10 activités mBot</strong> progressives du premier déplacement aux capteurs, avec <strong>durée</strong>, compétences, défi et <strong>fiches PDF</strong> élèves + corrigés mBlock.',
			ctaLabel: 'Télécharger les PDF',
			ctaHref: '#telecharger-pdf',
			ctaProductLabel: 'Voir le mBot',
			ctaProductHref: '/mbot-avis-faut-il-acheter-pour-un-enfant/',
		},
		pointsTitle: 'Les points à vérifier',
		pointsIntro: 'Avant la séance 1 :',
		points: [
			{ icon: 'learn', title: 'mBlock installé', text: 'Postes prêts avant la séance 1.' },
			{ icon: 'family', title: 'Groupement', text: '1 robot pour 2 à 3 élèves.' },
			{ icon: 'shield', title: 'USB de secours', text: 'Si le Bluetooth mBlock bloque en classe.' },
		],
		productsTitle: '',
		productsIntro: '',
		products: [],
		faqTitle: 'FAQ',
		readAlsoTitle: 'À lire aussi',
	},
	en: {
		breadcrumb: [
			{ label: 'Home', href: '/en/' },
			{ label: '10 free mBot classroom projects' },
		],
		authorRole: 'ROBOT éducatif editor',
		illustration: {
			src: '/images/illustrations/robot-pedagogique-ecole.webp',
			width: 960,
			height: 540,
			alt: 'Pupils programming mBot robots in a classroom',
		},
		answer: {
			title: 'The answer in 30 seconds',
			html:
				'<strong>10 progressive mBot activities</strong> with duration, skills, challenge, and free <strong>PDF pupil sheets</strong> plus mBlock solution diagrams.',
			ctaLabel: 'Download PDFs',
			ctaHref: '#download-pdf',
			ctaProductLabel: 'mBot review',
			ctaProductHref: '/en/mbot-review-worth-buying/',
		},
		pointsTitle: 'Classroom checklist',
		pointsIntro: 'Before session 1:',
		points: [
			{ icon: 'learn', title: 'Install mBlock', text: 'Add the mBot device before session 1.' },
			{ icon: 'family', title: 'Grouping', text: '1 robot for 2–3 pupils (~8 kits for 24 children).' },
			{ icon: 'shield', title: 'USB cables', text: 'When Bluetooth fails on crowded Wi‑Fi.' },
		],
		productsTitle: '',
		productsIntro: '',
		products: [],
		faqTitle: 'FAQ',
		readAlsoTitle: 'Read also',
	},
	de: {
		breadcrumb: [
			{ label: 'Startseite', href: '/de/' },
			{ label: '10 kostenlose mBot-Klassenprojekte' },
		],
		authorRole: 'ROBOT éducatif Redaktion',
		illustration: {
			src: '/images/illustrations/10-projets-mbot-gratuits-classe-faciles.webp',
			width: 960,
			height: 540,
			alt: '10 mBot-Klassenprojekte',
		},
		answer: {
			title: 'Die Antwort in 30 Sekunden',
			html:
				'<strong>10 progressive mBot-Aktivitäten</strong> mit Dauer, Kompetenzen, Challenge und kostenlosen <strong>PDF-Arbeitsblättern</strong> plus mBlock-Lösungen.',
			ctaLabel: 'PDF herunterladen',
			ctaHref: '#telecharger-pdf',
		},
		pointsTitle: 'Checkliste Klasse',
		pointsIntro: '',
		points: [
			{ icon: 'learn', title: 'mBlock', text: 'Vor Sitzung 1 auf allen PCs installieren.' },
			{ icon: 'family', title: 'Gruppen', text: '1 Roboter für 2–3 Schüler.' },
			{ icon: 'shield', title: 'USB', text: 'Wenn Bluetooth in der Klasse ausfällt.' },
		],
		productsTitle: '',
		productsIntro: '',
		products: [],
		faqTitle: 'FAQ',
		readAlsoTitle: 'Weiterlesen',
	},
	it: {
		breadcrumb: [
			{ label: 'Home', href: '/it/' },
			{ label: '10 progetti mBot gratis per la classe' },
		],
		authorRole: 'Redazione ROBOT éducatif',
		illustration: {
			src: '/images/illustrations/10-projets-mbot-gratuits-classe-faciles.webp',
			width: 960,
			height: 540,
			alt: '10 progetti mBot per la classe',
		},
		answer: {
			title: 'La risposta in 30 secondi',
			html:
				'<strong>10 attività mBot</strong> progressive con durata, competenze, sfida e <strong>schede PDF</strong> per gli alunni più soluzioni mBlock.',
			ctaLabel: 'Scarica i PDF',
			ctaHref: '#telecharger-pdf',
		},
		pointsTitle: 'Da verificare',
		pointsIntro: '',
		points: [
			{ icon: 'learn', title: 'mBlock', text: 'Installato prima della prima lezione.' },
			{ icon: 'family', title: 'Gruppi', text: '1 robot ogni 2–3 alunni.' },
			{ icon: 'shield', title: 'USB', text: 'Se il Bluetooth non funziona.' },
		],
		productsTitle: '',
		productsIntro: '',
		products: [],
		faqTitle: 'FAQ',
		readAlsoTitle: 'Da leggere anche',
	},
	es: {
		breadcrumb: [
			{ label: 'Inicio', href: '/es/' },
			{ label: '10 proyectos mBot gratis para clase' },
		],
		authorRole: 'Redacción ROBOT éducatif',
		illustration: {
			src: '/images/illustrations/10-projets-mbot-gratuits-classe-faciles.webp',
			width: 960,
			height: 540,
			alt: '10 proyectos mBot para clase',
		},
		answer: {
			title: 'La respuesta en 30 segundos',
			html:
				'<strong>10 actividades mBot</strong> progresivas con duración, competencias, reto y <strong>fichas PDF</strong> para alumnos más soluciones mBlock.',
			ctaLabel: 'Descargar PDF',
			ctaHref: '#telecharger-pdf',
		},
		pointsTitle: 'Puntos a comprobar',
		pointsIntro: '',
		points: [
			{ icon: 'learn', title: 'mBlock', text: 'Instalado antes de la primera sesión.' },
			{ icon: 'family', title: 'Grupos', text: '1 robot por cada 2–3 alumnos.' },
			{ icon: 'shield', title: 'USB', text: 'Si falla el Bluetooth en clase.' },
		],
		productsTitle: '',
		productsIntro: '',
		products: [],
		faqTitle: 'FAQ',
		readAlsoTitle: 'Leer también',
	},
};

const readAlsoFr = [
	{
		title: 'Premier programme mBot',
		href: '/mon-premier-programme-mbot/',
		text: 'Avant le projet 1 en classe.',
		image: '/images/blog-thumbnails/mon-premier-programme-mbot.webp',
	},
	{
		title: 'Robot pédagogique pour l’école',
		href: '/robot-pedagogique-ecole/',
		text: 'Choisir le matériel pour la classe.',
		image: '/images/blog-thumbnails/robot-pedagogique-ecole.webp',
	},
];

export function mbotClassroomGuide(
	lang: MbotLang,
	opts: {
		title: string;
		description: string;
		faqSchema?: { question: string; answer: string }[];
	},
): GuideTemplate {
	const shell = shells[lang];
	return {
		...shell,
		h1: opts.title,
		lede: opts.description,
		faq: (opts.faqSchema ?? []).map((f) => ({
			question: f.question,
			answerHtml: `<p>${f.answer}</p>`,
		})),
		readAlso: lang === 'fr' ? readAlsoFr : [],
	};
}

export function mbotClassroomGuideForSlug(slug: string, fm: { title: string; description: string; faqSchema?: { question: string; answer: string }[] }): GuideTemplate | null {
	const map: Record<string, MbotLang> = {
		'10-projets-mbot-gratuits-classe-faciles': 'fr',
		'10-free-mbot-classroom-projects': 'en',
		'10-kostenlose-mbot-klassenprojekte': 'de',
		'10-progetti-mbot-gratis-classe': 'it',
		'10-proyectos-mbot-gratis-clase': 'es',
	};
	const lang = map[slug];
	if (!lang) return null;
	return mbotClassroomGuide(lang, fm);
}