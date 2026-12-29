import {
	PRESETS,
	presetWalls,
	sampleField,
	inspectPoint,
	suggestRepeaterSite,
	WALL_MATERIALS,
	pickWallAtPoint,
	removeWallById,
	outlineWallsForRect,
	wallsAfterCustomResize,
} from './radioCoverageSimulatorCore.mjs';

const STATUS_COLOR = {
	excellent: '#0f766e',
	good: '#22c55e',
	marginal: '#f59e0b',
	dead: '#ef4444',
};

function uid(prefix) {
	return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

export function initRadioCoverageSimulator(root) {
	const ui = JSON.parse(root.dataset.ui || '{}');
	const canvas = root.querySelector('canvas');
	const ctx = canvas.getContext('2d');
	const dpr = Math.min(2, window.devicePixelRatio || 1);

	let state = {
		protoId: 'zigbee',
		presetId: 'apt65',
		widthM: 8.2,
		heightM: 8,
		floors: 1,
		floor: 0,
		coord: { x: 2, y: 2, floor: 0 },
		repeaters: [],
		wallsByFloor: { 0: presetWalls('apt65', 0, 8.2, 8) },
		floorWalls: [],
		tool: 'select',
		wallMaterial: 'drywall',
		drag: null,
		suggestion: null,
		probe: null,
		selectedRepeater: null,
		selectedWall: null,
		tempWall: null,
	};

	const els = {
		proto: root.querySelector('[data-rcs-proto]'),
		preset: root.querySelector('[data-rcs-preset]'),
		floor: root.querySelector('[data-rcs-floor]'),
		floorWrap: root.querySelector('[data-rcs-floor-wrap]'),
		width: root.querySelector('[data-rcs-width]'),
		height: root.querySelector('[data-rcs-height]'),
		customDims: root.querySelector('[data-rcs-custom-dims]'),
		mat: root.querySelector('[data-rcs-material]'),
		stats: root.querySelector('[data-rcs-stats]'),
		probe: root.querySelector('[data-rcs-probe]'),
		suggestBtn: root.querySelector('[data-rcs-suggest]'),
		applySuggest: root.querySelector('[data-rcs-apply-suggest]'),
		deleteBtn: root.querySelector('[data-rcs-delete]'),
	};

	function wallsForFloor(f) {
		if (!state.wallsByFloor[f]) state.wallsByFloor[f] = [];
		return state.wallsByFloor[f];
	}

	function applyPreset(id) {
		const p = PRESETS[id] || PRESETS.apt65;
		state.presetId = id;
		state.widthM = p.widthM;
		state.heightM = p.heightM;
		state.floors = p.floors;
		state.floor = 0;
		state.wallsByFloor = {};
		for (let f = 0; f < p.floors; f++) {
			state.wallsByFloor[f] =
				id === 'custom' ? outlineWallsForRect(p.widthM, p.heightM) : presetWalls(id, f, p.widthM, p.heightM);
		}
		state.coord = { x: p.widthM * 0.25, y: p.heightM * 0.3, floor: 0 };
		state.repeaters = [];
		state.suggestion = null;
		els.width.value = String(p.widthM);
		els.height.value = String(p.heightM);
		els.floorWrap.hidden = p.floors < 2;
		redraw();
	}

	/** Mise à jour taille canvas — réinitialise le contexte ; ne pas appeler pendant le dessin. */
	let view = { w: 200, h: 200, pad: 12 };

	function resizeCanvas() {
		const rect = canvas.parentElement.getBoundingClientRect();
		const pad = 12;
		const maxW = Math.max(200, rect.width - pad * 2);
		const maxH = Math.max(200, Math.min(420, maxW * (state.heightM / state.widthM)));
		canvas.style.width = `${maxW}px`;
		canvas.style.height = `${maxH}px`;
		canvas.width = Math.round(maxW * dpr);
		canvas.height = Math.round(maxH * dpr);
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		view = { w: maxW, h: maxH, pad };
	}

	function toWorld(clientX, clientY) {
		const { w, pad } = view;
		const r = canvas.getBoundingClientRect();
		const sx = clientX - r.left;
		const sy = clientY - r.top;
		const innerW = w - pad * 2;
		const innerH = view.h - pad * 2;
		return {
			x: ((sx - pad) / innerW) * state.widthM,
			y: ((sy - pad) / innerH) * state.heightM,
		};
	}

	function worldToCanvas(x, y) {
		const { w, h, pad } = view;
		const innerW = w - pad * 2;
		const innerH = h - pad * 2;
		return {
			cx: pad + (x / state.widthM) * innerW,
			cy: pad + (y / state.heightM) * innerH,
		};
	}

	function redraw() {
		resizeCanvas();
		const { w, h, pad } = view;
		const walls = wallsForFloor(state.floor);
		const field = sampleField({
			protoId: state.protoId,
			widthM: state.widthM,
			heightM: state.heightM,
			floor: state.floor,
			coord: state.coord,
			repeaters: state.repeaters,
			walls,
			floorWalls: state.floorWalls,
			gridStep: Math.max(0.3, Math.min(state.widthM, state.heightM) / 24),
		});

		ctx.clearRect(0, 0, w, h);
		ctx.fillStyle = '#f8faf9';
		ctx.fillRect(pad, pad, w - pad * 2, h - pad * 2);

		const innerW = w - pad * 2;
		const innerH = h - pad * 2;
		const stepX = innerW / field.cols;
		const stepY = innerH / field.rows;
		for (const c of field.cells) {
			ctx.fillStyle = STATUS_COLOR[c.status];
			ctx.globalAlpha = 0.55;
			ctx.fillRect(pad + c.col * stepX, pad + c.row * stepY, stepX + 0.5, stepY + 0.5);
		}
		ctx.globalAlpha = 1;

		ctx.strokeStyle = '#64748b';
		ctx.lineWidth = 3;
		const drawWall = (wall, selected = false) => {
			const a = worldToCanvas(wall.x1, wall.y1);
			const b = worldToCanvas(wall.x2, wall.y2);
			ctx.strokeStyle = selected ? '#ea580c' : '#64748b';
			ctx.lineWidth = selected ? 5 : 3;
			if (selected) {
				ctx.setLineDash([6, 4]);
			}
			ctx.beginPath();
			ctx.moveTo(a.cx, a.cy);
			ctx.lineTo(b.cx, b.cy);
			ctx.stroke();
			ctx.setLineDash([]);
		};
		for (const wall of walls) {
			drawWall(wall, state.selectedWall === wall.id);
		}
		if (state.tempWall) drawWall(state.tempWall);

		const drawNode = (x, y, color, label) => {
			const p = worldToCanvas(x, y);
			ctx.fillStyle = color;
			ctx.beginPath();
			ctx.arc(p.cx, p.cy, 11, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = '#fff';
			ctx.font = 'bold 10px system-ui,sans-serif';
			ctx.textAlign = 'center';
			ctx.textBaseline = 'middle';
			ctx.fillText(label, p.cx, p.cy);
		};

		for (const r of state.repeaters.filter((x) => x.floor === state.floor)) {
			const sel = state.selectedRepeater === r.id;
			drawNode(r.x, r.y, sel ? '#1d4ed8' : '#2563eb', 'R');
		}
		drawNode(state.coord.x, state.coord.y, '#0f766e', 'C');

		if (state.suggestion && state.suggestion.floor === state.floor) {
			const p = worldToCanvas(state.suggestion.x, state.suggestion.y);
			ctx.strokeStyle = '#7c3aed';
			ctx.lineWidth = 2;
			ctx.setLineDash([5, 4]);
			ctx.beginPath();
			ctx.arc(p.cx, p.cy, 14, 0, Math.PI * 2);
			ctx.stroke();
			ctx.setLineDash([]);
		}

		els.stats.innerHTML = `
			<span class="rcs-stat rcs-stat--ex">${ui.statsExcellent}: <strong>${field.stats.excellentPct}%</strong></span>
			<span class="rcs-stat rcs-stat--good">${ui.statsGood}: <strong>${field.stats.goodPct}%</strong></span>
			<span class="rcs-stat rcs-stat--mar">${ui.statsMarginal}: <strong>${field.stats.marginalPct}%</strong></span>
			<span class="rcs-stat rcs-stat--dead">${ui.statsDead}: <strong>${field.stats.deadPct}%</strong></span>
		`;

		if (state.probe) {
			const inf = inspectPoint(
				{
					protoId: state.protoId,
					floor: state.floor,
					coord: state.coord,
					repeaters: state.repeaters,
					walls: walls,
					floorWalls: state.floorWalls,
				},
				state.probe.x,
				state.probe.y,
			);
			const st = ui.statusLabels?.[inf.status] || inf.status;
			els.probe.innerHTML = `
				<p><strong>${ui.probeTitle}</strong></p>
				<ul>
					<li>${ui.probeDistance}: ${inf.distanceM} m</li>
					<li>${ui.probeWalls}: ${inf.walls} (−${inf.wallLossDb} dB)</li>
					<li>${ui.probeDbm}: ${inf.dbm} dBm</li>
					<li>${ui.probeLqi}: ${inf.lqi}</li>
					<li>${ui.probeStatus}: ${st}</li>
				</ul>
			`;
		}
	}

	function pickRepeater(pt) {
		for (const r of state.repeaters.filter((x) => x.floor === state.floor)) {
			if (Math.hypot(r.x - pt.x, r.y - pt.y) < 0.45) return r;
		}
		return null;
	}

	function onPointerDown(e) {
		const pt = toWorld(e.clientX, e.clientY);
		if (pt.x < 0 || pt.y < 0 || pt.x > state.widthM || pt.y > state.heightM) return;
		if (state.tool === 'wall') {
			state.drag = { type: 'wall', x1: pt.x, y1: pt.y, x2: pt.x, y2: pt.y };
			return;
		}
		if (Math.hypot(pt.x - state.coord.x, pt.y - state.coord.y) < 0.55) {
			state.drag = { type: 'coord' };
			return;
		}
		const rep = pickRepeater(pt);
		if (rep) {
			state.selectedRepeater = rep.id;
			state.selectedWall = null;
			state.drag = { type: 'repeater', id: rep.id };
			redraw();
			return;
		}
		if (state.tool === 'select') {
			const wall = pickWallAtPoint(pt.x, pt.y, wallsForFloor(state.floor));
			if (wall) {
				state.selectedWall = wall.id;
				state.selectedRepeater = null;
				redraw();
				return;
			}
		}
		if (state.tool === 'repeater') {
			state.repeaters.push({ id: uid('rep'), x: pt.x, y: pt.y, floor: state.floor });
			state.selectedRepeater = null;
			state.suggestion = null;
			redraw();
			return;
		}
		state.selectedRepeater = null;
		state.selectedWall = null;
		redraw();
	}

	function deleteSelection() {
		if (state.selectedWall) {
			const f = state.floor;
			state.wallsByFloor[f] = removeWallById(wallsForFloor(f), state.selectedWall);
			state.selectedWall = null;
			redraw();
			return true;
		}
		if (state.selectedRepeater) {
			state.repeaters = state.repeaters.filter((r) => r.id !== state.selectedRepeater);
			state.selectedRepeater = null;
			redraw();
			return true;
		}
		return false;
	}

	function onPointerMove(e) {
		const pt = toWorld(e.clientX, e.clientY);
		state.probe = { x: Math.max(0, Math.min(state.widthM, pt.x)), y: Math.max(0, Math.min(state.heightM, pt.y)) };
		if (!state.drag) {
			redraw();
			return;
		}
		if (state.drag.type === 'wall') {
			state.drag.x2 = pt.x;
			state.drag.y2 = pt.y;
			state.tempWall = {
				x1: state.drag.x1,
				y1: state.drag.y1,
				x2: state.drag.x2,
				y2: state.drag.y2,
			};
			redraw();
			return;
		}
		if (state.drag.type === 'coord') {
			state.coord.x = Math.max(0.3, Math.min(state.widthM - 0.3, pt.x));
			state.coord.y = Math.max(0.3, Math.min(state.heightM - 0.3, pt.y));
			redraw();
		}
		if (state.drag.type === 'repeater') {
			const r = state.repeaters.find((x) => x.id === state.drag.id);
			if (r) {
				r.x = Math.max(0.3, Math.min(state.widthM - 0.3, pt.x));
				r.y = Math.max(0.3, Math.min(state.heightM - 0.3, pt.y));
				redraw();
			}
		}
	}

	function onPointerUp(e) {
		if (state.drag?.type === 'wall') {
			const len = Math.hypot(state.drag.x2 - state.drag.x1, state.drag.y2 - state.drag.y1);
			if (len > 0.35) {
				wallsForFloor(state.floor).push({
					id: uid('wall'),
					x1: state.drag.x1,
					y1: state.drag.y1,
					x2: state.drag.x2,
					y2: state.drag.y2,
					material: state.wallMaterial in WALL_MATERIALS ? state.wallMaterial : 'drywall',
				});
			}
		}
		state.tempWall = null;
		state.drag = null;
		redraw();
	}

	root.querySelectorAll('[data-rcs-tool]').forEach((btn) => {
		btn.addEventListener('click', () => {
			state.tool = btn.dataset.rcsTool;
			root.querySelectorAll('[data-rcs-tool]').forEach((b) => b.classList.toggle('is-active', b === btn));
		});
	});

	els.proto?.addEventListener('change', () => {
		state.protoId = els.proto.value;
		redraw();
	});
	els.preset?.addEventListener('change', () => {
		const id = els.preset.value;
		els.customDims.hidden = id !== 'custom';
		applyPreset(id);
	});
	els.floor?.addEventListener('change', () => {
		state.floor = Number(els.floor.value) || 0;
		state.suggestion = null;
		redraw();
	});
	for (const el of [els.width, els.height]) {
		el?.addEventListener('change', () => {
			if (state.presetId !== 'custom') return;
			const newW = Math.max(4, Math.min(25, Number(els.width.value) || 10));
			const newH = Math.max(4, Math.min(25, Number(els.height.value) || 8));
			state.wallsByFloor[state.floor] = wallsAfterCustomResize(wallsForFloor(state.floor), newW, newH);
			state.widthM = newW;
			state.heightM = newH;
			state.selectedWall = null;
			redraw();
		});
	}
	els.mat?.addEventListener('change', () => {
		state.wallMaterial = els.mat.value;
	});

	els.deleteBtn?.addEventListener('click', () => deleteSelection());

	root.addEventListener('keydown', (e) => {
		if (e.target.closest('input, select, textarea')) return;
		if (e.key === 'Delete' || e.key === 'Backspace') {
			if (deleteSelection()) e.preventDefault();
		}
	});

	els.suggestBtn?.addEventListener('click', () => {
		state.suggestion = suggestRepeaterSite({
			protoId: state.protoId,
			widthM: state.widthM,
			heightM: state.heightM,
			floor: state.floor,
			coord: state.coord,
			repeaters: state.repeaters,
			walls: wallsForFloor(state.floor),
			floorWalls: state.floorWalls,
		});
		els.applySuggest.hidden = !state.suggestion;
		redraw();
	});

	els.applySuggest?.addEventListener('click', () => {
		if (!state.suggestion) return;
		state.repeaters.push({
			id: uid('rep'),
			x: state.suggestion.x,
			y: state.suggestion.y,
			floor: state.suggestion.floor,
		});
		state.suggestion = null;
		els.applySuggest.hidden = true;
		redraw();
	});

	canvas.addEventListener('pointerdown', onPointerDown);
	canvas.addEventListener('pointermove', onPointerMove);
	window.addEventListener('pointerup', onPointerUp);
	window.addEventListener('resize', () => redraw());

	els.applySuggest.hidden = true;
	els.customDims.hidden = true;
	applyPreset('apt65');
}