// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import { rehypeAmazonExternalLinks } from './src/rehype/rehype-amazon-external-links.mjs';
import { rehypeRepairMarkdownLinks } from './src/rehype/rehype-repair-markdown-links.mjs';
import { rehypePrependBaseForInternalLinks } from './src/rehype/rehype-prepend-base-internal-links.mjs';
import { rehypePrependBaseForPublicImages } from './src/rehype/rehype-prepend-base-public-images.mjs';
import { rehypeImageSize } from './src/lib/rehype-image-size.mjs';
import { rehypeFaqSchema } from './src/rehype/rehype-faq-schema.mjs';
import { rehypeFaqAccordion } from './src/rehype/rehype-faq-accordion.mjs';
import { rehypeRxmTables } from './src/rehype/rehype-rxm-tables.mjs';
import { rehypeDedupeQuickAnswer } from './src/rehype/rehype-dedupe-quick-answer.mjs';
import { rehypeRxmPricePlaceholder } from './src/rehype/rehype-rxm-price-placeholder.mjs';
import { rehypeStripLegacyProseChrome } from './src/rehype/rehype-strip-legacy-prose-chrome.mjs';
import { rehypePromoteLegacyRxmBlocks } from './src/rehype/rehype-promote-legacy-rxm-blocks.mjs';
import { remarkReadingTime } from './src/lib/remark-reading-time.mjs';
import { remarkFlagRxmAnswerHero } from './src/lib/remark-flag-rxm-answer-hero.mjs';
import { normalizeAstroBase } from './src/lib/astroBase.mjs';
import { vitePluginDevWampUrlMirror } from './src/vite/dev-wamp-url-mirror.mjs';
import { vitePluginDevGoRedirect } from './src/vite/dev-go-redirect.mjs';
import { vitePluginDevPagefind } from './src/vite/dev-pagefind.mjs';
import { buildSitemapMetadata } from './src/lib/sitemapMetadata.mjs';
import { isSearchPagePath } from './src/lib/siteSearch.mjs';
import { excludeFromSitemap } from './src/lib/sitemapExclude.mjs';
import { SITEMAP_REDIRECTED_PATHS } from './src/lib/sitemapRedirectedPaths.mjs';
// Build metadata synchronously at config time
const { articleDates, latestDate, domotiqueLatest } = buildSitemapMetadata();

const redirectedPaths = SITEMAP_REDIRECTED_PATHS;

// https://astro.build/config
// ASTRO_BASE : sous-dossier WAMP uniquement (npm run dev:wamp / build:wamp).
// Production (robot-educatif.info) : `npm run build` force base = / (voir package.json).
const outDir = process.env.ASTRO_OUT_DIR || 'dist';

