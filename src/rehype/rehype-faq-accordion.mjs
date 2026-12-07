/**
 * Rehype : présente la FAQ visible d'un article en accordéon (gabarit d'article du 29/11/2026).
 * Même détection que rehype-faq-schema (section h2 « FAQ », « Questions fréquentes »… jusqu'au h2 suivant) :
 *  - un titre h3/h4 terminé par « ? » devient le résumé d'un <details>, la réponse suit dans le panneau ;
 *  - un paragraphe commençant par une question en gras devient aussi un <details>.
 * Rien n'est retiré : le texte, les titres et les liens restent dans la page (contenu replié, toujours dans le HTML).
 * Doit tourner après rehypeFaqSchema (le JSON-LD FAQPage est extrait avant la transformation).
 */
const FAQ_HEADING =
	/\b(faq|questions?\s+fr[ée]quentes|foire\s+aux\s+questions|frequently\s+asked|h[äa]ufige\s+fragen|preguntas\s+frecuentes|domande\s+frequenti|veelgestelde\s+vragen)\b/i;

function text(node) {
	if (!node) return '';
	if (node.type === 'text') return node.value;
	if (Array.isArray(node.children)) return node.children.map(text).join('');
	return '';
}
const clean = (s) => s.replace(/\s+/g, ' ').trim();
const isEl = (n, tag) => n && n.type === 'element' && n.tagName === tag;

function chevron() {
	return {
		type: 'element',
		tagName: 'span',
		properties: { className: ['gt-fold__chev'], ariaHidden: 'true' },
		children: [
			{
				type: 'element',
				tagName: 'svg',
				properties: { viewBox: '0 0 24 24', width: '20', height: '20', fill: 'none', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round', strokeLinejoin: 'round' },
				children: [{ type: 'element', tagName: 'path', properties: { d: 'm6 9 6 6 6-6' }, children: [] }],
			},
		],
	};
}

function addClass(node, cls) {
	node.properties = node.properties || {};
	const cur = node.properties.className;
	const list = Array.isArray(cur) ? cur : cur ? String(cur).split(/\s+/) : [];
	if (!list.includes(cls)) list.push(cls);
	node.properties.className = list;
}

function isTableNode(n) {
	if (isEl(n, 'table')) return true;
	if (isEl(n, 'div') && (n.children || []).some((c) => isEl(c, 'table'))) return true;
	return false;
}

/** Tables stay visible outside accordions (catalog B1 / mobile overflow). */
function splitTables(answer) {
	const tables = [];
	const rest = [];
	for (const n of answer) {
		if (isTableNode(n)) tables.push(n);
		else rest.push(n);
	}
	return { tables, rest };
}

function makeDetails(summaryNode, answer) {
	return {
		type: 'element',
		tagName: 'details',
		properties: { className: ['gt-fold', 'gt-fold--faq'] },
		children: [
			{ type: 'element', tagName: 'summary', properties: {}, children: [summaryNode, chevron()] },
			{ type: 'element', tagName: 'div', properties: { className: ['gt-fold__answer'] }, children: answer },
		],
	};
}

function boldQuestion(p) {
	if (!isEl(p, 'p')) return null;
	const kids = (p.children || []).filter((c) => !(c.type === 'text' && !c.value.trim()));
	const first = kids[0];
	if (!isEl(first, 'strong') && !isEl(first, 'b')) return null;
	if (!clean(text(first)).endsWith('?')) return null;
	const idx = p.children.indexOf(first);
	return { strong: first, rest: p.children.slice(idx + 1) };
}

export function rehypeFaqAccordion() {
	return (tree) => {
		const nodes = tree.children || [];
		const out = [];
		for (let i = 0; i < nodes.length; i++) {
			const h = nodes[i];
			if (!isEl(h, 'h2') || !FAQ_HEADING.test(text(h))) {
				out.push(h);
				continue;
			}
			let j = i + 1;
			while (j < nodes.length && !isEl(nodes[j], 'h2')) j++;
			const body = nodes.slice(i + 1, j);
			const section = [];
			let cur = null;
			let count = 0;
			const flush = () => {
				if (cur) {
					const { tables, rest } = splitTables(cur.answer);
					if (tables.length) section.push(...tables);
					section.push(makeDetails(cur.summary, rest.length ? rest : cur.answer));
					count++;
				}
				cur = null;
			};
			for (const n of body) {
				if ((isEl(n, 'h3') || isEl(n, 'h4')) && clean(text(n)).endsWith('?')) {
					flush();
					addClass(n, 'gt-fold__label');
					cur = { summary: n, answer: [] };
					continue;
				}
				if (isEl(n, 'h3') || isEl(n, 'h4')) {
					flush();
					section.push(n);
					continue;
				}
				const bq = boldQuestion(n);
				if (bq) {
					flush();
					const label = { type: 'element', tagName: 'span', properties: { className: ['gt-fold__label'] }, children: [bq.strong] };
					const restText = clean(bq.rest.map(text).join(''));
					const answer = restText || bq.rest.some((c) => c.type === 'element')
						? [{ type: 'element', tagName: 'p', properties: {}, children: bq.rest }]
						: [];
					cur = { summary: label, answer };
					continue;
				}
				if (cur) cur.answer.push(n);
				else section.push(n);
			}
			flush();
			if (count === 0) {
				out.push(h, ...body);
			} else {
				out.push({
					type: 'element',
					tagName: 'section',
					properties: { className: ['gt-faq', 'gt-faq--inline'] },
					children: [h, ...section],
				});
			}
			i = j - 1;
		}
		tree.children = out;
	};
}
