/** Si le corps contient un bloc réponse RXM inline, masquer le héros du gabarit (comme guide 5 ans). */
const RXM_ANSWER_IN_BODY = /\bclass=["'][^"']*gt-answer\b|id=["']cat-answer["']|<section[^>]+id=["']cat-answer["']/

export function remarkFlagRxmAnswerHero() {
	return (_tree, file) => {
		const src = String(file.value || '');
		if (!RXM_ANSWER_IN_BODY.test(src)) return;
		file.data.astro ??= {};
		file.data.astro.frontmatter ??= {};
		file.data.astro.frontmatter.hideHeroMedia = true;
	};
}