/** Modèle de propagation simplifié (log-distance + murs) — usage client uniquement. */

export const WALL_MATERIALS = {
	drywall: { id: 'drywall', lossDb: 3 },
	brick: { id: 'brick', lossDb: 6 },
	stone: { id: 'stone', lossDb: 10 },
	concrete: { id: 'concrete', lossDb: 14 },
	glass: { id: 'glass', lossDb: 2 },
};

export const PROTOCOLS = {
	zigbee: {
		id: 'zigbee',
		txDbm: 10,
		pathLossN: 3.1,
		refLoss1m: 40,
		hopPenaltyDb: 4,
		repeaterMinDbm: -75,
		mesh: true,
		wallScale: 1,
	},
	thread: {
		id: 'thread',
		txDbm: 8,
		pathLossN: 3.0,
		refLoss1m: 40,
		hopPenaltyDb: 4,
		repeaterMinDbm: -75,
		mesh: true,
		wallScale: 1,
	},
	wifi24: {
		id: 'wifi24',
		txDbm: 20,
		pathLossN: 3.2,
		refLoss1m: 38,
		hopPenaltyDb: 5,
		repeaterMinDbm: -72,
		mesh: true,
		wallScale: 1.05,
	},
	wifi5: {
		id: 'wifi5',
		txDbm: 20,
		pathLossN: 3.6,
		refLoss1m: 42,
		hopPenaltyDb: 5,
		repeaterMinDbm: -70,
		mesh: true,
		wallScale: 1.25,
	},
	zwave: {
		id: 'zwave',
		txDbm: 14,
		pathLossN: 2.35,
		refLoss1m: 36,
		hopPenaltyDb: 3,
		repeaterMinDbm: -78,
		mesh: true,
		wallScale: 0.85,
	},
};

export const SLAB_ATTENUATION_DB = 14;
export const FLOOR_HEIGHT_M = 2.8;

const dist2d = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

