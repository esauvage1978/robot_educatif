/**
 * Gabarit guide (audit P1-03) pour les pages projet ESP32 FR/EN/UK/CA.
 */
import { ESP32_HUB_PATHS, listProjects, tutorialPath } from './index.mjs';
import { heroForProject } from './heroImages.mjs';
import { UI } from './ui.mjs';

const READ_ALSO_IMAGES = {
	'temperature-humidity': '/images/domotique/esp32-rubrique/vignette-temperature-800.webp',
	'garage-door': '/images/domotique/esp32-rubrique/vignette-garage-800.webp',
	'mmwave-presence': '/images/domotique/esp32-rubrique/hero-esp32-devkit-720.webp',
	'energy-meter': '/images/domotique/esp32-rubrique/vignette-carte-800.webp',
	'water-leak': '/images/domotique/projets-esp32/detecteur-fuite-eau-hero.webp',
	'weather-station': '/images/domotique/esp32-rubrique/vignette-idees-800.webp',
	irrigation: '/images/domotique/esp32-rubrique/vignette-kit-800.webp',
	doorbell: '/images/domotique/esp32-rubrique/hero-esp32-devkit-720.webp',
	'door-window-sensor': '/images/products/esp32-c6-devkitc.webp',
	'led-lighting': '/images/domotique/esp32-rubrique/vignette-idees-800.webp',
	'softener-salt-level': '/images/domotique/adoucisseur/adoucisseur-2-ouvert.webp',
};

const EDITORIAL_UI = {
	fr: {
		answerTitle: 'La réponse en 30 secondes',
		conclusionTitle: 'Notre conclusion',
		readAlsoTitle: 'À lire aussi',
		authorRole: 'Rédacteur domotique sur ROBOT éducatif',
		faqTitle: 'Questions fréquentes',
		answerCta: 'Voir le matériel du projet',
		answerCtaHub: 'Tous les projets ESP32',
		hubDomotique: '/domotique/',
	},
	en: {
		answerTitle: 'The 30-second answer',
		conclusionTitle: 'Our conclusion',
		readAlsoTitle: 'Read also',
		authorRole: 'Smart home editor at ROBOT éducatif',
		faqTitle: 'Frequently asked questions',
		answerCta: 'View project parts list',
		answerCtaHub: 'All ESP32 projects',
		hubDomotique: '/en/smart-home/',
	},
	de: {
		answerTitle: 'Die Antwort in 30 Sekunden',
		conclusionTitle: 'Unser Fazit',
		readAlsoTitle: 'Lesetipp',
		authorRole: 'Smart-Home-Redakteur bei ROBOT éducatif',
		faqTitle: 'Häufige Fragen',
		answerCta: 'Material ansehen',
		answerCtaHub: 'Alle ESP32-Projekte',
		hubDomotique: '/de/smart-home/',
	},
	it: {
		answerTitle: 'La risposta in 30 secondi',
		conclusionTitle: 'Conclusione',
		readAlsoTitle: 'Da leggere anche',
		authorRole: 'Redattore domotica su ROBOT éducatif',
		faqTitle: 'Domande frequenti',
		answerCta: 'Vedi i componenti',
		answerCtaHub: 'Tutti i progetti ESP32',
		hubDomotique: '/it/domotica/',
	},
	es: {
		answerTitle: 'La respuesta en 30 segundos',
		conclusionTitle: 'Conclusión',
		readAlsoTitle: 'Leer también',
		authorRole: 'Redactor domótica en ROBOT éducatif',
		faqTitle: 'Preguntas frecuentes',
		answerCta: 'Ver el material',
		answerCtaHub: 'Todos los proyectos ESP32',
		hubDomotique: '/es/domotica/',
	},
};

function padChapeau(lang, text, min = 60) {
	const t = String(text || '').trim();
	if (t.length >= min) return t;
	const suffix =
		lang === 'fr'
			? ' Guide pas à pas ESPHome : matériel, YAML, intégration Home Assistant et dépannage.'
			: ' Step-by-step ESPHome guide: parts list, YAML, Home Assistant integration and troubleshooting.';
	return (t + suffix).slice(0, 220);
}

