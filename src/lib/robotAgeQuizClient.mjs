import { pickQuizResults } from './robotAgeQuizCore.mjs';

function escapeHtml(s) {
	return String(s)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

function renderGoButtons(r, ui) {
	return (r.goLinks || [])
		.map((href, i) => {
			const label = i === 0 ? ui.amazonCta : ui.partnerCta;
			const cls = i === 0 ? 'cta y rqz-amazon' : 'cta v rqz-partner';
			return `<a class="${cls}" href="${escapeHtml(href)}" target="_blank" rel="sponsored nofollow noopener">${escapeHtml(label)}</a>`;
		})
		.join(' ');
}

function renderResultCard(r, ui) {
	const img = r.image
		? `<div class="rqz-pick__media"><img src="${escapeHtml(r.image)}" alt="" width="320" height="320" loading="lazy" decoding="async" /></div>`
		: '';
	const badge = r.badge ? `<span class="rqz-pick__badge">${escapeHtml(r.badge)}</span>` : '';
	const price =
		r.priceLabel
			? `<p class="rqz-pick__price price"><svg viewBox="0 0 24 24" aria-hidden="true" class="price-ico"><use href="#rxc-i-tag" /></svg><strong>${escapeHtml(r.priceLabel)}</strong>${r.priceDate ? `<span class="price-date"> · ${escapeHtml(ui.releveLabel)} ${escapeHtml(r.priceDate)}</span>` : ''}</p>`
			: '';
	const goes = renderGoButtons(r, ui);
	return `<article class="rqz-pick">
		${img}
		<div class="rqz-pick__body">
			${badge}
			<h4 class="rqz-pick__title">${escapeHtml(r.name)}</h4>
			<p class="rqz-pick__summary">${escapeHtml(r.summary)}</p>
			${price}
			<p class="rqz-pick__meta"><span class="rqz-chip">${escapeHtml(ui.agesLabel)} · ${escapeHtml(r.ages)}</span><span class="rqz-chip">${escapeHtml(ui.langsLabel)} · ${escapeHtml(r.langs)}</span></p>
			<div class="rqz-pick__actions">
				<a class="cta v rqz-guide" href="${escapeHtml(r.href)}">${escapeHtml(ui.guideCta)}</a>
				${goes}
			</div>
		</div>
	</article>`;
}

function renderAltItem(r, ui) {
	return `<li class="rqz-alt-item">
		<strong>${escapeHtml(r.name)}</strong>
		<span>${escapeHtml(r.summary)}</span>
		<a href="${escapeHtml(r.href)}">${escapeHtml(ui.altRead)}</a>
	</li>`;
}

function syncTiles(root, name, value) {
	root.querySelectorAll(`[data-rqz-name="${name}"]`).forEach((input) => {
		const tile = input.closest('.rqz-tile');
		if (tile) tile.classList.toggle('is-active', input.value === value);
	});
}

function readForm(form) {
	const f = new FormData(form);
	return {
		age: String(f.get('age') || ''),
		screen: String(f.get('screen') || 'either'),
		budget: String(f.get('budget') || '100-200'),
	};
}

function updateResults(root, payload, ui) {
	const form = root.querySelector('[data-rqz-form]');
	const box = root.querySelector('[data-rqz-result]');
	const primary = root.querySelector('[data-rqz-primary]');
	const alt = root.querySelector('[data-rqz-alt]');
	if (!form || !box || !primary || !alt) return;

	const { age, screen, budget } = readForm(form);
	if (!age) {
		box.hidden = true;
		return;
	}

	const ids = pickQuizResults(age, screen, budget, payload.results);
	const main = payload.results[ids[0]];
	if (!main) {
		box.hidden = true;
		return;
	}

	primary.innerHTML = renderResultCard(main, ui);
	alt.innerHTML = ids.slice(1).map((id) => renderAltItem(payload.results[id], ui)).join('');
	box.hidden = false;
}

/**
 * @param {HTMLElement} root
 */
export function initRobotAgeQuiz(root) {
	const payload = JSON.parse(root.dataset.payload || '{}');
	const ui = JSON.parse(root.dataset.ui || '{}');

	const form = root.querySelector('[data-rqz-form]');
	form?.addEventListener('change', (e) => {
		const t = e.target;
		if (t instanceof HTMLInputElement && t.type === 'radio') {
			syncTiles(root, t.name, t.value);
			updateResults(root, payload, ui);
		}
	});

	form?.addEventListener('submit', (e) => {
		e.preventDefault();
		updateResults(root, payload, ui);
		root.querySelector('[data-rqz-result]')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
	});

	form?.querySelectorAll('input[type="radio"]:checked').forEach((input) => {
		if (input instanceof HTMLInputElement) syncTiles(root, input.name, input.value);
	});
}