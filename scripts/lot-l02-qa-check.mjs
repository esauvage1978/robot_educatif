/**
 * Contrôles L01/L02 sur dist : langue, tableau rxm, chapeau, fuites anglais.
 */
import fs from 'node:fs';
import path from 'node:path';
import { LOT_L02_RXM_PATHS } from '../src/data/lotL02RxmPaths.mjs';

const DIST = path.resolve('dist');
const EN_PHRASES = [
	'Available now',
	'All-terrain kit',
	'Our pick',
	'Quick comparison',
	'Bottom line',
	'Affiliate link',
	'See price on Amazon',
	"See today's price",
	'Checked on',
	'Indicative price',
	'When SPIKE is gone',
	'Screen-free',
	'Lower entry price',
	'Ages 8–12',
	'Smart buy today',
];

function stripScripts(html) {
	return html
		.replace(/<script[\s\S]*?<\/script>/gi, '')
		.replace(/<style[\s\S]*?<\/style>/gi, '');
}

function pathToFile(publicPath) {
	const rel = publicPath.replace(/^\//, '').replace(/\/$/, '');
	return path.join(DIST, rel, 'index.html');
}

const paths = [...LOT_L02_RXM_PATHS];
let failed = false;

console.log('=== L02 QA: rx-t2 + catalog-pilot ===');
for (const p of paths) {
	const f = pathToFile(p);
	if (!fs.existsSync(f)) {
		console.log('MISSING FILE', p);
		failed = true;
		continue;
	}
	const h = fs.readFileSync(f, 'utf8');
	const table = h.includes('rtable rx-t2');
	const pilot = h.includes('catalog-pilot');
	if (!table) {
		console.log('NO rx-t2', p);
		failed = true;
	}
	if (!pilot) {
		console.log('NO catalog-pilot', p);
		failed = true;
	}
}
console.log(failed ? 'FAIL tables' : 'OK tables');

console.log('\n=== L02 QA: English on non-EN pages (visible) ===');
let langFail = false;
for (const p of paths) {
	if (p.startsWith('/en/') || p.startsWith('/uk/') || p.startsWith('/ca/') || !p.match(/^\/(de|es|it|nl)\//) && !p.match(/^\/[^/]+\//)) {
		if (!p.match(/^\/(de|es|it|nl)\//)) continue;
	}
	if (!p.match(/^\/(de|es|it|nl)\//) && !p.match(/^\/[^/]+\// && !p.startsWith('/en'))) {
		// fr root
		if (!p.startsWith('/mbot') && !p.startsWith('/idees')) continue;
	}
	const isNonEn = p.startsWith('/de/') || p.startsWith('/es/') || p.startsWith('/it/') || p.startsWith('/nl/') || (!p.startsWith('/en/') && !p.startsWith('/uk/') && !p.startsWith('/ca/') && !p.startsWith('/de/') && !p.startsWith('/es/') && !p.startsWith('/it/') && !p.startsWith('/nl/'));
	if (!isNonEn) continue;
	const f = pathToFile(p);
	if (!fs.existsSync(f)) continue;
	const visible = stripScripts(fs.readFileSync(f, 'utf8'));
	for (const phrase of EN_PHRASES) {
		if (visible.includes(phrase)) {
			console.log('EN LEAK', p, '→', phrase);
			langFail = true;
		}
	}
}
console.log(langFail ? 'FAIL lang' : 'OK lang');

console.log('\n=== L02 QA: chapeau ellipsis ===');
let chFail = false;
for (const p of paths) {
	const f = pathToFile(p);
	if (!fs.existsSync(f)) continue;
	const h = fs.readFileSync(f, 'utf8');
	const m = h.match(/class="gt-lead"[^>]*>([^<]{0,400})/);
	if (m && (m[1].includes('…') || m[1].includes('...'))) {
		console.log('CHAPEAU …', p, m[1].slice(0, 80));
		chFail = true;
	}
}
console.log(chFail ? 'FAIL chapeau' : 'OK chapeau');

process.exit(failed || langFail || chFail ? 1 : 0);