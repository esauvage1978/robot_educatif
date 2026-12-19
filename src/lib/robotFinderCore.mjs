/**
 * Filtrage et score des robots du catalogue (côté client).
 * @typedef {{ id: string, ageMin: number, ageMax: number, priceEur: number, screen: string, coding: string[], context: string[], mobility: boolean, build: string, brands: string[], tags: string[] }} CatalogRobot
 */

/** @param {number} age @param {CatalogRobot} r */
function ageFits(age, r) {
	if (!age) return true;
	return age >= r.ageMin && age <= r.ageMax;
}

/** @param {string} budgetId @param {CatalogRobot} r */
function budgetFits(budgetId, r) {
	if (!budgetId || budgetId === 'any') return true;
	const p = r.priceEur;
	switch (budgetId) {
		case 'lt80':
			return p < 80;
		case '80-150':
			return p >= 80 && p < 150;
		case '150-250':
			return p >= 150 && p < 250;
		case '250-500':
			return p >= 250 && p < 500;
		case '500+':
			return p >= 500;
		default:
			return true;
	}
}

/** @param {string} screenId @param {CatalogRobot} r */
function screenFits(screenId, r) {
	if (!screenId || screenId === 'any') return true;
	if (screenId === 'no-screen') return r.screen === 'none' || r.screen === 'optional';
	if (screenId === 'screen-ok') return r.screen !== 'none';
	if (screenId === 'screen-required') return r.screen === 'required';
	return true;
}

/** @param {string} codingId @param {CatalogRobot} r */
function codingFits(codingId, r) {
	if (!codingId || codingId === 'any') return true;
	return r.coding.includes(codingId);
}

/** @param {string} ctxId @param {CatalogRobot} r */
function contextFits(ctxId, r) {
	if (!ctxId || ctxId === 'any') return true;
	return r.context.includes(ctxId) || r.context.includes('both');
}

/** @param {string} buildId @param {CatalogRobot} r */
function buildFits(buildId, r) {
	if (!buildId || buildId === 'any') return true;
	return r.build === buildId;
}

/**
 * @param {CatalogRobot[]} robots
 * @param {{ age?: string, budget?: string, screen?: string, coding?: string, context?: string, build?: string, q?: string }} filters
 */
export function filterRobots(robots, filters) {
	const age = filters.age ? Number.parseInt(filters.age, 10) : 0;
	const q = (filters.q || '').trim().toLowerCase();

	return robots
		.filter((r) => {
			if (age && !ageFits(age, r)) return false;
			if (!budgetFits(filters.budget, r)) return false;
			if (!screenFits(filters.screen, r)) return false;
			if (!codingFits(filters.coding, r)) return false;
			if (!contextFits(filters.context, r)) return false;
			if (!buildFits(filters.build, r)) return false;
			if (q) {
				const hay = `${r.name} ${r.brand} ${(r.tags || []).join(' ')}`.toLowerCase();
				if (!hay.includes(q)) return false;
			}
			return true;
		})
		.map((r) => ({ robot: r, score: scoreRobot(r, filters, age) }))
		.sort((a, b) => b.score - a.score);
}

/** @param {CatalogRobot} r @param {Record<string, string>} filters @param {number} age */
function scoreRobot(r, filters, age) {
	let s = 50;
	if (age) {
		const mid = (r.ageMin + r.ageMax) / 2;
		s += Math.max(0, 25 - Math.abs(age - mid) * 4);
	}
	if (filters.screen === 'no-screen' && r.screen === 'none') s += 12;
	if (filters.screen === 'screen-required' && r.screen === 'required') s += 8;
	if (filters.coding && filters.coding !== 'any' && r.coding.includes(filters.coding)) s += 15;
	if (filters.context && filters.context !== 'any' && (r.context.includes(filters.context) || r.context.includes('both'))) {
		s += 10;
	}
	if (r.tags?.includes('editor-pick')) s += 6;
	return s;
}

export const BUDGET_BANDS = ['lt80', '80-150', '150-250', '250-500', '500+'];