export default defineConfig({
	site: 'https://robot-educatif.info',
	// Port fixe : un `npm run dev` par site, sans se marcher dessus.
	server: { port: 4321 },
	base: normalizeAstroBase(process.env.ASTRO_BASE),
	outDir,
	// Une seule clé par chemin (avec slash final) : Astro traite /x et /x/ comme la même
	// route statique — déclarer les deux provoque les collisions de build.
	redirects: {
		'/domotique/codes-erreurs-domotique/': '/domotique/codes-erreurs-depannage-zigbee-home-assistant-shelly/',
		'/domotique/pieces-detachees-sav-domotique/': '/domotique/pieces-detachees-capteurs-compatibles-moins-cher/',
		'/outils/quel-robot-educatif-choisir/': '/quel-robot-educatif-choisir/',
		'/de/lernroboter-finden/': '/de/lernroboter-finder/',
		'/nl/educatieve-robot-kiezen/': '/nl/educatieve-robot-kiezer/',
		'/domotique/100-projets-domotique-utiles-2026/': '/domotique/configurateur-projet-domotique/',
		'/domotique/maison-connectee-sans-cloud-100-pourcent-locale/': '/domotique/debuter-domotique-par-ou-commencer/',
		'/domotique/automatiser-porte-garage-homey/': '/domotique/ouvrir-porte-garage-smartphone-esp32-esphome/',
		'/domotique/suivre-consommation-electrique-prise-connectee/': '/domotique/projets/suivi-consommation-electrique/',
		'/domotique/volet-roulant-sans-neutral/': '/domotique/projets/volet-roulant-connecte/',
		'/python-listes-et-boucles-for/': '/python-boucles-for-while/',
		'/meilleur-robot-educatif-6-ans/': '/quel-robot-acheter-enfant-6-ans-guide-achat/',
		'/robot-enfant-6-ans/': '/quel-robot-acheter-enfant-6-ans-guide-achat/',
		'/en/robot-for-8-year-old/': '/en/best-robot-for-an-8-year-old/',
		'/en/robot-for-10-year-old/': '/en/best-robot-for-a-10-year-old/',
		'/en/robot-for-12-year-old/': '/en/best-robot-for-a-12-year-old/',
		'/en/best-screen-free-coding-toys/': '/en/best-robot-for-a-6-year-old/',
		'/partenaires/gotodirect/': '/partenaires/',
		'/en/partners/gotodirect/': '/en/partners/',
		'/uk/partners/gotodirect/': '/uk/partners/',
		'/ca/partners/gotodirect/': '/ca/partners/',
		'/de/partner/gotodirect/': '/de/partner/',
		'/it/partner/gotodirect/': '/it/partner/',
		'/es/socios/gotodirect/': '/es/socios/',
		'/nl/partners/gotodirect/': '/nl/partners/',
		'/domotique/debuter-en-domotique-guide-complet/': '/domotique/debuter-domotique-par-ou-commencer/',
		'/fr-ca/domotique/debuter-en-domotique-guide-complet/':
			'/fr-ca/domotique/debuter-domotique-par-ou-commencer/',
		'/nl/zigbee-bereik-tester-homey-pro-esp32-c6/': '/nl/smart-home/zigbee-bereik-tester-homey-pro-esp32-c6/',
		'/en/smart-home/begin-smart-home-complete-guide/': '/en/smart-home/getting-started/',
		'/uk/smart-home/begin-smart-home-complete-guide/': '/uk/smart-home/getting-started/',
		'/ca/smart-home/begin-smart-home-complete-guide/': '/ca/smart-home/getting-started/',
		'/de/smart-home/smart-home-einstieg-kompletter-leitfaden/': '/de/smart-home/einstieg/',
		'/it/domotica/iniziare-domotica-guida-completa/': '/it/domotica/come-iniziare/',
		'/es/domotica/empezar-domotica-guia-completa/': '/es/domotica/como-empezar/',
	},
	integrations: [
		mdx({
			remarkPlugins: [remarkReadingTime, remarkFlagRxmAnswerHero],
			rehypePlugins: [
				rehypeRepairMarkdownLinks,
				rehypeAmazonExternalLinks,
				rehypePrependBaseForPublicImages,
				rehypePrependBaseForInternalLinks,
				rehypeImageSize,
				rehypeFaqSchema,
				rehypeFaqAccordion,
				rehypeRxmTables,
				rehypeDedupeQuickAnswer,
				rehypePromoteLegacyRxmBlocks,
				rehypeStripLegacyProseChrome,
				rehypeRxmPricePlaceholder,
			],
		}),
		sitemap({
			filter: (page) => {
				const url = new URL(page);
				// Live 404 — excluded from dist sitemap (see src/content/live-import/sitemap/).
				if (url.pathname.match(/^\/downloads\/mbot\/.*\.pdf$/)) return false;
				const path = url.pathname;
				
				// Exclude 301 redirected pages
				if (redirectedPaths.has(path)) {
					return false;
				}
				
				// Exclude internal pages, 404, and search
				// Pages d'aperçu (noindex) : jamais dans le sitemap
				if (path.startsWith('/apercu/')) {
					return false;
				}

				if (path.includes('/stats-articles-interne') || path.endsWith('/404') || isSearchPagePath(path)) {
					return false;
				}

				if (excludeFromSitemap(path)) {
					return false;
				}

				return true;
			},
			serialize: (item) => {
				const url = new URL(item.url);
				const path = url.pathname;
				
				// Add lastmod for blog articles
				if (path.match(/^\/[a-z0-9-]+\/$/) && 
				    !path.match(/^\/(blog|categorie|programmation|recherche|about|contact|partenariat|mentions-legales|politique-de-confidentialite|gestion-des-cookies)\//)) {
					const slug = path.replace(/^\/|\/$/g, '');
					const date = articleDates.get(slug);
					if (date) {
						return {
							...item,
							lastmod: date,
						};
					}
				}
				
				// Articles domotique : /domotique/<slug>/
				const domo = path.match(/^\/domotique\/([a-z0-9-]+)\/$/);
				if (domo) {
					const date = articleDates.get(`domotique/${domo[1]}`);
					if (date) return { ...item, lastmod: date };
				}
				if (path === '/domotique/' && domotiqueLatest) {
					return { ...item, lastmod: domotiqueLatest };
				}

				// Add lastmod for home and category pages (latest article date)
				if (path === '/' || path.startsWith('/categorie/')) {
					return {
						...item,
						lastmod: latestDate,
					};
				}
				
				return item;
			},
		}),
	],
	// Évite 2 requêtes CSS bloquantes sur le chemin critique (LCP / FCP en lab 4G).
	build: {
		inlineStylesheets: 'always',
	},
	markdown: {
		remarkPlugins: [remarkReadingTime, remarkFlagRxmAnswerHero],
		rehypePlugins: [
			rehypeRepairMarkdownLinks,
			rehypeAmazonExternalLinks,
			rehypePrependBaseForPublicImages,
			rehypePrependBaseForInternalLinks,
			rehypeImageSize,
			rehypeFaqSchema,
			rehypeFaqAccordion,
			rehypeRxmTables,
			rehypeDedupeQuickAnswer,
			rehypePromoteLegacyRxmBlocks,
			rehypeStripLegacyProseChrome,
			rehypeRxmPricePlaceholder,
		],
	},
	vite: {
		plugins: [vitePluginDevWampUrlMirror(), vitePluginDevGoRedirect(), vitePluginDevPagefind()],
		server: { strictPort: true },
		preview: { strictPort: true },
	},
});
