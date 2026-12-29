/**
 * Shared field measurements for the Zigbee tester case study (Dec 2025 walk).
 * Labels and prose live in zigbeeTesterCaseStudyI18n.mjs.
 */

/** @typedef {'ground' | 'upper'} FloorId */

/**
 * @typedef {Object} PlanRect
 * @property {number} x
 * @property {number} y
 * @property {number} w
 * @property {number} h
 */

/**
 * @typedef {Object} MeasurementPoint
 * @property {string} id
 * @property {FloorId} floor
 * @property {number} rssi
 * @property {number} lqi
 * @property {PlanRect} plan
 */

/**
 * @typedef {Object} ProposedRepeater
 * @property {string} id
 * @property {FloorId} floor
 * @property {number} cx
 * @property {number} cy
 */

export const CASE_STUDY_WALK_DATE = '2026-12-29';

/** Approximate footprint per level (m²); schematic only. */
export const CASE_STUDY_FLOOR_AREA_M2 = 100;

/** @type {MeasurementPoint[]} */
export const MEASUREMENT_POINTS = [
	{ id: 'bathroom', floor: 'ground', rssi: -65, lqi: 56, plan: { x: 4, y: 6, w: 28, h: 22 } },
	{ id: 'corridor_stairs', floor: 'ground', rssi: -85, lqi: 0, plan: { x: 34, y: 6, w: 18, h: 22 } },
	{ id: 'homey_room', floor: 'ground', rssi: -47, lqi: 168, plan: { x: 54, y: 6, w: 42, h: 22 } },
	{ id: 'kitchen', floor: 'ground', rssi: -69, lqi: 56, plan: { x: 4, y: 30, w: 36, h: 28 } },
	{ id: 'dining', floor: 'ground', rssi: -91, lqi: 0, plan: { x: 4, y: 60, w: 40, h: 34 } },
	{ id: 'living', floor: 'ground', rssi: -79, lqi: 5, plan: { x: 44, y: 60, w: 52, h: 34 } },
	{ id: 'office', floor: 'upper', rssi: -85, lqi: 0, plan: { x: 4, y: 6, w: 36, h: 24 } },
	{ id: 'bedroom1', floor: 'upper', rssi: -66, lqi: 71, plan: { x: 54, y: 6, w: 42, h: 24 } },
	{ id: 'landing', floor: 'upper', rssi: -70, lqi: 50, plan: { x: 38, y: 32, w: 24, h: 22 } },
	{ id: 'toilet', floor: 'upper', rssi: -77, lqi: 15, plan: { x: 64, y: 32, w: 18, h: 22 } },
	{ id: 'bedroom2', floor: 'upper', rssi: -85, lqi: 0, plan: { x: 4, y: 58, w: 40, h: 36 } },
	{ id: 'bedroom3', floor: 'upper', rssi: -92, lqi: 0, plan: { x: 46, y: 58, w: 50, h: 36 } },
];

/** @type {ProposedRepeater[]} */
export const PROPOSED_REPEATERS = [
	{ id: 'repeater_kitchen', floor: 'ground', cx: 40, cy: 38 },
	{ id: 'repeater_landing', floor: 'upper', cx: 50, cy: 43 },
];

/** Firmware-style tiers (lower = worse). */
function rssiTier(rssi) {
	if (rssi > -70) return 3;
	if (rssi >= -83) return 2;
	return 1;
}

function lqiTier(lqi) {
	if (lqi > 150) return 3;
	if (lqi >= 80) return 2;
	return 1;
}

/** @returns {'EXCELLENT' | 'STABLE' | 'FAIBLE'} */
export function classifyLinkQuality(rssi, lqi) {
	const tier = Math.min(rssiTier(rssi), lqiTier(lqi));
	if (tier === 3) return 'EXCELLENT';
	if (tier === 2) return 'STABLE';
	return 'FAIBLE';
}

/** RSSI-only colour for floor-plan dots (legend = RSSI). */
export function rssiColor(rssi) {
	if (rssi > -70) return '#16a34a';
	if (rssi >= -83) return '#ea580c';
	return '#dc2626';
}

/** @param {FloorId} floor */
export function pointsForFloor(floor) {
	return MEASUREMENT_POINTS.filter((p) => p.floor === floor);
}

/** @param {FloorId} floor */
export function repeatersForFloor(floor) {
	return PROPOSED_REPEATERS.filter((r) => r.floor === floor);
}

/** Table order: ground floor rows then upper, without decorative stairs row. */
export const TABLE_POINT_ORDER = [
	'homey_room',
	'bathroom',
	'kitchen',
	'corridor_stairs',
	'living',
	'dining',
	'bedroom1',
	'landing',
	'toilet',
	'office',
	'bedroom2',
	'bedroom3',
];