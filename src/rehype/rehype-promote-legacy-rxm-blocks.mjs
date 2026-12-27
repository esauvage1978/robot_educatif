/**
 * À la compilation MD/Markdown : transforme le HTML legacy (gt-answer, gt-points, gt-faq)
 * au format RXM natif (comme GuideArticleLayout / massxf A10 A14 A17), sans postbuild.
 */
import { visit } from 'unist-util-visit';
import {
	addClass,
	classNames,
	hasClass,
	isTag,
	nodeId,
	rxmHBox,
	rxmStHeading,
	textContent,
} from './rehype-rxm-heading.mjs';

function isEl(n, tag) {
	return isTag(n, tag);
}

function sparkIcon(name) {
	return {
		type: 'element',
		tagName: 'svg',
		properties: { viewBox: '0 0 24 24', width: '22', height: '22', ariaHidden: 'true' },
		children: [
			{
				type: 'element',
				tagName: 'use',
				properties: { href: `#rxc-${name}` },
				children: [],
			},
		],
	};
}

function upgradeStHeading(h2, { icon = 'ti-watch', variant = 'y', id } = {}) {
	if (!h2 || hasClass(h2, 'st')) return h2;
	const titleText = textContent(h2).replace(/\s+/g, ' ').trim();
	return rxmStHeading([{ type: 'text', value: titleText }], {
		icon,
		variant,
		id: id || h2.properties?.id || 'gt-answer-title',
	});
}

function promoteCatAnswerShell(section) {
	const ans = section.children?.find((c) => isEl(c, 'div') && c.children?.some((x) => hasClass(x, 'rx-ans')));
	if (!ans) return section;
	const rxAns = ans.children?.find((c) => hasClass(c, 'rx-ans'));
	const ansT = rxAns?.children?.find((c) => hasClass(c, 'ans-t'));
	const h2 = ansT?.children?.find((c) => isEl(c, 'h2'));
	if (h2 && !hasClass(h2, 'st')) {
		const idx = ansT.children.indexOf(h2);
		ansT.children[idx] = upgradeStHeading(h2);
	}
	if (rxAns && !classNames(rxAns).includes('rxm-noimg')) {
		const hasImg = rxAns.children?.some((c) => hasClass(c, 'ans-i'));
		if (!hasImg) addClass(rxAns, 'rxm-noimg');
	}
	return section;
}

function promoteAnswer(section) {
	if (nodeId(section) === 'cat-answer' || section.properties?.id === 'cat-answer') {
		const hasAns = section.children?.some(
			(c) => isEl(c, 'div') && (hasClass(c, 'rx') || c.children?.some((x) => hasClass(x, 'rx-ans'))),
		);
		if (hasAns) return promoteCatAnswerShell(section);
	}
	const body = section.children?.find((c) => isEl(c, 'div') && hasClass(c, 'gt-answer__body'));
	const mediaFig =
		section.children?.find((c) => isEl(c, 'figure') && hasClass(c, 'gt-answer__media')) ||
		section.children?.find((c) => isEl(c, 'figure') && hasClass(c, 'gt-answer__media'));
	const ctas = section.children?.find((c) => isEl(c, 'div') && hasClass(c, 'gt-answer__ctas'));
	let h2 = body?.children?.find((c) => isEl(c, 'h2'));
	if (!h2) h2 = section.children?.find((c) => isEl(c, 'h2'));
	if (!body && !h2) return section;

	const titleText = textContent(h2).replace(/\s+/g, ' ').trim();
	const titleId = (h2 && (nodeId(h2) || h2.properties?.id)) || 'gt-answer-title';
	const paras = (body?.children || []).filter((c) => c !== h2);

	let imgNode = null;
	if (mediaFig) {
		const img = mediaFig.children?.find((c) => isEl(c, 'img'));
		if (img) {
			addClass(img, 'rxm-answer-img');
			img.properties = img.properties || {};
			img.properties.width = img.properties.width || '600';
			img.properties.height = img.properties.height || '450';
			img.properties.loading = 'eager';
			img.properties.decoding = 'async';
			img.properties['data-pagefind-meta'] = 'image';
			img.properties['data-nozoom'] = true;
			imgNode = {
				type: 'element',
				tagName: 'div',
				properties: { className: ['ans-i'] },
				children: [img],
			};
		}
	}

	const ansInner = {
		type: 'element',
		tagName: 'div',
		properties: { className: ['ans-t'] },
		children: [
			rxmStHeading([{ type: 'text', value: titleText }], {
				icon: 'ti-watch',
				variant: 'y',
				id: titleId,
			}),
			...paras,
		],
	};

	const ans = {
		type: 'element',
		tagName: 'div',
		properties: {
			className: ['ans', 'rx-ans', ...(imgNode ? [] : ['rxm-noimg'])],
		},
		children: imgNode ? [ansInner, imgNode] : [ansInner],
	};

	const out = {
		type: 'element',
		tagName: 'section',
		properties: { id: 'cat-answer' },
		children: [
			{
				type: 'element',
				tagName: 'div',
				properties: { className: ['rx'] },
				children: [ans],
			},
			...(ctas ? [ctas] : []),
		],
	};
	return out;
}

function liToPoint(li, index) {
	const icons = ['i-check', 'i-star', 'i-info', 'i-bulb'];
	const icon = icons[index % icons.length];
	const kids = (li.children || []).filter((c) => !(c.type === 'text' && !String(c.value).trim()));
	return {
		type: 'element',
		tagName: 'div',
		properties: { className: ['gt-point'] },
		children: [
			{
				type: 'element',
				tagName: 'span',
				properties: { className: ['gt-point__icon'] },
				children: [sparkIcon(icon)],
			},
			{
				type: 'element',
				tagName: 'p',
				properties: { className: ['gt-point__text'] },
				children: kids.length ? kids : [{ type: 'text', value: textContent(li).trim() }],
			},
		],
	};
}

