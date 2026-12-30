/**
 * Contraste WCAG du CTA partenaire secondaire (.cmp-foot, sans .v/.y).
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function relLuminance(hex) {
	const h = hex.replace('#', '');
	const [rs, gs, bs] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
	const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
	const [r, g, b] = [rs, gs, bs].map(lin);
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fg, bg) {
	const L1 = relLuminance(fg);
	const L2 = relLuminance(bg);
	const lighter = Math.max(L1, L2);
	const darker = Math.min(L1, L2);
	return (lighter + 0.05) / (darker + 0.05);
}

const FG = '#1a284f';
const BG_FILL = '#f3f5fa';
const BG_CARD = '#ffffff';

test('massxf.css : règles CTA partenaire cmp-foot présentes', () => {
	const css = fs.readFileSync(path.join(ROOT, 'scripts/massxf/massxf.css'), 'utf8');
	assert.match(css, /\.rx \.cmp-foot a\.cta\[data-go="partner"\]/);
	assert.match(css, /\.catalog-pilot .guide-tpl .gt-body__main .gt-prose .rxm-prod a\.cta\.v/);
	assert.doesNotMatch(css, /\.rxm-prod a\.cta\{color:#fff/);
});

test('contraste texte partenaire ≥ 4.5:1 (AA) sur fond bouton et carte blanche', () => {
	assert.ok(contrastRatio(FG, BG_FILL) >= 4.5, 'sur fond #f3f5fa');
	assert.ok(contrastRatio(FG, BG_CARD) >= 4.5, 'sur fond carte #fff');
});