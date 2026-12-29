#!/usr/bin/env node
/**
 * Empêche la publication silencieuse de fiches /error/ en anglais sur de, es, it, nl :
 * - champs titre / symptômes / correctif obligatoires par langue
 * - gabarit éditorial (causes, prévention) non vide et sans repli sur l’anglais générique
 */
import {
	buildCatalogErrors,
	buildErrorPageModel,
	BRANDS,
	PRODUCTS,
	ERROR_PAGE_LOCALES,
} from '../src/data/unifiedErrorCatalog.mjs';
import { ERROR_EDITORIAL_LANGS } from '../src/data/errorPageEditorialLocales.mjs';

const REQUIRED_FIELDS = ['title', 'symptoms', 'fix'];
const LOCALES = ERROR_EDITORIAL_LANGS;
const EN_TEMPLATE_MARKERS = /\b(Before factory resets|Quarterly housekeeping|Bookmark this article|For wireless gear)\b/;

const brandBySlug = Object.fromEntries(BRANDS.map((b) => [b.slug, b]));
const productBySlug = Object.fromEntries(PRODUCTS.map((p) => [p.slug, p]));

const failures = [];

function stripMdBold(text) {
	return String(text || '').replace(/\*\*/g, '');
}

function answer30LocaleKey(lang) {
	return lang === 'uk' || lang === 'ca' ? 'en' : lang;
}

const FALLBACK_LANGS = ['de', 'es', 'it', 'nl'];
const FALLBACK_FIELDS = ['title', 'symptoms', 'fix'];

for (const entry of buildCatalogErrors()) {
	for (const field of FALLBACK_FIELDS) {
		const v = entry[field];
		if (typeof v !== 'object') continue;
		if (String(v.fr || '').trim() === String(v.en || '').trim()) continue;
		for (const lang of FALLBACK_LANGS) {
			if (String(v[lang] || '').trim() === String(v.en || '').trim()) {
				failures.push(
					`${entry.slug} [${lang}] repli anglais silencieux sur ${field} (fr≠en mais ${lang}===en)`,
				);
			}
		}
	}
	for (const lang of LOCALES) {
		for (const field of REQUIRED_FIELDS) {
			const v = entry[field];
			if (typeof v !== 'object' || !String(v[lang] || '').trim()) {
				failures.push(`${entry.slug} [${lang}] champ manquant: ${field}`);
			}
		}
		const brand = brandBySlug[entry.brand_slug];
		const primary = entry.product_slug ? productBySlug[entry.product_slug] : null;
		const productLabel = primary?.name ?? entry.product_slug ?? brand?.name ?? '';
		const model = buildErrorPageModel(entry, lang, {
			productLabel,
			brandName: brand?.name ?? entry.brand_slug,
			heroImage: '/images/blog-thumbnails/erreurs-debutant-domotique-faq.webp',
		});
		const causes = model.sections.find((s) => s.id === 'causes')?.paragraphs ?? [];
		if (!causes.length || causes.some((p) => !String(p).trim())) {
			failures.push(`${entry.slug} [${lang}] causes vides`);
		}
		const prevention = model.sections.find((s) => s.id === 'prevention')?.paragraphs ?? [];
		if (!prevention.length) {
			failures.push(`${entry.slug} [${lang}] prévention vide`);
		}
		const editorial = [...causes, ...prevention, model.conclusion, ...model.faq.map((f) => f.answer)].join(
			' ',
		);
		if (EN_TEMPLATE_MARKERS.test(editorial)) {
			failures.push(`${entry.slug} [${lang}] résidu gabarit anglais`);
		}
	}

	const answerPack = entry.answer30;
	if (answerPack && typeof answerPack === 'object') {
		const customByLang = Object.fromEntries(
			Object.entries(answerPack)
				.filter(([, v]) => v != null && String(v).trim())
				.map(([k, v]) => [k, stripMdBold(String(v).trim())]),
		);
		for (const lang of Object.keys(ERROR_PAGE_LOCALES)) {
			const brand = brandBySlug[entry.brand_slug];
			const primary = entry.product_slug ? productBySlug[entry.product_slug] : null;
			const productLabel = primary?.name ?? entry.product_slug ?? brand?.name ?? '';
			const model = buildErrorPageModel(entry, lang, {
				productLabel,
				brandName: brand?.name ?? entry.brand_slug,
				heroImage: '/images/blog-thumbnails/erreurs-debutant-domotique-faq.webp',
			});
			const rendered = stripMdBold(model.answer30);
			const key = answer30LocaleKey(lang);
			if (customByLang[key]) continue;
			for (const [otherLang, otherText] of Object.entries(customByLang)) {
				if (otherLang === 'en' && (lang === 'uk' || lang === 'ca')) continue;
				if (rendered === otherText) {
					failures.push(
						`${entry.slug} [${lang}] answer30 reprend le texte « ${otherLang} » sans surcharge propre`,
					);
					break;
				}
			}
		}
	}
}

if (failures.length) {
	console.error(`[verify-error-page-i18n] ${failures.length} problème(s) :`);
	for (const f of failures.slice(0, 40)) console.error('  -', f);
	if (failures.length > 40) console.error(`  … et ${failures.length - 40} autres`);
	process.exit(1);
}

console.log(
	`[verify-error-page-i18n] OK — ${buildCatalogErrors().length} fiches, langues ${LOCALES.join(', ')}.`,
);