function promotePoints(section) {
	if (hasClass(section, 'rxm-points')) return section;
	const h2 = section.children?.find((c) => isEl(c, 'h2'));
	const hasGrid = section.children?.some((c) => isEl(c, 'div') && hasClass(c, 'gt-points__grid'));
	const ul = section.children?.find((c) => isEl(c, 'ul'));
	if (!h2) return section;

	if (hasGrid) {
		addClass(section, 'rxm-points');
		const titleText = textContent(h2).replace(/\s+/g, ' ').trim();
		const titleId = (h2 && (nodeId(h2) || h2.properties?.id)) || 'gt-points-title';
		if (!hasClass(h2, 'st')) {
			const idx = section.children.indexOf(h2);
			section.children[idx] = rxmHBox([
				rxmStHeading([{ type: 'text', value: titleText }], {
					icon: 'ti-target',
					variant: 'v',
					id: titleId,
				}),
			]);
		}
		if (!section.children.some((c) => hasClass(c, 'rxm-pts'))) {
			const grid = section.children.find((c) => isEl(c, 'div') && hasClass(c, 'gt-points__grid'));
			if (grid) {
				const wrap = {
					type: 'element',
					tagName: 'div',
					properties: { className: ['rx'] },
					children: [
						{
							type: 'element',
							tagName: 'div',
							properties: { className: ['rxm-pts'] },
							children: [grid],
						},
					],
				};
				const gi = section.children.indexOf(grid);
				section.children.splice(gi, 1, wrap);
			}
		}
		return section;
	}

	const titleId = (h2 && (nodeId(h2) || h2.properties?.id)) || 'gt-points-title';
	const titleText = textContent(h2).replace(/\s+/g, ' ').trim();
	const intro = section.children?.find(
		(c) => isEl(c, 'p') && hasClass(c, 'gt-section-intro'),
	);
	const rest = section.children?.filter((c) => c !== h2 && c !== ul && c !== intro);

	let ptsInner = [];
	if (ul && ul.children?.length) {
		const points = ul.children.filter((c) => isEl(c, 'li')).map((li, i) => liToPoint(li, i));
		const grid = {
			type: 'element',
			tagName: 'div',
			properties: { className: ['gt-points__grid'] },
			children: points,
		};
		const folds = points.map((p) => {
			const body = p.children.find((c) => isEl(c, 'p'));
			const label = textContent(body).slice(0, 72).trim();
			return {
				type: 'element',
				tagName: 'details',
				properties: { className: ['gt-fold'] },
				children: [
					{
						type: 'element',
						tagName: 'summary',
						properties: {},
						children: [
							p.children.find((c) => hasClass(c, 'gt-point__icon')),
							{
								type: 'element',
								tagName: 'span',
								properties: { className: ['gt-fold__label'] },
								children: [{ type: 'text', value: label }],
							},
						],
					},
					body || { type: 'element', tagName: 'p', properties: {}, children: [] },
				],
			};
		});
		const list = {
			type: 'element',
			tagName: 'div',
			properties: { className: ['gt-points__list'] },
			children: folds,
		};
		ptsInner = [grid, list];
	} else {
		ptsInner = rest;
	}

	return {
		type: 'element',
		tagName: 'section',
		properties: {
			className: ['gt-points', 'rxm-points'],
			'aria-labelledby': titleId,
		},
		children: [
			rxmHBox([
				rxmStHeading([{ type: 'text', value: titleText }], { icon: 'ti-target', variant: 'v', id: titleId }),
			]),
			...(intro ? [intro] : []),
			{
				type: 'element',
				tagName: 'div',
				properties: { className: ['rx'] },
				children: [
					{
						type: 'element',
						tagName: 'div',
						properties: { className: ['rxm-pts'] },
						children: ptsInner,
					},
				],
			},
		],
	};
}

function promoteFaq(section) {
	if (hasClass(section, 'rxm-faq')) return section;
	const h2 = section.children?.find((c) => isEl(c, 'h2') || isEl(c, 'h3'));
	const details = section.children?.filter((c) => isEl(c, 'details'));
	if (!details.length) return section;
	const titleText = h2 ? textContent(h2) : 'FAQ';
	const titleId = (h2 && (nodeId(h2) || h2.properties?.id)) || 'gt-faq-title';
	return {
		type: 'element',
		tagName: 'section',
		properties: { className: ['gt-faq', 'rxm-faq'] },
		children: [
			rxmHBox([
				rxmStHeading([{ type: 'text', value: titleText.replace(/\s+/g, ' ').trim() }], {
					icon: 'ti-chat',
					variant: 'fq',
					id: titleId,
				}),
			]),
			{
				type: 'element',
				tagName: 'div',
				properties: { className: ['gt-faq__list'] },
				children: details,
			},
		],
	};
}

function visitSections(tree, fn) {
	visit(tree, (node, index, parent) => {
		if (!parent || index == null) return;
		if (!isEl(node, 'section')) return;
		fn(node, index, parent);
	});
}

export function rehypePromoteLegacyRxmBlocks() {
	return (tree) => {
		visitSections(tree, (node, index, parent) => {
			const cl = classNames(node);
			const id = nodeId(node) || node.properties?.id;
			if (id === 'cat-answer' || cl.includes('gt-answer')) {
				parent.children[index] = promoteAnswer(node);
				return;
			}
			if (cl.includes('gt-points') && !cl.includes('rxm-points')) {
				parent.children[index] = promotePoints(node);
				return;
			}
			if (cl.includes('gt-faq') && !cl.includes('rxm-faq')) {
				parent.children[index] = promoteFaq(node);
			}
		});
	};
}