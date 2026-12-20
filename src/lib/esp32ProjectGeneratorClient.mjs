import {
	resolveGpio,
	yamlFor,
	priceForPart,
	bomListForProject,
	catalog,
} from './esp32ProjectGeneratorCore.mjs';

const STORAGE_KEY = 'esp32-bom-owned';

function readOwned() {
	try {
		return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
	} catch {
		return {};
	}
}

function writeOwned(map) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
}

function parseQuery() {
	const q = new URLSearchParams(window.location.search);
	return {
		project: q.get('project') || 'co2',
		board: q.get('board') || 'esp32-s3',
		hub: q.get('hub') || 'ha',
		power: q.get('power') || 'usb',
	};
}

function pushQuery(state) {
	const q = new URLSearchParams();
	q.set('project', state.project);
	q.set('board', state.board);
	q.set('hub', state.hub);
	q.set('power', state.power);
	const url = `${window.location.pathname}?${q}`;
	window.history.replaceState({}, '', url);
}

function levelLabel(ui, difficulty) {
	if (difficulty <= 1) return ui.level1;
	if (difficulty === 2) return ui.level2;
	if (difficulty === 3) return ui.level3;
	return ui.level4;
}

export function initEsp32ProjectGenerator(root) {
	const payload = JSON.parse(root.dataset.payload || '{}');
	const { ui, currency, projects, boards, hubs, power, parts, pagePath, lang, goByAsin } = payload;

	function goLink(asin) {
		if (!asin || !goByAsin?.[asin]) return null;
		return goByAsin[asin][lang] ?? goByAsin[asin].fr ?? null;
	}

	let state = { ...parseQuery(), owned: readOwned() };

	const els = {
		projects: root.querySelector('[data-epb-projects]'),
		board: root.querySelector('[data-epb-board]'),
		hub: root.querySelector('[data-epb-hub]'),
		power: root.querySelector('[data-epb-power]'),
		meta: root.querySelector('[data-epb-meta]'),
		wiring: root.querySelector('[data-epb-wiring] tbody'),
		yaml: root.querySelector('[data-epb-yaml]'),
		copyYaml: root.querySelector('[data-epb-copy-yaml]'),
		bom: root.querySelector('[data-epb-bom]'),
		total: root.querySelector('[data-epb-total]'),
		copyLink: root.querySelector('[data-epb-copy-link]'),
		tutorial: root.querySelector('[data-epb-tutorial]'),
		safety: root.querySelector('[data-epb-safety]'),
	};

	function defProject() {
		return projects.find((p) => p.id === state.project) || projects[0];
	}
	function defBoard() {
		return boards.find((b) => b.id === state.board) || boards[0];
	}

	function renderProjectCards() {
		els.projects.innerHTML = '';
		for (const p of projects) {
			const btn = document.createElement('button');
			btn.type = 'button';
			btn.className = `epb-card${state.project === p.id ? ' is-active' : ''}`;
			btn.dataset.project = p.id;
			btn.innerHTML = `<strong>${p.title}</strong><span>${levelLabel(ui, p.difficulty)} · ${p.time}</span>`;
			btn.addEventListener('click', () => {
				state.project = p.id;
				render();
			});
			els.projects.appendChild(btn);
		}
	}

	function renderSelects() {
		els.board.innerHTML = boards
			.map((b) => `<option value="${b.id}"${b.id === state.board ? ' selected' : ''}>${ui[b.labelKey]}</option>`)
			.join('');
		els.hub.innerHTML = hubs
			.map((h) => `<option value="${h.id}"${h.id === state.hub ? ' selected' : ''}>${ui[h.labelKey]}</option>`)
			.join('');
		els.power.innerHTML = power
			.map((p) => `<option value="${p.id}"${p.id === state.power ? ' selected' : ''}>${ui[p.labelKey]}</option>`)
			.join('');
	}

	function renderMeta(proj, board) {
		const note = ui[board.notesKey] || '';
		els.meta.innerHTML = `<p><strong>${ui.difficulty}:</strong> ${levelLabel(ui, proj.difficulty)} · <strong>${ui.time}:</strong> ${proj.time}</p><p class="epb-muted">${note}</p>`;
	}

	function renderWiring(proj, board) {
		const rows = proj.wiring
			.map((row) => {
				const gpio = resolveGpio(board, row);
				const role = ui.wiringRoles[row.role] || row.role;
				const volt = row.voltage === 'pilot' ? 'Pilot' : row.voltage;
				return `<tr><td>${row.signal}</td><td><code>${gpio}</code></td><td>${volt}</td><td>${role}</td></tr>`;
			})
			.join('');
		els.wiring.innerHTML = rows;
	}

	function renderYaml(proj, board) {
		const text = yamlFor(proj.yamlId || proj.id, board, state.hub, ui);
		els.yaml.textContent = text;
	}

	function partKeys(proj) {
		const raw = catalog.projects.find((p) => p.id === proj.id);
		if (!raw) return proj.bomKeys || [];
		return bomListForProject(raw, lang);
	}

	function renderBom(proj) {
		const board = defBoard();
		const boardPartId = board.bomPart;
		const keys = new Set(partKeys(proj));
		keys.add(boardPartId);
		const powerDef = power.find((p) => p.id === state.power);
		if (powerDef?.bomPart) keys.add(powerDef.bomPart);
		keys.add('dupont');

		let total = 0;
		const rows = [...keys].map((key) => {
			const part = parts[key];
			if (!part) return '';
			const price = priceForPart(part, lang);
			const owned = state.owned[key];
			if (!owned) total += price;
			const label = ui.partLabels[key] || key;
			const go = part.asin ? goLink(part.asin) : null;
			const buy = go
				? `<a class="epb-buy" href="${go}" rel="sponsored nofollow noopener" target="_blank">${ui.buyAmazon}</a>`
				: '';
			return `<tr data-part="${key}"><td><label><input type="checkbox" data-own="${key}"${owned ? ' checked' : ''} /> ${label}</label></td><td>${price} ${currency.symbol}</td><td class="epb-bom-buy">${buy}</td></tr>`;
		});
		els.bom.innerHTML = rows.join('');
		els.total.textContent = `${total} ${currency.symbol}`;
	}

	function renderSafety(proj) {
		const key = proj.safetyKey;
		els.safety.hidden = !key || !ui[key];
		if (key && ui[key]) els.safety.textContent = ui[key];
	}

	function renderTutorial(proj) {
		if (!proj.tutorial) {
			els.tutorial.hidden = true;
			return;
		}
		els.tutorial.hidden = false;
		els.tutorial.href = proj.tutorial;
		els.tutorial.textContent = ui.tutorial;
	}

	function render() {
		const proj = defProject();
		const board = defBoard();
		renderProjectCards();
		renderSelects();
		renderMeta(proj, board);
		renderWiring(proj, board);
		renderYaml(proj, board);
		renderBom(proj);
		renderSafety(proj);
		renderTutorial(proj);
		pushQuery(state);
	}

	els.board.addEventListener('change', () => {
		state.board = els.board.value;
		render();
	});
	els.hub.addEventListener('change', () => {
		state.hub = els.hub.value;
		render();
	});
	els.power.addEventListener('change', () => {
		state.power = els.power.value;
		render();
	});

	root.addEventListener('change', (e) => {
		const t = e.target;
		if (t.matches('[data-own]')) {
			const id = t.getAttribute('data-own');
			state.owned[id] = t.checked;
			writeOwned(state.owned);
			renderBom(defProject());
		}
	});

	els.copyYaml.addEventListener('click', async () => {
		const text = els.yaml.textContent;
		try {
			await navigator.clipboard.writeText(text);
			els.copyYaml.textContent = ui.copied;
			setTimeout(() => {
				els.copyYaml.textContent = ui.copyYaml;
			}, 2000);
		} catch {
			/* ignore */
		}
	});

	els.copyLink.addEventListener('click', async () => {
		const url = window.location.href;
		try {
			await navigator.clipboard.writeText(url);
			els.copyLink.textContent = ui.linkCopied;
			setTimeout(() => {
				els.copyLink.textContent = ui.copyLink;
			}, 2000);
		} catch {
			/* ignore */
		}
	});

	if (!projects.some((p) => p.id === state.project)) state.project = projects[0]?.id;
	render();
}