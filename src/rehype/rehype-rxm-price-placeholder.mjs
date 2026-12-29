import { hasNumericPriceLabel } from '../lib/productDisplayPrice.mjs';

function text(node) {
	if (!node) return '';
	if (node.type === 'text') return node.value;
	if (Array.isArray(node.children)) return node.children.map(text).join('');
	return '';
}

function classList(node) {
	const c = node?.properties?.className;
	if (!c) return [];
	return Array.isArray(c) ? c : String(c).split(/\s+/);
}

function isPriceSpan(node) {
	return node?.type === 'element' && node.tagName === 'span' && classList(node).includes('price');
}

/** Retire les pastilles `.price` jaunes sans montant (placeholder MDX). */
export function rehypeRxmPricePlaceholder() {
	return (tree) => {
		const walk = (nodes, parent) => {
			if (!nodes) return;
			for (let i = nodes.length - 1; i >= 0; i--) {
				const n = nodes[i];
				if (isPriceSpan(n) && !hasNumericPriceLabel(text(n))) {
					nodes.splice(i, 1);
					continue;
				}
				if (n.children) walk(n.children, n);
			}
		};
		walk(tree.children, tree);
	};
}