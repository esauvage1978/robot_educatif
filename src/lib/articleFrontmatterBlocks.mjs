import { z } from 'astro/zod';

export const articlePointSchema = z.object({
	icon: z.string().optional(),
	title: z.string(),
	text: z.string(),
});

export const articleFaqItemSchema = z.object({
	question: z.string(),
	/** HTML autorisé (liens internes). */
	answer: z.string(),
});

const richTextBlock = z.union([
	z.string(),
	z.object({
		html: z.string(),
		title: z.string().optional(),
	}),
]);

export const articleStructureFrontmatterSchema = z.object({
	/** Réponse en 30 secondes (HTML). */
	answer30: richTextBlock.optional(),
	pointsIntro: z.string().optional(),
	points: z.array(articlePointSchema).optional(),
	/** Conclusion éditoriale (hors encarts GscIntentCta). */
	conclusion: richTextBlock.optional(),
	faq: z.array(articleFaqItemSchema).optional(),
	/** Ne pas injecter les blocs listés (ex. answer, faq) — contenu déjà dans le corps. */
	structureSkip: z.array(z.enum(['answer', 'points', 'conclusion', 'faq'])).optional(),
});

/** @typedef {z.infer<typeof articleStructureFrontmatterSchema>} ArticleStructureFrontmatter */

/**
 * @param {unknown} raw
 * @returns {ArticleStructureFrontmatter | undefined}
 */
export function normalizeArticleStructure(raw) {
	if (!raw || typeof raw !== 'object') return undefined;
	const parsed = articleStructureFrontmatterSchema.safeParse(raw);
	return parsed.success ? parsed.data : undefined;
}

/**
 * @param {string | { html: string; title?: string } | undefined} block
 * @returns {{ html: string; title?: string } | null}
 */
export function normalizeRichBlock(block) {
	if (!block) return null;
	if (typeof block === 'string') return { html: block };
	return block.html ? block : null;
}

/**
 * @param {Record<string, unknown> | null | undefined} fm
 * @returns {ArticleStructureFrontmatter | undefined}
 */
export function structureFromFrontmatter(fm) {
	if (!fm) return undefined;
	const data = normalizeArticleStructure({
		answer30: fm.answer30,
		pointsIntro: fm.pointsIntro,
		points: fm.points,
		conclusion: fm.conclusion,
		faq: fm.faq,
		structureSkip: fm.structureSkip,
	});
	if (!data) return undefined;
	const has =
		data.answer30 ||
		(data.points && data.points.length > 0) ||
		data.conclusion ||
		(data.faq && data.faq.length > 0);
	return has ? data : undefined;
}

/**
 * @param {{ question: string; answer: string }[] | undefined} faqFrontmatter
 * @param {{ question: string; answer: string }[] | undefined} faqSchema
 */
export function mergeFaqSchema(faqFrontmatter, faqSchema = []) {
	const fromFm =
		faqFrontmatter?.map((f) => ({
			question: f.question,
			answer: f.answer.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
		})) ?? [];
	if (!fromFm.length) return faqSchema ?? [];
	return [...fromFm, ...(faqSchema ?? [])];
}