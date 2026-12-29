/**
 * Retire le chrome éditorial legacy dupliqué par GuideArticleLayout / GuideRxmAtoc :
 * sommaires manuels, fil d'Ariane dans le corps, blocs « 30 secondes » et points en double.
 */
import { hasClass, isTag, nodeId } from './rehype-rxm-heading.mjs';

function walk(nodes, fn) {
	for (const n of nodes || []) {
		fn(n);
		if (n.children) walk(n.children, fn);
	}
}

function isElement(node, tag) {
	return isTag(node, tag);
}

function hasRxmAnswer(section) {
	if (!isElement(section, 'section')) return false;
	const scan = (nodes) => {
		for (const c of nodes || []) {
			if (hasClass(c, 'rx-ans')) return true;
			if (c.children && scan(c.children)) return true;
		}
		return false;
	};
	return scan(section.children);
}

function stripFromChildren(children) {
	if (!children?.length) return children;
	const out = [];
	for (const n of children) {
		const block = n.type === 'element' || n.type === 'mdxJsxFlowElement';
		if (block) {
			const id = nodeId(n) || n.properties?.id;
			if (id === 'cat-answer' && hasRxmAnswer(n)) {
				out.push(n);
				continue;
			}
			if (id === 'cat-answer') continue;
			if (isElement(n, 'section') && hasClass(n, 'gt-points') && hasClass(n, 'rxm-points')) {
				out.push(n);
				continue;
			}
			if (isElement(n, 'section') && hasClass(n, 'gt-points')) continue;
			if (isElement(n, 'section') && hasClass(n, 'gt-faq') && hasClass(n, 'rxm-faq')) {
				out.push(n);
				continue;
			}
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