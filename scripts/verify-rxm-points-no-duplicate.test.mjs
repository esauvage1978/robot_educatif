#!/usr/bin/env node
/**
 * Les points clés RXM ne doivent pas avoir de liste repliable en doublon de la grille
 * (réf. guide 5 ans / promotePoints depuis <ul>).
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { rehypePromoteLegacyRxmBlocks } from '../src/rehype/rehype-promote-legacy-rxm-blocks.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function walk(nodes, fn) {
	for (const n of nodes || []) {
		fn(n);
		if (n.children) walk(n.children, fn);
	}
}

function classNames(node) {
	const c = node?.properties?.className;
	if (!c) return [];
	return Array.isArray(c) ? c : String(c).split(/\s+/).filter(Boolean);
}

function hasClass(node, name) {
	return classNames(node).includes(name);
}

test('rehype promotePoints depuis <ul> : grille sans gt-points__list', () => {
	const tree = {
		type: 'root',
		children: [
			{
				type: 'element',
				tagName: 'section',
				properties: { className: ['gt-points'] },
				children: [
					{
						type: 'element',
						tagName: 'h2',
						properties: { id: 'gt-points-title' },
						children: [{ type: 'text', value: 'Les points clés' }],
					},
					{
						type: 'element',
						tagName: 'ul',
						properties: {},
						children: [
							{
								type: 'element',
								tagName: 'li',
								properties: {},
								children: [{ type: 'text', value: 'Premier point' }],
							},
						],
					},
				],
			},
		],
	};

	rehypePromoteLegacyRxmBlocks()(tree);

	let listCount = 0;
	let gridCount = 0;
	walk(tree.children, (n) => {
		if (hasClass(n, 'gt-points__list')) listCount++;
		if (hasClass(n, 'gt-points__grid')) gridCount++;
	});
	assert.equal(listCount, 0, 'gt-points__list ne doit pas être généré');
	assert.equal(gridCount, 1, 'une seule grille attendue');
});

test('GuideRxmPoints.astro : pas de markup gt-points__list', () => {
	const src = fs.readFileSync(
		path.join(ROOT, 'src/components/guide-rxm/GuideRxmPoints.astro'),
		'utf8',
	);
	assert.equal(src.includes('gt-points__list'), false);
});

test('rxm-v1.css : liste repliable masquée sous .rxm-pts', () => {
	const css = fs.readFileSync(path.join(ROOT, 'scripts/massxf/massxf.css'), 'utf8');
	assert.match(css, /\.rx \.rxm-pts \.gt-points__list\{display:none!important\}/);
});