function dist3d(a, b, floorA, floorB) {
	const dx = a.x - b.x;
	const dy = a.y - b.y;
	const dz = (floorB - floorA) * FLOOR_HEIGHT_M;
	return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

function segIntersect(ax, ay, bx, by, cx, cy, dx, dy) {
	const denom = (bx - ax) * (dy - cy) - (by - ay) * (dx - cx);
	if (Math.abs(denom) < 1e-9) return false;
	const ua = ((dx - cx) * (ay - cy) - (dy - cy) * (ax - cx)) / denom;
	const ub = ((bx - ax) * (ay - cy) - (by - ay) * (ax - cx)) / denom;
	return ua > 0.001 && ua < 0.999 && ub > 0.001 && ub < 0.999;
}

export function countWallsBetween(p1, p2, walls, wallScale = 1) {
	let loss = 0;
	let count = 0;
	for (const w of walls) {
		if (segIntersect(p1.x, p1.y, p2.x, p2.y, w.x1, w.y1, w.x2, w.y2)) {
			const mat = WALL_MATERIALS[w.material] || WALL_MATERIALS.drywall;
			loss += mat.lossDb * wallScale;
			count += 1;
		}
	}
	return { lossDb: loss, count };
}

export function linkRssi(
	proto,
	from,
	to,
	fromFloor,
	toFloor,
	walls,
	floorWalls = [],
) {
	const d = Math.max(0.5, dist3d(from, to, fromFloor, toFloor));
	const { lossDb: wallLoss } = countWallsBetween(from, to, walls, proto.wallScale);
	let rssi =
		proto.txDbm - proto.refLoss1m - 10 * proto.pathLossN * Math.log10(d) - wallLoss;
	if (fromFloor !== toFloor) {
		const cross = floorWalls.length ? countWallsBetween(from, to, floorWalls, proto.wallScale) : { lossDb: SLAB_ATTENUATION_DB };
		rssi -= cross.lossDb || SLAB_ATTENUATION_DB;
	}
	return rssi;
}

export function dbmToLqi(dbm) {
	if (dbm > -60) return Math.round(200 + ((Math.min(dbm, -45) - -60) / 15) * 55);
	if (dbm > -75) return Math.round(140 + ((dbm + 75) / 15) * 59);
	if (dbm > -85) return Math.round(80 + ((dbm + 85) / 10) * 59);
	return Math.max(0, Math.round(20 + ((dbm + 100) / 15) * 60));
}

export function signalStatus(dbm) {
	if (dbm > -60) return 'excellent';
	if (dbm > -75) return 'good';
	if (dbm > -85) return 'marginal';
	return 'dead';
}

/** @typedef {{ id: string, x: number, y: number, floor: number }} Repeater */

/**
 * @returns {{ active: Repeater[], hops: Map<string, number> }}
 */
export function resolveMesh(coord, repeaters, proto, walls, floorWalls) {
	const nodes = [{ id: 'coord', x: coord.x, y: coord.y, floor: coord.floor ?? 0 }];
	for (const r of repeaters) nodes.push(r);
	const hops = new Map([['coord', 0]]);
	const activeIds = new Set(['coord']);
	const queue = ['coord'];
	const minDbm = proto.repeaterMinDbm;

	while (queue.length) {
		const curId = queue.shift();
		const cur = nodes.find((n) => n.id === curId);
		const curHops = hops.get(curId) ?? 0;
		for (const n of nodes) {
			if (n.id === curId || activeIds.has(n.id)) continue;
			const rssi = linkRssi(
				proto,
				cur,
				n,
				cur.floor,
				n.floor,
				linkWallsForFloors(walls, cur.floor, n.floor),
				floorWalls,
			);
			if (rssi >= minDbm) {
				activeIds.add(n.id);
				hops.set(n.id, curHops + 1);
				queue.push(n.id);
			}
		}
	}

	const active = repeaters.filter((r) => activeIds.has(r.id));
	return { active, hops };
}

export function pointRssi(proto, coord, repeaters, point, floor, walls, floorWalls) {
	const { active, hops } = resolveMesh(coord, repeaters, proto, walls, floorWalls);
	const sources = [
		{ pos: coord, floor: coord.floor ?? 0, hop: 0 },
		...active.map((r) => ({ pos: r, floor: r.floor, hop: hops.get(r.id) ?? 1 })),
	];
	let best = -999;
	for (const s of sources) {
		const linkWalls = s.floor === floor ? walls : [];
		let rssi = linkRssi(proto, s.pos, point, s.floor, floor, linkWalls, floorWalls);
		if (proto.mesh && s.hop > 0) rssi -= proto.hopPenaltyDb * s.hop;
		if (rssi > best) best = rssi;
	}
	if (!proto.mesh) {
		const lw = coord.floor === floor ? walls : [];
		best = linkRssi(proto, coord, point, coord.floor ?? 0, floor, lw, floorWalls);
	}
	return best;
}

function linkWallsForFloors(walls, floorA, floorB) {
	if (floorA === floorB) return walls;
	return [];
}

export function sampleField({
	protoId,
	widthM,
	heightM,
	floor,
	coord,
	repeaters,
	walls,
	floorWalls,
	gridStep = 0.35,
}) {
	const proto = PROTOCOLS[protoId] || PROTOCOLS.zigbee;
	const cols = Math.ceil(widthM / gridStep);
	const rows = Math.ceil(heightM / gridStep);
	const cells = [];
	let excellent = 0;
	let good = 0;
	let marginal = 0;
	let dead = 0;

	for (let row = 0; row < rows; row++) {
		for (let col = 0; col < cols; col++) {
			const x = (col + 0.5) * gridStep;
			const y = (row + 0.5) * gridStep;
			if (x > widthM || y > heightM) continue;
			const pt = { x, y };
			const dbm = pointRssi(proto, coord, repeaters, pt, floor, walls, floorWalls);
			const status = signalStatus(dbm);
			cells.push({ col, row, x, y, dbm, lqi: dbmToLqi(dbm), status });
			if (status === 'excellent') excellent += 1;
			else if (status === 'good') good += 1;
			else if (status === 'marginal') marginal += 1;
			else dead += 1;
		}
	}
	const total = cells.length || 1;
	return {
		cells,
		cols,
		rows,
		stats: {
			excellentPct: Math.round((excellent / total) * 100),
			goodPct: Math.round((good / total) * 100),
			marginalPct: Math.round((marginal / total) * 100),
			deadPct: Math.round((dead / total) * 100),
		},
	};
}

export function inspectPoint(state, x, y) {
	const proto = PROTOCOLS[state.protoId] || PROTOCOLS.zigbee;
	const pt = { x, y };
	const walls = state.walls || [];
	const floorWalls = state.floorWalls || [];
	const coord = { ...state.coord, floor: state.coord.floor ?? 0 };
	const repeaters = (state.repeaters || []).filter((r) => r.floor === state.floor);
	const { lossDb, count } = countWallsBetween(coord, pt, walls, proto.wallScale);
	const dbm = pointRssi(proto, coord, state.repeaters || [], pt, state.floor, walls, floorWalls);
	const dist = dist3d(coord, pt, coord.floor, state.floor);
	return {
		distanceM: Math.round(dist * 10) / 10,
		walls: count,
		wallLossDb: Math.round(lossDb),
		dbm: Math.round(dbm),
		lqi: dbmToLqi(dbm),
		status: signalStatus(dbm),
	};
}

/** Meilleur emplacement pour un nouveau répéteur. */
export function suggestRepeaterSite(state) {
	const { widthM, heightM, floor, coord, repeaters, walls, floorWalls, protoId } = state;
	const field = sampleField({
		protoId,
		widthM,
		heightM,
		floor,
		coord,
		repeaters,
		walls,
		floorWalls,
		gridStep: 0.5,
	});
	const proto = PROTOCOLS[protoId] || PROTOCOLS.zigbee;
	const deadOrMarginal = field.cells.filter((c) => c.status === 'dead' || c.status === 'marginal');
	if (!deadOrMarginal.length) return null;

	let best = null;
	let bestScore = -1;
	const horizWalls = walls;
	for (const cell of field.cells) {
		let parentSignal = linkRssi(proto, coord, cell, coord.floor ?? 0, floor, linkWallsForFloors(horizWalls, coord.floor ?? 0, floor), floorWalls);
		for (const r of repeaters.filter((rp) => rp.floor === floor)) {
			parentSignal = Math.max(
				parentSignal,
				linkRssi(proto, r, cell, r.floor, floor, linkWallsForFloors(horizWalls, r.floor, floor), floorWalls),
			);
		}
		if (parentSignal < proto.repeaterMinDbm) continue;
		let improve = 0;
		for (const weak of deadOrMarginal) {
			const before = weak.dbm;
			const after = linkRssi(proto, cell, weak, floor, floor, horizWalls, floorWalls);
			if (after > before) improve += after - before;
		}
		const score = improve + parentSignal * 0.05;
		if (score > bestScore) {
			bestScore = score;
			best = { x: cell.x, y: cell.y, floor };
		}
	}
	return best;
}

export const PRESETS = {
	apt65: { id: 'apt65', widthM: 8.2, heightM: 8, floors: 1 },
	house110: { id: 'house110', widthM: 11, heightM: 10, floors: 1 },
	house140: { id: 'house140', widthM: 10, heightM: 7, floors: 2 },
	custom: { id: 'custom', widthM: 10, heightM: 8, floors: 1 },
};

export function presetWalls(presetId, floor, widthM, heightM) {
	const walls = [];
	const w = widthM;
	const h = heightM;
	const outline = [
		{ x1: 0, y1: 0, x2: w, y2: 0, material: 'concrete' },
		{ x1: w, y1: 0, x2: w, y2: h, material: 'concrete' },
		{ x1: w, y1: h, x2: 0, y2: h, material: 'concrete' },
		{ x1: 0, y1: h, x2: 0, y2: 0, material: 'concrete' },
	];
	let wallSeq = 0;
	const wid = () => `w-${++wallSeq}-${Math.random().toString(36).slice(2, 7)}`;
	walls.push(...outline.map((x) => ({ ...x, id: wid() })));

	if (presetId === 'apt65') {
		walls.push({ id: 'p1', x1: w * 0.55, y1: 0, x2: w * 0.55, y2: h * 0.65, material: 'drywall' });
		walls.push({ id: 'p2', x1: 0, y1: h * 0.42, x2: w * 0.55, y2: h * 0.42, material: 'drywall' });
		walls.push({ id: 'p3', x1: w * 0.72, y1: h * 0.65, x2: w * 0.72, y2: h, material: 'drywall' });
	}
	if (presetId === 'house110') {
		walls.push({ id: 'h1', x1: w * 0.5, y1: 0, x2: w * 0.5, y2: h, material: 'brick' });
		walls.push({ id: 'h2', x1: 0, y1: h * 0.45, x2: w * 0.5, y2: h * 0.45, material: 'drywall' });
		walls.push({ id: 'h3', x1: w * 0.5, y1: h * 0.55, x2: w, y2: h * 0.55, material: 'drywall' });
	}
	if (presetId === 'house140' && floor === 0) {
		walls.push({ id: 'g1', x1: w * 0.55, y1: 0, x2: w * 0.55, y2: h, material: 'brick' });
		walls.push({ id: 'g2', x1: 0, y1: h * 0.5, x2: w, y2: h * 0.5, material: 'drywall' });
	}
	if (presetId === 'house140' && floor === 1) {
		walls.push({ id: 'u1', x1: w * 0.4, y1: 0, x2: w * 0.4, y2: h, material: 'drywall' });
		walls.push({ id: 'u2', x1: 0, y1: h * 0.55, x2: w, y2: h * 0.55, material: 'drywall' });
	}
	return walls;
}

/** Distance (m) d’un point au segment [x1,y1]–[x2,y2]. */
export function pointToSegmentDistance(px, py, x1, y1, x2, y2) {
	const dx = x2 - x1;
	const dy = y2 - y1;
	const lenSq = dx * dx + dy * dy;
	if (lenSq < 1e-12) return Math.hypot(px - x1, py - y1);
	let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
	t = Math.max(0, Math.min(1, t));
	return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

/** Mur le plus proche du point, sous le seuil maxDistM (défaut 0,35 m). */
export function pickWallAtPoint(px, py, walls, maxDistM = 0.35) {
	let best = null;
	let bestD = maxDistM;
	for (const w of walls) {
		const d = pointToSegmentDistance(px, py, w.x1, w.y1, w.x2, w.y2);
		if (d < bestD) {
			bestD = d;
			best = w;
		}
	}
	return best;
}

/** Retire un mur par id ; retourne le nouveau tableau. */
export function removeWallById(walls, wallId) {
	return walls.filter((w) => w.id !== wallId);
}

const OUTLINE_TAG = '__outline__';

/** Quatre murs porteurs du périmètre (plan vide). */
export function outlineWallsForRect(widthM, heightM) {
	const w = widthM;
	const h = heightM;
	const outline = [
		{ x1: 0, y1: 0, x2: w, y2: 0, material: 'concrete' },
		{ x1: w, y1: 0, x2: w, y2: h, material: 'concrete' },
		{ x1: w, y1: h, x2: 0, y2: h, material: 'concrete' },
		{ x1: 0, y1: h, x2: 0, y2: 0, material: 'concrete' },
	];
	return outline.map((seg, i) => ({ ...seg, id: `${OUTLINE_TAG}${i}` }));
}

export function isOutlineWallId(id) {
	return typeof id === 'string' && id.startsWith(OUTLINE_TAG);
}

/** Plan vide : nouvelles dimensions, murs intérieurs (tracés) conservés. */
export function wallsAfterCustomResize(walls, newWidthM, newHeightM) {
	const interior = (walls || []).filter((w) => !isOutlineWallId(w.id));
	return [...outlineWallsForRect(newWidthM, newHeightM), ...interior];
}