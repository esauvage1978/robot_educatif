import { rankRobots, BUDGET_LIMITS } from './robotFinderCore.mjs';

function escapeHtml(s) {
	return String(s)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

function readFilters(root) {
	return {
		age: root.querySelector('[data-rf-age]')?.value || '',
		budget: root.querySelector('[data-rf-budget]')?.value || '',
		screen: root.querySelector('[data-rf-screen]')?.value || 'any',
		lang: root.querySelector('[data-rf-lang]')?.value || 'any',
		use: root.querySelector('[data-rf-use]')?.value || 'any',
	};
}

function syncUrl(filters) {
	const url = new URL(window.location.href);
	['age', 'budget', 'screen', 'lang', 'use'].forEach((k) => {
		const v = filters[k];
		if (!v || v === 'any') url.searchParams.delete(k);
		else url.searchParams.set(k, v);
	});
	window.history.replaceState({}, '', url);
}

function loadFromUrl(root) {
	const p = new URLSearchParams(window.location.search);
	['age', 'budget', 'screen', 'lang', 'use'].forEach((k) => {
		const v = p.get(k);
		const el =
			k === 'age'
				? root.querySelector('[data-rf-age]')
				: k === 'budget'
					? root.querySelector('[data-rf-budget]')
					: root.querySelector(`[data-rf-${k}]`);
		if (el && v) {
			el.value = v;
			if (k === 'budget') {
				const out = root.querySelector('[data-rf-budget-out]');
				if (out) out.textContent = v === '400' || v === '450' || v === '500' ? `${v}+` : v;
			}
		}
	});
}

function screenLabel(screen, ui) {
	if (screen === 'none') return ui.screenNo;
	if (screen === 'required') return ui.screenRequired;
	return ui.screenOk;
}

function formatPriceDate(iso, locale, priceAsOf) {
	if (!iso) return '—';
	try {
		const [y, m, d] = String(iso).split('-').map(Number);
		if (!y || !m || !d) return iso;
		const formatted = new Intl.DateTimeFormat(locale || 'fr-FR', {
			year: 'numeric',
			month: 'short',
			day: 'numeric',
		}).format(new Date(y, m - 1, d));
		return priceAsOf ? `${priceAsOf} ${formatted}` : formatted;
	} catch {
		return iso;
	}
}

function codingLabel(coding, ui) {
	if (coding.includes('python')) return ui.codingPython;
	if (coding.includes('arduino')) return ui.codingArduino;
	if (coding.includes('scratch') || coding.includes('blocks')) return ui.codingScratch;
	return ui.codingButtons;
}

function renderTop3(root, ranked, ui, withBase) {
	const host = root.querySelector('[data-rf-top3]');
	if (!host) return;
	const top = ranked.slice(0, 3);
	if (!top.length) {
		host.innerHTML = '';
		return;
	}
	host.innerHTML = top
		.map(({ robot: r, score }) => {
			const goes = (r.goLinks || [])
				.slice(0, 3)
				.map(
					(h, i) =>
						`<a class="rf-go${i === 0 ? ' rf-go--primary' : ''}" href="${escapeHtml(withBase(h))}" rel="sponsored nofollow noopener" target="_blank">${escapeHtml(i === 0 ? ui.amazon : ui.partner)}</a>`,
				)
				.join(' · ');
			const priceWhen = formatPriceDate(r.priceDate, ui.dateLocale, ui.priceAsOf);
			const hi = r.highlight ? `<p class="rf-pick__hi">${escapeHtml(r.highlight)}</p>` : '';
			const shop = goes ? `<p class="rf-pick__shop">${goes}</p>` : '';
			return `<article class="rf-pick">
				<div class="rf-pick__badge">${escapeHtml(ui.compat)} ${score}%</div>
				<h3 class="rf-pick__title">${escapeHtml(r.name)}</h3>
				<p class="rf-pick__meta"><span>${escapeHtml(ui.ages)} ${r.ageMin}–${r.ageMax}</span> · <span>${escapeHtml(ui.longevity)} ${r.longevityYears}</span></p>
				<p class="rf-pick__price">${escapeHtml(r.priceLabel)} <small>(${escapeHtml(priceWhen)})</small></p>
				${hi}
				<p class="rf-pick__actions">
					<a class="rf-pick__guide" href="${escapeHtml(withBase(r.href))}">${escapeHtml(ui.seeGuide)}</a>
				</p>
				${shop}
			</article>`;
		})
		.join('');
}

function renderCompare(root, ranked, ui, withBase) {
	const table = root.querySelector('[data-rf-compare] tbody');
	if (!table) return;
	const top = ranked.slice(0, 3);
	table.innerHTML = top
		.map(
			({ robot: r }) => `<tr>
			<th scope="row">${escapeHtml(r.name)}</th>
			<td>${r.ageMin}–${r.ageMax}</td>
			<td>${escapeHtml(screenLabel(r.screen, ui))}</td>
			<td>${escapeHtml(codingLabel(r.coding, ui))}</td>
			<td>${escapeHtml(r.priceLabel)}</td>
			<td>${escapeHtml(r.highlight || '—')}</td>
			<td>${escapeHtml(r.forWho || '')}</td>
		</tr>`,
		)
		.join('');
}

/**
 * @param {HTMLElement} root
 */
export function initRobotFinder(root) {
	const robots = JSON.parse(root.dataset.robots || '[]');
	const ui = JSON.parse(root.dataset.ui || '{}');
	const base = root.dataset.base || '';
	const withBase = (p) => (p.startsWith('http') ? p : `${base.replace(/\/$/, '')}${p}`);
	const lang = root.dataset.lang || 'fr';
	const limits = BUDGET_LIMITS[lang] || BUDGET_LIMITS.fr;

	function render() {
		const filters = readFilters(root);
		syncUrl(filters);
		const ranked = rankRobots(robots, filters);
		const empty = root.querySelector('[data-rf-empty]');
		if (ranked.length === 0) {
			if (empty) empty.hidden = false;
			renderTop3(root, [], ui, withBase);
			renderCompare(root, [], ui, withBase);
			return;
		}
		if (empty) empty.hidden = true;
		renderTop3(root, ranked, ui, withBase);
		renderCompare(root, ranked, ui, withBase);
	}

	loadFromUrl(root);

	root.querySelector('[data-rf-budget]')?.addEventListener('input', (e) => {
		const v = e.target.value;
		const out = root.querySelector('[data-rf-budget-out]');
		if (out) out.textContent = Number(v) >= limits.max ? `${v}+` : v;
		render();
	});

	root.querySelectorAll('[data-rf-age],[data-rf-screen],[data-rf-lang],[data-rf-use]').forEach((el) => {
		el.addEventListener('input', render);
		el.addEventListener('change', render);
	});

	root.querySelector('[data-rf-copy]')?.addEventListener('click', async () => {
		const url = window.location.href;
		try {
			await navigator.clipboard.writeText(url);
			const btn = root.querySelector('[data-rf-copy]');
			if (btn) {
				const prev = btn.textContent;
				btn.textContent = ui.copyOk || 'OK';
				setTimeout(() => {
					btn.textContent = prev;
				}, 2000);
			}
		} catch {
			/* ignore */
		}
	});

	root.querySelector('[data-rf-print]')?.addEventListener('click', () => window.print());

	render();
}