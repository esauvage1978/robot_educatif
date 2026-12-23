/**
 * Supprime le blockquote « Réponse directe » en tête d'article lorsqu'une carte
 * #cat-answer / rx-ans « La réponse en 30 secondes » est déjà présente (évite le doublon visuel).
 */
function text(node) {
	if (!node) return '';
	if (node.type === 'text') return node.value;
	if (Array.isArray(node.children)) return node.children.map(text).join('');
	return '';
}

const QUICK_ANSWER = /réponse directe/i;
const HAS_CAT_ANSWER = (tree) => {
	const walk = (nodes) => {
		for (const n of nodes || []) {
			if (n.type === 'element') {
				const id = n.properties?.id;
				if (id === 'cat-answer' || id === 'la-reponse-en-30-secondes') return true;
				const cls = n.properties?.className;
				const classes = Array.isArray(cls) ? cls : cls ? String(cls).split(/\s+/) : [];
				if (classes.includes('rx-ans')) return true;
				if (n.tagName === 'h2' && /30 secondes/i.test(text(n))) return true;
			}
			if (n.children && walk(n.children)) return true;
		}
		return false;
	};
	return walk(tree.children);
};

export function rehypeDedupeQuickAnswer() {
	return (tree) => {
		if (!HAS_CAT_ANSWER(tree)) return;
		const kids = tree.children || [];
		for (let i = 0; i < kids.length; i++) {
			const n = kids[i];
			if (n.type === 'element' && n.tagName === 'blockquote' && QUICK_ANSWER.test(text(n))) {
				kids.splice(i, 1);
				break;
			}
		}
	};
}