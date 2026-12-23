/**
 * Tableaux RXM natifs (remplace tables_postbuild + table_b1 toptraffic pour comparatif-hub-*).
 * - div.tableau.empile > table → div.rx.rxm-b1 + table.rtable.rx-t2
 * - table direct enfant de .gt-prose → enveloppe .rx-tscroll
 */
import { visit } from 'unist-util-visit';

const HUB_H2 = /^comparatif-hub-\d{4}$/;

function getText(node) {
	if (!node) return '';
	if (node.type === 'text') return node.value || '';
	if (node.type === 'element') {
		return (node.children || []).map(getText).join('');
	}
	return '';
}

function empileTableauToB1(node, h2Id) {
	const wrap = {
		type: 'element',
		tagName: 'div',
		properties: { class: 'rx rxm-b1', ...(h2Id ? { id: h2Id } : {}) },
		children: [],
	};
	const table = node.children?.find((c) => c.type === 'element' && c.tagName === 'table');
	if (!table) return node;

	const thead = table.children?.find((c) => c.tagName === 'thead');
	const tbody = table.children?.find((c) => c.tagName === 'tbody');
	const headRow = thead?.children?.find((c) => c.tagName === 'tr');
	const heads = (headRow?.children || []).filter((c) => c.tagName === 'th').map((th) => th.children || []);

	const bodyRows = [];
	for (const tr of (tbody?.children || []).filter((c) => c.tagName === 'tr')) {
		const tds = tr.children?.filter((c) => c.tagName === 'td') || [];
		if (!tds.length) continue;
		const thProps = { scope: 'row' };
		const dl = tds[0].properties?.dataLabel ?? tds[0].properties?.['data-label'];
		if (dl) thProps['data-label'] = String(dl);
		bodyRows.push({
			type: 'element',
			tagName: 'tr',
			properties: {},
			children: [
				{ type: 'element', tagName: 'th', properties: thProps, children: tds[0].children || [] },
				...tds.slice(1).map((td) => {
					const d = td.properties?.dataLabel ?? td.properties?.['data-label'];
					return {
						type: 'element',
						tagName: 'td',
						properties: d ? { 'data-label': String(d) } : {},
						children: td.children || [],
					};
				}),
			],
		});
	}

	const headText = (idx) => getText({ type: 'element', tagName: 'span', children: heads[idx] || [] });

	wrap.children = [
		{
			type: 'element',
			tagName: 'div',
			properties: { class: 'tbl-wrap' },
			children: [
				{
					type: 'element',
					tagName: 'table',
					properties: {
						class: 'rtable rx-t2',
						...(h2Id ? { 'aria-labelledby': h2Id } : {}),
					},
					children: [
						{
							type: 'element',
							tagName: 'thead',
							properties: {},
							children: [
								{
									type: 'element',
									tagName: 'tr',
									properties: {},
									children: [
										{
											type: 'element',
											tagName: 'th',
											properties: {
												scope: 'col',
												style: 'text-align:left;vertical-align:bottom',
											},
											children: [
												{
													type: 'element',
													tagName: 'span',
													properties: {
														style: 'font:800 1rem var(--f-head);color:var(--ink)',
													},
													children: [{ type: 'text', value: headText(0) }],
												},
											],
										},
										...(headRow?.children || [])
											.filter((c) => c.tagName === 'th')
											.slice(1)
											.map((th) => ({
												type: 'element',
												tagName: 'th',
												properties: { scope: 'col' },
												children: [
													{
														type: 'element',
														tagName: 'b',
														properties: {},
														children: th.children?.length ? th.children : [{ type: 'text', value: getText(th) }],
													},
												],
											})),
									],
								},
							],
						},
						{ type: 'element', tagName: 'tbody', properties: {}, children: bodyRows },
					],
				},
			],
		},
	];
	return wrap;
}

export function rehypeRxmTables() {
	return (tree) => {
		visit(tree, 'element', (node, index, parent) => {
			if (!parent || index == null) return;
			const cls = node.properties?.class || '';
			const classStr = Array.isArray(cls) ? cls.join(' ') : String(cls);
			if (node.tagName !== 'div' || !classStr.includes('tableau') || !classStr.includes('empile')) return;

			let h2Id = null;
			for (let i = index - 1; i >= 0 && i >= index - 5; i--) {
				const sib = parent.children[i];
				if (sib?.type === 'element' && sib.tagName === 'h2' && sib.properties?.id) {
					const id = String(sib.properties.id);
					if (HUB_H2.test(id)) h2Id = id;
					break;
				}
			}

			parent.children[index] = empileTableauToB1(node, h2Id);
		});

		visit(tree, 'element', (node, index, parent) => {
			if (!parent || index == null || node.tagName !== 'table') return;
			const pCls = parent.properties?.class || '';
			const pClass = Array.isArray(pCls) ? pCls.join(' ') : String(pCls);
			if (pClass.includes('gt-prose') || pClass.includes('rx-prose')) {
				const colCount = (node.children || [])
					.find((c) => c.tagName === 'thead' || c.tagName === 'tbody')
					?.children?.find((c) => c.tagName === 'tr')?.children?.length;
				const wide = colCount && colCount >= 4;
				parent.children[index] = {
					type: 'element',
					tagName: 'div',
					properties: { class: wide ? 'rx-tscroll rx-tscroll--w' : 'rx-tscroll' },
					children: [node],
				};
			}
		});
	};
}