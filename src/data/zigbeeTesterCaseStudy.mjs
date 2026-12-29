/**
 * Shared field measurements for the Zigbee tester case study (Dec 2026 walk).
 * Labels and prose live in zigbeeTesterCaseStudyI18n.mjs.
 */

/** @typedef {'ground' | 'upper'} FloorId */

/**
 * @typedef {Object} MeasurementPoint
 * @property {string} id
 * @property {FloorId} floor
 * @property {number} rssi
 * @property {number} lqi
 */

/** @typedef {'excellent' | 'stable' | 'weak'} QualityKey */

export const CASE_STUDY_WALK_DATE = '2026-12-29';

/** Approximate footprint per level (m²); schematic only. */
export const CASE_STUDY_FLOOR_AREA_M2 = 100;

/** @type {MeasurementPoint[]} */
export const MEASUREMENT_POINTS = [
	{ id: 'bathroom', floor: 'ground', rssi: -65, lqi: 56 },
	{ id: 'corridor_stairs', floor: 'ground', rssi: -85, lqi: 0 },
	{ id: 'homey_room', floor: 'ground', rssi: -47, lqi: 168 },
	{ id: 'kitchen', floor: 'ground', rssi: -69, lqi: 56 },
	{ id: 'dining', floor: 'ground', rssi: -91, lqi: 0 },
	{ id: 'living', floor: 'ground', rssi: -79, lqi: 5 },
	{ id: 'office', floor: 'upper', rssi: -85, lqi: 0 },
	{ id: 'bedroom1', floor: 'upper', rssi: -66, lqi: 71 },
	{ id: 'landing', floor: 'upper', rssi: -70, lqi: 50 },
	{ id: 'toilet', floor: 'upper', rssi: -77, lqi: 15 },
	{ id: 'bedroom2', floor: 'upper', rssi: -85, lqi: 0 },
	{ id: 'bedroom3', floor: 'upper', rssi: -92, lqi: 0 },
];

/** @type {{ id: string; floor: FloorId }[]} */
export const PROPOSED_REPEATERS = [
	{ id: 'repeater_kitchen', floor: 'ground' },
	{ id: 'repeater_landing', floor: 'upper' },
];

/** Firmware-style tiers (lower = worse). −83 dBm and below → weak. */
function rssiTier(rssi) {
	if (rssi > -70) return 3;
	if (rssi >= -82) return 2;
	return 1;
}

function lqiTier(lqi) {
	if (lqi > 150) return 3;
	if (lqi >= 80) return 2;
	return 1;
}

/** @returns {QualityKey} */
export function classifyLinkQuality(rssi, lqi) {
	const tier = Math.min(rssiTier(rssi), lqiTier(lqi));
	if (tier === 3) return 'excellent';
	if (tier === 2) return 'stable';
	return 'weak';
}

/** RSSI tier colours for plan badges (light fill + accent border) and legend dots. */
export function rssiBadgeTheme(rssi) {
	if (rssi > -70) return { bg: '#dcfce7', border: '#15803d' };
	if (rssi >= -82) return { bg: '#ffedd5', border: '#c2410c' };
	return { bg: '#fee2e2', border: '#b91c1c' };
}

/** Legend dot colour (= badge border). */
export function rssiColor(rssi) {
	return rssiBadgeTheme(rssi).border;
}

/** @param {FloorId} floor */
export function pointsForFloor(floor) {
	return MEASUREMENT_POINTS.filter((p) => p.floor === floor);
}

/** Table order within each floor group. */
export const TABLE_POINT_ORDER_GROUND = [
	'homey_room',
	'bathroom',
	'kitchen',
	'corridor_stairs',
	'living',
	'dining',
];

export const TABLE_POINT_ORDER_UPPER = [
	'bedroom1',
	'landing',
	'toilet',
	'office',
	'bedroom2',
	'bedroom3',
];