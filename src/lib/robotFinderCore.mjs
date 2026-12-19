/**
 * Score et filtre le catalogue « Trouveur de robot » (client).
 */

/** @param {number} age @param {{ ageMin: number, ageMax: number }} r */
function ageScore(age, r) {
	if (!age) return 70;
	if (age < r.ageMin) return Math.max(0, 40 - (r.ageMin - age) * 12);
	if (age > r.ageMax) return Math.max(0, 40 - (age - r.ageMax) * 10);
	const mid = (r.ageMin + r.ageMax) / 2;
	return Math.min(100, 92 - Math.abs(age - mid) * 6);
}

/** @param {number} budgetMax @param {{ priceAmount: number }} r */
function budgetScore(budgetMax, r) {
	if (!budgetMax || budgetMax <= 0) return 75;
	const p = r.priceAmount;
	if (p <= budgetMax) return 100;
	const over = p - budgetMax;
	if (over > budgetMax * 0.25) return Math.max(0, 35 - over / 8);
	return Math.max(45, 85 - over / 4);
}

/** Map coding filter → catalog codes */
const CODING_MAP = {
	nocode: ['buttons', 'cards', 'markers'],
	blocks: ['blocks', 'scratch'],
	scratch: ['scratch', 'blocks'],
	python: ['python', 'javascript'],
	arduino: ['arduino', 'javascript'],
};

/** @param {string} filter @param {string[]} coding */
function codingScore(filter, coding) {
	if (!filter || filter === 'any') return 80;
	const want = CODING_MAP[filter] || [filter];
	if (want.some((c) => coding.includes(c))) return 100;
	if (filter === 'blocks' && coding.includes('scratch')) return 95;
	if (filter === 'nocode' && (coding.includes('buttons') || coding.includes('cards'))) return 95;
	return 35;
}

/** @param {string} filter @param {string} screen */
function screenScore(filter, screen) {
	if (!filter || filter === 'any') return 85;
	if (filter === 'none') {
		if (screen === 'none') return 100;
		if (screen === 'optional') return 72;
		return 20;
	}
	if (filter === 'device') {
		if (screen === 'required') return 100;
		if (screen === 'optional') return 85;
		return 25;
	}
	return 85;
}

/** @param {string} filter @param {string[]} context */
function useScore(filter, context) {
	if (!filter || filter === 'any') return 85;
	if (context.includes(filter) || context.includes('both')) return 100;
	if (filter === 'home' && context.includes('school')) return 55;
	if (filter === 'school' && context.includes('home')) return 55;
	return 40;
}

/**
 * @param {object} r robot enrichi
 * @param {{ age?: string, budget?: string, screen?: string, lang?: string, use?: string }} filters
 */
export function compatibilityPercent(r, filters) {
	const age = filters.age ? Number.parseInt(filters.age, 10) : 0;
	const budgetMax = filters.budget ? Number.parseInt(filters.budget, 10) : 0;
	const parts = [
		ageScore(age, r) * 0.32,
		budgetScore(budgetMax, r) * 0.28,
		screenScore(filters.screen, r.screen) * 0.15,
		codingScore(filters.lang || filters.coding, r.coding) * 0.15,
		useScore(filters.use || filters.context, r.context) * 0.1,
	];
	let total = parts.reduce((a, b) => a + b, 0);
	if (r.tags?.includes('editor-pick')) total += 4;
	if (age && age >= r.ageMin && age <= r.ageMax && budgetMax && r.priceAmount <= budgetMax) total += 3;
	return Math.min(99, Math.round(total));
}

/**
 * @param {object[]} robots
 * @param {Record<string, string>} filters
 */
export function rankRobots(robots, filters) {
	const age = filters.age ? Number.parseInt(filters.age, 10) : 0;
	const budgetMax = filters.budget ? Number.parseInt(filters.budget, 10) : 0;

	return robots
		.map((r) => {
			const pct = compatibilityPercent(r, filters);
			return { robot: r, score: pct };
		})
		.filter(({ robot: r, score }) => {
			if (score < 28) return false;
			if (age && (age < r.ageMin - 2 || age > r.ageMax + 2)) return false;
			if (budgetMax > 0 && r.priceAmount > budgetMax * 1.35) return false;
			return true;
		})
		.sort((a, b) => b.score - a.score);
}

export const BUDGET_LIMITS = {
	fr: { min: 30, max: 400, sym: '€' },
	de: { min: 30, max: 400, sym: '€' },
	es: { min: 30, max: 400, sym: '€' },
	it: { min: 30, max: 400, sym: '€' },
	nl: { min: 30, max: 400, sym: '€' },
	uk: { min: 30, max: 350, sym: '£' },
	en: { min: 40, max: 450, sym: '$' },
	ca: { min: 40, max: 500, sym: 'CA$' },
};