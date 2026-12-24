import productsData from '../data/products.json' with { type: 'json' };
import { QUIZ_QUESTIONS, QUIZ_RESULTS } from '../data/robotAgeQuiz.mjs';
import { QUIZ_QUESTIONS_EN, QUIZ_RESULTS_EN } from '../data/robotAgeQuiz.en.mjs';
import { goLinksForQuizResult, quizMarketForLang } from './robotAgeQuizCore.mjs';
import { resolveAmazonPriceForProduct } from './productAmazonPrice.mjs';
import { withBase } from './siteUrl';

function resolveImage(r) {
	if (r.image) return r.image;
	const prod = r.productId ? productsData[r.productId] : null;
	return prod?.image || null;
}

function packResults(resultsMap, lang) {
	const market = quizMarketForLang(lang);
	return Object.fromEntries(
		Object.entries(resultsMap).map(([key, r]) => {
			const goLinks = goLinksForQuizResult(key, lang, 3).map((h) => withBase(h));
			const image = resolveImage(r);
			const priceInfo = r.productId ? resolveAmazonPriceForProduct(market, r.productId) : null;
			return [
				key,
				{
					...r,
					href: withBase(r.href),
					image: image ? withBase(image) : null,
					badge: r.badge || (r.productId ? productsData[r.productId]?.badge : null) || null,
					goLinks,
					priceLabel: priceInfo?.label || null,
					priceDate: priceInfo?.date || null,
				},
			];
		}),
	);
}

export function quizQuestionsForLang(lang) {
	if (lang === 'fr') return QUIZ_QUESTIONS;
	return QUIZ_QUESTIONS_EN;
}

export function buildQuizClientPayload(lang) {
	const results = lang === 'fr' ? QUIZ_RESULTS : QUIZ_RESULTS_EN;
	return {
		results: packResults(results, lang),
		compare2027:
			lang === 'fr'
				? withBase('/meilleur-robot-programmable-enfant-2027/')
				: withBase('/en/best-educational-robot-2027/'),
		compare2026:
			lang === 'fr'
				? withBase('/meilleur-robot-programmable-enfant-2026/')
				: withBase('/en/best-educational-robot-2026/'),
	};
}