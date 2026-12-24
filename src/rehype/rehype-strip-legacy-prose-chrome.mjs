/**
 * Retire le chrome éditorial legacy dupliqué par GuideArticleLayout / GuideRxmAtoc :
 * sommaires manuels, fil d'Ariane dans le corps, blocs « 30 secondes » et points en double.
 */
function walk(nodes, fn) {
	for (const n of nodes || []) {
		fn(n);
		if (n.children) walk(n.children, fn);
	}
}

function classList(node) {
	const c = node.properties?.className;
	if (!c) return [];
	return Array.isArray(c) ? c : String(c).split(/\s+/).filter(Boolean);
}

function hasClass(node, name) {
	return classList(node).includes(name);
}

function isElement(node, tag) {
	return node?.type === 'element' && node.tagName === tag;
}

function stripFromChildren(children) {
	if (!children?.length) return children;
	const out = [];
	for (const n of children) {
		if (n.type === 'element') {
			const id = n.properties?.id;
			if (id === 'cat-answer') continue;
			if (isElement(n, 'section') && hasClass(n, 'gt-points')) continue;
			if (isElement(n, 'section') && hasClass(n, 'gt-faq')) continue;
			if (isElement(n, 'div') && hasClass(n, 'article-toc')) continue;
			if (isElement(n, 'nav') && (hasClass(n, 'page-toc') || hasClass(n, 'breadcrumb') || hasClass(n, 'guide-maillage'))) {
				continue;
			}
		}
		if (n.children) n.children = stripFromChildren(n.children);
		out.push(n);
	}
	return out;
}

export function rehypeStripLegacyProseChrome() {
	return (tree) => {
		tree.children = stripFromChildren(tree.children);
		walk(tree.children, (n) => {
			if (n.children) n.children = stripFromChildren(n.children);
		});
	};
}