function escapeHtml(s) {
	return String(s)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

function buildAnswerHtml(lang, project, loc, eu) {
	if (loc.answer30Html) return loc.answer30Html;
	const level = UI[lang].levels[project.level];
	const main = loc.materials?.[1]?.name || loc.materials?.[0]?.name || 'ESP32-C6';
	const hours = project.durationHours;
	const budget = project.budgetRange[lang];
	if (lang === 'fr') {
		return (
			`<p>Ce projet <strong>${escapeHtml(loc.h1)}</strong> repose sur une carte <strong>ESP32</strong> flashée avec <strong>ESPHome</strong> : ` +
			`capteur ou actionneur principal <strong>${escapeHtml(main)}</strong>, niveau <strong>${escapeHtml(level)}</strong>, ` +
			`environ <strong>${escapeHtml(hours)} h</strong> de montage (${escapeHtml(budget)}). ` +
			`Les entités apparaissent dans <strong>Home Assistant</strong> par l’API chiffrée Wi‑Fi 2,4 GHz, sans cloud obligatoire.</p>`
		);
	}
	return (
		`<p>This <strong>${escapeHtml(loc.h1)}</strong> build uses an <strong>ESP32</strong> board with <strong>ESPHome</strong>: ` +
		`main part <strong>${escapeHtml(main)}</strong>, <strong>${escapeHtml(level)}</strong> level, about <strong>${escapeHtml(hours)} h</strong> ` +
		`(${escapeHtml(budget)}). Entities show up in <strong>Home Assistant</strong> over encrypted 2.4 GHz Wi‑Fi.</p>`
	);
}

function buildConclusionHtml(lang, project, loc, eu) {
	if (loc.conclusionHtml) return loc.conclusionHtml;
	const hub = ESP32_HUB_PATHS[lang];
	const install = tutorialPath(lang, 'install-esphome');
	if (lang === 'fr') {
		return (
			`<p>Si vous suivez le câblage, le YAML fourni et les tests après flash, vous obtenez un nœud local fiable pour <strong>${escapeHtml(loc.h1)}</strong>. ` +
			`Commencez par vérifier le Wi‑Fi 2,4 GHz, puis enchaînez avec les <a href="${hub}">autres fiches projets ESP32</a> ` +
			`ou le guide <a href="${install}">installer ESPHome</a> si le module n’est pas encore actif.</p>`
		);
	}
	return (
		`<p>With the wiring, YAML and checks after flashing, you get a dependable local node for <strong>${escapeHtml(loc.h1)}</strong>. ` +
		`Confirm 2.4 GHz Wi‑Fi coverage, then browse <a href="${hub}">more ESP32 projects</a> or the <a href="${install}">install ESPHome</a> guide if needed.</p>`
	);
}

function readAlsoCards(lang, project) {
	const all = listProjects();
	const idx = all.findIndex((p) => p.id === project.id);
	const picks = [1, 2, 3].map((n) => all[(idx + n) % all.length]);
	return picks.map((p) => ({
		title: p.locales[lang].h1,
		href: p.paths[lang],
		text: p.locales[lang].objective.split('. ')[0] + '.',
		image: READ_ALSO_IMAGES[p.id] ?? '/images/domotique/esp32-rubrique/hero-esp32-devkit-720.webp',
	}));
}

/**
 * @param {'fr'|'en'|'de'|'it'|'es'} lang
 * @param {ReturnType<import('./index.mjs').getProjectBySlug>} project
 */
export function buildEsp32Guide(lang, project) {
	const loc = project.locales[lang];
	const eu = EDITORIAL_UI[lang] ?? EDITORIAL_UI.en;
	const ui = UI[lang];
	const hero = heroForProject(project.id);
	const homeHref = lang === 'fr' ? '/' : `/${lang}/`;

	const breadcrumb = [
		{ label: ui.home, href: homeHref },
		{ label: ui.section, href: eu.hubDomotique },
		{ label: ui.hubName, href: ESP32_HUB_PATHS[lang] },
		{ label: loc.h1 },
	];

	const chapeau = loc.chapeau ?? padChapeau(lang, loc.description, 60);

	return {
		breadcrumb,
		h1: loc.h1,
		lede: chapeau,
		chapeau,
		authorRole: eu.authorRole,
		illustration: {
			src: hero.src,
			srcSmall: hero.srcSmall,
			width: hero.width,
			height: hero.height,
			alt: loc.h1,
		},
		answer: {
			title: eu.answerTitle,
			html: buildAnswerHtml(lang, project, loc, eu),
			ctaLabel: eu.answerCta,
			ctaHref: '#materiel',
			ctaProductHref: ESP32_HUB_PATHS[lang],
			ctaProductLabel: eu.answerCtaHub,
		},
		answer30Html: buildAnswerHtml(lang, project, loc, eu),
		conclusionHtml: buildConclusionHtml(lang, project, loc, eu),
		conclusionTitle: eu.conclusionTitle,
		pointsTitle: '',
		pointsIntro: '',
		points: [],
		productsTitle: '',
		productsIntro: '',
		products: [],
		faqTitle: eu.faqTitle,
		faq: (loc.faq ?? []).map((f) => ({
			question: f.question,
			answerHtml: `<p>${escapeHtml(f.answer)}</p>`,
		})),
		readAlsoTitle: eu.readAlsoTitle,
		readAlso: readAlsoCards(lang, project),
	};
}