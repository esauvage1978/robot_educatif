/**
 * Découpe le corps MD/MDX en sections h2.st + carte blanche rxm-card (parité live / massxf).
 */
import { visit } from 'unist-util-visit';
import { pickRxmProseIcon } from '../lib/rxmProseIcons.mjs';
import { isLotL01RxmSourceFile } from '../data/lotL01ComparatifReprisePaths.mjs';
import { LOT_L02_RXM_PATHS } from '../data/lotL02RxmPaths.mjs';
import { LOT_L03_PATHS } from '../data/lotL03Frontmatter.mjs';

const RXM_PROSE_PATH_RE =
	/(quel-robot-acheter-enfant-5-ans-guide-achat|mbot2-vs-cyberpi|c-arduino-boucles-timing|smart-home-2027-home-assistant-homey-jeedom-alexa|maison-connectee-2027-comparatif)/i;

const LOT_L02_SOURCE_SLUGS = new Set(
	[...LOT_L02_RXM_PATHS].map((urlPath) => {
		const tail = urlPath.replace(/^\/|\/$/g, '').split('/').pop() || '';
		return tail;
	}).filter(Boolean),
);

const L03_FILE_RE = new RegExp(
	Object.values(LOT_L03_PATHS)
		.map((c) =>
			c.file
				.replace(/^src\//, '')
				.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
		)
		.join('|'),
);

function shouldTransform(file) {
	const p = (file?.path || file?.history?.[0] || '').replace(/\\/g, '/');
	if (isLotL01RxmSourceFile(p)) return true;
	if (RXM_PROSE_PATH_RE.test(p)) return true;
	if (L03_FILE_RE.test(p)) return true;
	for (const slug of LOT_L02_SOURCE_SLUGS) {
		if (p.includes(slug)) return true;
	}
	return false;
}

function textOf(node) {
	if (!node) return '';
	if (node.type === 'text') return node.value || '';
	if (node.type === 'element') {
		return (node.children || []).map(textOf).join('').trim();
	}
	return '';
}

function stHeading(title, id, icon, variant, index) {
	const h2Class = ['st', variant].filter(Boolean);
	return {
		type: 'element',
		tagName: 'div',
		properties: { className: ['rx', 'rxm-h'] },
		children: [
			{
				type: 'element',
				tagName: 'h2',
				properties: { className: h2Class, id: id || undefined },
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
										properties: { href: `#rxc-${icon}`, width: '24', height: '24' },
									},
								],
							},
						],
					},
					{
						type: 'element',
						tagName: 'span',
						properties: { className: ['st-band'] },
						children: [{ type: 'text', value: title }],
					},
					{
						type: 'element',
						tagName: 'svg',
						properties: { className: ['sparks'], viewBox: '0 0 20 28', ariaHidden: 'true' },
						children: [
							{ type: 'element', tagName: 'use', properties: { href: '#rxc-ti-sparks' } },
						],
					},
				],
			},
		],
	};
}

function proseCard(children) {
	return {
		type: 'element',
		tagName: 'div',
		properties: { className: ['gt-prose', 'prose', 'rx-prose', 'rxm-card'] },
		children: children.length ? children : [{ type: 'text', value: '' }],
	};
}

export function rehypeRxmProseSections() {
	return (tree, file) => {
		if (!shouldTransform(file)) return;

		const body = tree.children || [];
		const out = [];
		let buf = [];
		let secIndex = 0;

		const flushCard = () => {
			if (!buf.length) return;
			out.push(proseCard(buf));
			buf = [];
		};

		for (const node of body) {
			const cls = node.properties?.className;
			const isSt = Array.isArray(cls) ? cls.includes('st') : cls === 'st' || String(cls || '').includes('st');
			if (node.type === 'element' && node.tagName === 'h2' && !isSt) {
				flushCard();
				const title = textOf(node);
				const id = node.properties?.id;
				const [icon, variant] = pickRxmProseIcon(title, secIndex++);
				out.push(stHeading(title, id, icon, variant, secIndex));
				continue;
			}
			buf.push(node);
		}
		flushCard();

		if (!out.length) return;

		tree.children = [
			{
				type: 'element',
				tagName: 'div',
				properties: { className: ['rxm-prose-split'] },
				children: out,
			},
		];
	};
}