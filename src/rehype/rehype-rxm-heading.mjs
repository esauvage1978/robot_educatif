/**
 * Titres RXM (h2.st) — même structure que scripts/massxf/massxf.py::st
 */
export function rxmStHeading(titleNodes, { icon = 'ti-list', variant = '', id = '' } = {}) {
	const band =
		titleNodes.length === 1 && titleNodes[0].type === 'text'
			? titleNodes
			: [{ type: 'element', tagName: 'span', properties: {}, children: titleNodes }];

	const properties = { className: ['st', ...(variant ? [variant] : [])] };
	if (id) properties.id = id;

	return {
		type: 'element',
		tagName: 'h2',
		properties,
		children: [
			{
				type: 'element',
				tagName: 'span',
				properties: { className: ['st-bubble'] },
				children: [
					{
						type: 'element',
						tagName: 'svg',
						properties: { viewBox: '0 0 24 24', overflow: 'visible', ariaHidden: 'true' },
						children: [
							{
								type: 'element',
								tagName: 'use',
								properties: { width: '24', height: '24', href: `#rxc-${icon}` },
								children: [],
							},
						],
					},
				],
			},
			{
				type: 'element',
				tagName: 'span',
				properties: { className: ['st-band'] },
				children: band,
			},
			{
				type: 'element',
				tagName: 'svg',
				properties: { className: ['sparks'], viewBox: '0 0 20 28', ariaHidden: 'true' },
				children: [
					{
						type: 'element',
						tagName: 'use',
						properties: { href: '#rxc-ti-sparks' },
						children: [],
					},
				],
			},
		],
	};
}

export function rxmHBox(children) {
	return {
		type: 'element',
		tagName: 'div',
		properties: { className: ['rx', 'rxm-h'] },
		children: Array.isArray(children) ? children : [children],
	};
}

const MDX_JSX = new Set(['mdxJsxFlowElement', 'mdxJsxTextElement']);

export function isMdxJsx(node) {
	return node && MDX_JSX.has(node.type);
}

function mdxAttr(node, name) {
	if (!isMdxJsx(node) || !Array.isArray(node.attributes)) return undefined;
	const a = node.attributes.find((x) => x.type === 'mdxJsxAttribute' && x.name === name);
	return a?.value;
}

function setMdxClass(node, list) {
	if (!isMdxJsx(node)) return;
	node.attributes = (node.attributes || []).filter(
		(x) => !(x.type === 'mdxJsxAttribute' && (x.name === 'class' || x.name === 'className')),
	);
	const value = list.join(' ');
	if (value) {
		node.attributes.push({ type: 'mdxJsxAttribute', name: 'class', value });
	}
}

export function elementTag(node) {
	if (node?.type === 'element') return node.tagName;
	if (isMdxJsx(node)) return node.name;
	return undefined;
}

export function isTag(node, tag) {
	return elementTag(node) === tag;
}

export function textContent(node) {
	if (!node) return '';
	if (node.type === 'text') return node.value;
	if (node.type === 'element' || isMdxJsx(node)) return (node.children || []).map(textContent).join('');
	return '';
}

export function classNames(node) {
	if (isMdxJsx(node)) {
		const v = mdxAttr(node, 'class') ?? mdxAttr(node, 'className');
		if (!v) return [];
		return String(v).split(/\s+/).filter(Boolean);
	}
	const c = node?.properties?.className;
	if (!c) return [];
	return Array.isArray(c) ? c : String(c).split(/\s+/).filter(Boolean);
}

export function nodeId(node) {
	if (isMdxJsx(node)) return mdxAttr(node, 'id');
	return node?.properties?.id;
}

export function hasClass(node, name) {
	return classNames(node).includes(name);
}

export function addClass(node, name) {
	const list = classNames(node);
	if (!list.includes(name)) list.push(name);
	if (isMdxJsx(node)) {
		setMdxClass(node, list);
		return;
	}
	node.properties = node.properties || {};
	node.properties.className = list;
}