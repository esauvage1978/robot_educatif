import { filterRobots } from './robotFinderCore.mjs';

function readFilters(root) {
	return {
		age: root.querySelector('[data-rf-age]')?.value || '',
		budget: root.querySelector('[data-rf-budget]')?.value || 'any',
		screen: root.querySelector('[data-rf-screen]')?.value || 'any',
		coding: root.querySelector('[data-rf-coding]')?.value || 'any',
		context: root.querySelector('[data-rf-context]')?.value || 'any',
		build: root.querySelector('[data-rf-build]')?.value || 'any',
		q: root.querySelector('[data-rf-q]')?.value || '',
	};
}

function formatPrice(robot, lang) {
	const sym = lang === 'en' || lang === 'uk' || lang === 'ca' ? '€' : '€';
	return `~${robot.priceEur} ${sym}`;
}

function formatAges(robot) {
	return `${robot.ageMin}–${robot.ageMax}`;
}

function escapeHtml(s) {
	return String(s)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

/**
 * @param {HTMLElement} root
 */
export function initRobotFinder(root) {
	const robots = JSON.parse(root.dataset.robots || '[]');
	const ui = JSON.parse(root.dataset.ui || '{}');
	const lang = root.dataset.lang || 'fr';
	const list = root.querySelector('[data-rf-list]');
	const count = root.querySelector('[data-rf-count]');
	const empty = root.querySelector('[data-rf-empty]');

	function render() {
		const filters = readFilters(root);
		const ranked = filterRobots(robots, filters);
		if (count) count.textContent = `${ranked.length} ${ui.results || ''}`;
		if (!list) return;
		if (ranked.length === 0) {
			list.innerHTML = '';
			if (empty) empty.hidden = false;
			return;
		}
		if (empty) empty.hidden = true;
		list.innerHTML = ranked
			.map(({ robot: r, score }) => {
				const href = r.hrefResolved || r.href || '#';
				const go = r.goHref;
				const coding = (r.coding || []).join(', ');
				return `<article class="rf-card" data-rf-card>
					<header class="rf-card__head">
						<h3 class="rf-card__title">${escapeHtml(r.name)}</h3>
						<span class="rf-card__score">${escapeHtml(ui.score)} ${Math.round(score)}</span>
					</header>
					<p class="rf-card__brand">${escapeHtml(r.brand)}</p>
					<ul class="rf-card__meta">
						<li><strong>${escapeHtml(ui.ages)}:</strong> ${formatAges(r)}</li>
						<li><strong>${escapeHtml(ui.price)}:</strong> ${formatPrice(r, lang)}</li>
						<li><strong>${escapeHtml(ui.codingLabel)}:</strong> ${escapeHtml(coding)}</li>
						<li><strong>${escapeHtml(ui.screenLabel)}:</strong> ${escapeHtml(r.screen)}</li>
					</ul>
					<p class="rf-card__actions">
						<a class="rf-card__guide" href="${escapeHtml(href)}">${escapeHtml(ui.seeGuide)}</a>
						${go ? ` · <a class="rf-card__go" href="${escapeHtml(go)}" rel="sponsored nofollow">${escapeHtml(ui.amazon)}</a>` : ''}
					</p>
				</article>`;
			})
			.join('');
	}

	root.querySelector('[data-rf-form]')?.addEventListener('submit', (e) => {
		e.preventDefault();
		render();
	});
	root.querySelector('[data-rf-reset]')?.addEventListener('click', (e) => {
		e.preventDefault();
		const form = root.querySelector('[data-rf-form]');
		form?.reset();
		render();
	});
	root.querySelectorAll('[data-rf-age],[data-rf-budget],[data-rf-screen],[data-rf-coding],[data-rf-context],[data-rf-build]').forEach((el) => {
		el.addEventListener('change', () => render());
	});
	root.querySelector('[data-rf-q]')?.addEventListener(
		'input',
		(() => {
			let t = 0;
			return () => {
				clearTimeout(t);
				t = setTimeout(render, 220);
			};
		})(),
	);

	render();
}