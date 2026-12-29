#!/usr/bin/env node
import assert from 'node:assert/strict';
import test from 'node:test';
import {
	pointToSegmentDistance,
	pickWallAtPoint,
	removeWallById,
	outlineWallsForRect,
	wallsAfterCustomResize,
	isOutlineWallId,
	presetWalls,
	sampleField,
} from './radioCoverageSimulatorCore.mjs';

test('pointToSegmentDistance — sur le segment et au-delà', () => {
	assert.equal(pointToSegmentDistance(0, 0, 0, 0, 4, 0), 0);
	assert.equal(pointToSegmentDistance(2, 1, 0, 0, 4, 0), 1);
	assert.equal(pointToSegmentDistance(5, 0, 0, 0, 4, 0), 1);
});

test('pickWallAtPoint — choisit le mur le plus proche sous le seuil', () => {
	const walls = [
		{ id: 'a', x1: 0, y1: 0, x2: 4, y2: 0 },
		{ id: 'b', x1: 0, y1: 3, x2: 4, y2: 3 },
	];
	const hit = pickWallAtPoint(2, 0.2, walls);
	assert.equal(hit?.id, 'a');
	assert.equal(pickWallAtPoint(2, 1.5, walls), null);
});

test('removeWallById', () => {
	const walls = [{ id: 'x' }, { id: 'y' }];
	assert.deepEqual(removeWallById(walls, 'x'), [{ id: 'y' }]);
});

test('wallsAfterCustomResize — conserve les murs tracés', () => {
	const outline = outlineWallsForRect(10, 8);
	const drawn = { id: 'wall-abc', x1: 2, y1: 2, x2: 8, y2: 2, material: 'drywall' };
	const combined = [...outline, drawn];
	const next = wallsAfterCustomResize(combined, 12, 9);
	assert.equal(next.length, 5);
	assert.ok(isOutlineWallId(next[0].id));
	assert.equal(next.find((w) => w.id === 'wall-abc')?.x1, 2);
	const o = outlineWallsForRect(12, 9);
	assert.equal(next[0].x2, o[0].x2);
	assert.equal(next[0].y2, o[0].y2);
});

test('suppression mur — recalcul couverture (moins de perte)', () => {
	const walls = presetWalls('apt65', 0, 8.2, 8);
	const inner = walls.find((w) => w.id === 'p1');
	const without = removeWallById(walls, inner.id);
	const coord = { x: 2, y: 2, floor: 0 };
	const withWall = sampleField({
		protoId: 'zigbee',
		widthM: 8.2,
		heightM: 8,
		floor: 0,
		coord,
		repeaters: [],
		walls,
		floorWalls: [],
	});
	const noWall = sampleField({
		protoId: 'zigbee',
		widthM: 8.2,
		heightM: 8,
		floor: 0,
		coord,
		repeaters: [],
		walls: without,
		floorWalls: [],
	});
	assert.ok(noWall.stats.deadPct <= withWall.stats.deadPct);
});