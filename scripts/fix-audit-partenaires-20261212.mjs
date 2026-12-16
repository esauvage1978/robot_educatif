#!/usr/bin/env node
/**
 * Corrections audit partenaires 2026-12-12 (réutilisable, idempotent).
 * Usage: node scripts/fix-audit-partenaires-20261212.mjs [--write] [--report path]
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WRITE = process.argv.includes('--write');
const reportIdx = process.argv.indexOf('--report');
const REPORT_PATH =
	reportIdx >= 0 ? path.resolve(process.argv[reportIdx + 1]) : path.join(ROOT, 'audit-partenaires-20261212-report.json');

const TAG_BY_HOST = {
	'www.amazon.fr': 'robotedu-21',
	'www.amazon.com': 'roboteduus-20',
	'www.amazon.co.uk': 'roboteduuk-21',
	'www.amazon.ca': 'roboteduca-20',
	'www.amazon.de': 'robotedude-21',
	'www.amazon.es': 'robotedues-21',
	'www.amazon.it': 'roboteduit-21',
	'www.amazon.nl': 'robotedunl-21',
};

const TLD_COUNTRY = {
	fr: 'FR',
	de: 'DE',
	it: 'IT',
	es: 'ES',
	nl: 'NL',
	com: 'US',
	ca: 'CA',
	'co.uk': 'GB',
};

/** Codes type A absents de go-table (audit 11/12). */
const RESTORE_FROM_GIT = [
	'az-de-06cde53fe7',
	'az-de-a693911536',
	'az-es-337221a3e8',
	'az-es-4684743b04',
	'az-es-65e610f516',
	'az-es-9d5471b875',
	'az-fr-15efa3f318',
	'az-fr-204b5d4af8',
	'az-fr-3564f16787',
	'az-fr-373b67c1cf',
	'az-fr-649f8f9ae5',
	'az-fr-7228657cbb',
	'az-fr-7fea9543ad',
	'az-it-37cd0256df',
	'az-it-544bd1b424',
	'az-it-d25a16c0d2',
];

/** URL corrigée quand l’historique git ne correspond plus au libellé page. */
const URL_OVERRIDES = {
	'az-fr-4439507705': 'https://www.amazon.fr/s?k=Creality+K1C&tag=robotedu-21',
	'az-fr-fae94acf84': 'https://www.amazon.fr/s?k=Anycubic+Kobra+3&tag=robotedu-21',
};

RESTORE_FROM_GIT.push('az-fr-4439507705', 'az-fr-fae94acf84');

const HEATZY_SEARCH = {
	fr: 'https://www.amazon.fr/s?k=Heatzy+Pilote+Pro&tag=robotedu-21',
	en: 'https://www.amazon.com/s?k=Heatzy+Pilote+Pro&tag=roboteduus-20',
	ca: 'https://www.amazon.ca/s?k=Heatzy+Pilote+Pro&tag=roboteduca-20',
	de: 'https://www.amazon.de/s?k=Heatzy+Pilote+Pro&tag=robotedude-21',
	es: 'https://www.amazon.es/s?k=Heatzy+Pilote+Pro&tag=robotedues-21',
	it: 'https://www.amazon.it/s?k=Heatzy+Pilote+Pro&tag=roboteduit-21',
	nl: 'https://www.amazon.nl/s?k=Heatzy+Pilote+Pro&tag=robotedunl-21',
	uk: 'https://www.amazon.co.uk/s?k=Heatzy+Pilote+Pro&tag=roboteduuk-21',
};

function setTag(url) {
	let u;
	try {
		u = new URL(url);
	} catch {
		return url;
	}
	const tag = TAG_BY_HOST[u.hostname.toLowerCase()];
	if (!tag) return url;
	u.searchParams.set('tag', tag);
	return u.toString();
}

function amazonEntry(url) {
	const u = new URL(url);
	const m = u.hostname.match(/amazon\.(fr|de|it|es|nl|com|ca|co\.uk)$/i);
	const tld = m?.[1].toLowerCase() ?? '';
	const country = TLD_COUNTRY[tld] ?? '';
	return {
		url,
		merchant: 'amazon',
		country,
		tag: u.searchParams.get('tag') || '',
	};
}

function goIdForUrl(url) {
	const u = new URL(url);
	const m = u.hostname.match(/amazon\.(fr|de|it|es|nl|com|ca|co\.uk)$/i);
	const prefix = 'az-' + (TLD_COUNTRY[m?.[1].toLowerCase()] || 'xx').toLowerCase();
	return prefix + '-' + crypto.createHash('sha1').update(url).digest('hex').slice(0, 10);
}

function loadHistoricalLinks() {
	const raw = execSync('git show 389228da^:scripts/go-table.json', { cwd: ROOT, encoding: 'utf8' });
	return JSON.parse(raw).links;
}

function findGoByAsin(links, asin, host) {
	for (const [id, e] of Object.entries(links)) {
		if (!e?.url?.includes(`/dp/${asin}`)) continue;
		try {
			if (new URL(e.url).hostname === host) return id;
		} catch {
			/* skip */
		}
	}
	return null;
}

function patchFile(rel, replacers) {
	const p = path.join(ROOT, rel);
	let s = fs.readFileSync(p, 'utf8');
	const before = s;
	for (const [from, to] of replacers) {
		if (typeof from === 'string') s = s.includes(from) ? s.replaceAll(from, to) : s;
		else s = s.replace(from, to);
	}
	if (s !== before) {
		if (WRITE) fs.writeFileSync(p, s);
		return true;
	}
	return false;
}

function injectAfterMarker(rel, marker, block, alreadyNeedle) {
	const p = path.join(ROOT, rel);
	if (!fs.existsSync(p)) return false;
	let s = fs.readFileSync(p, 'utf8');
	if (alreadyNeedle && s.includes(alreadyNeedle)) return false;
	const i = s.indexOf(marker);
	if (i < 0) return false;
	const ins = s.indexOf('\n', i) + 1;
	s = s.slice(0, ins) + block + '\n' + s.slice(ins);
	if (WRITE) fs.writeFileSync(p, s);
	return true;
}

function main() {
	const tablePath = path.join(ROOT, 'scripts/go-table.json');
	const tableDoc = JSON.parse(fs.readFileSync(tablePath, 'utf8'));
	const links = tableDoc.links;
	const hist = loadHistoricalLinks();
	const report = { codesA: [], pages: [], conflicts: [] };

	for (const code of RESTORE_FROM_GIT) {
		let url = URL_OVERRIDES[code] || hist[code]?.url;
		let source = URL_OVERRIDES[code] ? 'override manifest (libellé page)' : hist[code] ? 'git show 389228da^:scripts/go-table.json' : null;
		if (!url) {
			report.conflicts.push({ code, error: 'introuvable dans historique git' });
			continue;
		}
		url = setTag(url);
		const entry = amazonEntry(url);
		if (!links[code]) {
			links[code] = entry;
			report.codesA.push({ code, destination: url, source });
		} else if (links[code].url !== url) {
			links[code] = { ...links[code], ...entry };
			report.codesA.push({ code, destination: url, source: source + ' (mise à jour URL)' });
		} else {
			report.codesA.push({ code, destination: url, source: source + ' (déjà OK)' });
		}
	}

	const aw = links['aw-121790-1fb885b97c'];
	if (aw?.url?.includes('2818852')) {
		const fixed = aw.url.replace(/awinaffid=2818852/g, 'awinaffid=3126073').replace(/id=2818852/g, 'id=3126073');
		links['aw-121790-1fb885b97c'] = { ...aw, url: fixed, affid: '3126073' };
		report.pages.push({ fix: 'D_awin', detail: 'aw-121790-1fb885b97c → affid 3126073' });
	}

	for (const [lang, url] of Object.entries(HEATZY_SEARCH)) {
		const u = setTag(url);
		const id = goIdForUrl(u);
		if (!links[id]) links[id] = amazonEntry(u);
		const relPaths = {
			fr: 'src/content/domotique/test-heatzy-pilote-pro-fil-pilote-homey.mdx',
			en: 'src/pages/en/smart-home/heatzy-pilote-pro-review-pilot-wire-homey.mdx',
			ca: 'src/pages/ca/smart-home/heatzy-pilote-pro-review-pilot-wire-homey.mdx',
			de: 'src/pages/de/smart-home/heatzy-pilote-pro-test-steuerdraht-homey.mdx',
			es: 'src/pages/es/domotica/prueba-heatzy-pilote-pro-hilo-piloto-homey.mdx',
			it: 'src/pages/it/domotica/test-heatzy-pilote-pro-filo-pilota-homey.mdx',
			nl: 'src/pages/nl/heatzy-pilote-pro-test-stuurdraad-homey.mdx',
			uk: 'src/pages/uk/smart-home/heatzy-pilote-pro-review-pilot-wire-homey.mdx',
		};
		const labels = {
			fr: 'Voir le Heatzy Pilote Pro sur Amazon',
			en: 'Heatzy Pilote Pro on Amazon',
			ca: 'Heatzy Pilote Pro on Amazon',
			de: 'Heatzy Pilote Pro auf Amazon',
			es: 'Heatzy Pilote Pro en Amazon',
			it: 'Heatzy Pilote Pro su Amazon',
			nl: 'Heatzy Pilote Pro op Amazon',
			uk: 'Heatzy Pilote Pro on Amazon',
		};
		if (relPaths[lang]) {
			const needle = `/go/${id}/`;
			const block = `\n<p><strong>${lang === 'fr' ? 'Où acheter' : lang === 'de' ? 'Wo kaufen' : lang === 'es' ? 'Dónde comprar' : lang === 'it' ? 'Dove acquistare' : lang === 'nl' ? 'Waar te koop' : 'Where to buy'} :</strong> <a href="${needle}" rel="sponsored nofollow noopener">${labels[lang]}</a>.</p>\n`;
			if (
				injectAfterMarker(relPaths[lang], '## En bref', block, needle) ||
				injectAfterMarker(relPaths[lang], '## What I installed', block, needle) ||
				injectAfterMarker(relPaths[lang], '## Ce que j\'ai installé', block, needle) ||
				injectAfterMarker(relPaths[lang], '## Was ich installiert habe', block, needle) ||
				injectAfterMarker(relPaths[lang], '## Lo que he instalado', block, needle) ||
				injectAfterMarker(relPaths[lang], '## Cosa ho installato', block, needle) ||
				injectAfterMarker(relPaths[lang], '## Wat ik heb geïnstalleerd', block, needle)
			) {
				report.pages.push({ url: relPaths[lang], fix: 'E_heatzy', go: id });
			}
		}
	}

	const greenBuy = {
		en: { green: '/go/az-us-7004ee669b/', pi4: findGoByAsin(links, 'B0CK3L9WD3', 'www.amazon.com') ? `/go/${findGoByAsin(links, 'B0CK3L9WD3', 'www.amazon.com')}/` : null },
		ca: { green: '/go/az-ca-00b8d40e7b/', pi4: findGoByAsin(links, 'B0CK3L9WD3', 'www.amazon.ca') ? `/go/${findGoByAsin(links, 'B0CK3L9WD3', 'www.amazon.ca')}/` : null },
		de: { green: '/go/az-de-3341464c7e/', pi4: findGoByAsin(links, 'B0CK3L9WD3', 'www.amazon.de') ? `/go/${findGoByAsin(links, 'B0CK3L9WD3', 'www.amazon.de')}/` : null },
		es: { green: '/go/az-es-1d841ba8de/', pi4: findGoByAsin(links, 'B0CK3L9WD3', 'www.amazon.es') ? `/go/${findGoByAsin(links, 'B0CK3L9WD3', 'www.amazon.es')}/` : null },
		it: { green: '/go/az-it-d2a49e66a6/', pi4: findGoByAsin(links, 'B0CK3L9WD3', 'www.amazon.it') ? `/go/${findGoByAsin(links, 'B0CK3L9WD3', 'www.amazon.it')}/` : null },
	};
	const haPaths = {
		en: 'src/pages/en/smart-home/home-assistant-green-vs-raspberry-pi-5.md',
		ca: 'src/pages/ca/smart-home/home-assistant-green-vs-raspberry-pi-5.md',
		de: 'src/pages/de/smart-home/home-assistant-green-vs-raspberry-pi-5.md',
		es: 'src/pages/es/domotica/home-assistant-green-vs-raspberry-pi-5.md',
		it: 'src/pages/it/domotica/home-assistant-green-vs-raspberry-pi-5.md',
	};
	for (const [lang, cfg] of Object.entries(greenBuy)) {
		if (!cfg.pi4) continue;
		const haMarkers = {
			en: '<p><em>Last updated',
			ca: '<p><em>Last updated',
			de: '---\n\n',
			es: '---\n\n',
			it: '---\n\n',
		};
		const haHtml =
			lang === 'de'
				? `<p><strong>Wo kaufen (Partnerlinks):</strong> <a href="${cfg.green}" rel="sponsored nofollow noopener">Home Assistant Green bei Amazon</a> · <a href="${cfg.pi4}" rel="sponsored nofollow noopener">Raspberry Pi 5 4 GB bei Amazon</a>.</p>`
				: lang === 'es'
					? `<p><strong>Dónde comprar (enlaces de afiliación):</strong> <a href="${cfg.green}" rel="sponsored nofollow noopener">Home Assistant Green en Amazon</a> · <a href="${cfg.pi4}" rel="sponsored nofollow noopener">Raspberry Pi 5 4 GB en Amazon</a>.</p>`
					: lang === 'it'
						? `<p><strong>Dove acquistare (link affiliati):</strong> <a href="${cfg.green}" rel="sponsored nofollow noopener">Home Assistant Green su Amazon</a> · <a href="${cfg.pi4}" rel="sponsored nofollow noopener">Raspberry Pi 5 4 GB su Amazon</a>.</p>`
						: `<p><strong>Where to buy (partner links):</strong> <a href="${cfg.green}" rel="sponsored nofollow noopener">Home Assistant Green on Amazon</a> · <a href="${cfg.pi4}" rel="sponsored nofollow noopener">Raspberry Pi 5 4 GB on Amazon</a>.</p>`;
		if (injectAfterMarker(haPaths[lang], haMarkers[lang] || '<p><em>Last updated', haHtml, 'Home Assistant Green')) {
			report.pages.push({ url: haPaths[lang], fix: 'E_ha_green' });
		}
	}

	const dongleBlock = (lang) => {
		const m = {
			es: {
				zbd: '/go/az-es-a772e10f6e/',
				zbt: findGoByAsin(links, 'B0G34ZTW51', 'www.amazon.es') ? `/go/${findGoByAsin(links, 'B0G34ZTW51', 'www.amazon.es')}/` : null,
				lite: findGoByAsin(links, 'B0CQQ7RMQ8', 'www.amazon.es') ? `/go/${findGoByAsin(links, 'B0CQQ7RMQ8', 'www.amazon.es')}/` : null,
			},
			it: {
				zbd: '/go/az-it-93c0ac1f3b/',
				zbt: findGoByAsin(links, 'B0G34ZTW51', 'www.amazon.it') ? `/go/${findGoByAsin(links, 'B0G34ZTW51', 'www.amazon.it')}/` : null,
				lite: findGoByAsin(links, 'B0CQQ7RMQ8', 'www.amazon.it') ? `/go/${findGoByAsin(links, 'B0CQQ7RMQ8', 'www.amazon.it')}/` : null,
			},
		}[lang];
		if (!m?.zbt || !m.lite) return null;
		return lang === 'es'
			? `<p><strong>Enlaces de afiliación (Amazon.es):</strong> <a href="${m.zbd}" rel="sponsored nofollow noopener">SONOFF ZBDongle-E</a> · <a href="${m.zbt}" rel="sponsored nofollow noopener">Home Assistant Connect ZBT-2</a> · <a href="${m.lite}" rel="sponsored nofollow noopener">SONOFF Dongle Lite MG21</a>.</p>`
			: `<p><strong>Link affiliati (Amazon.it):</strong> <a href="${m.zbd}" rel="sponsored nofollow noopener">SONOFF ZBDongle-E</a> · <a href="${m.zbt}" rel="sponsored nofollow noopener">Home Assistant Connect ZBT-2</a> · <a href="${m.lite}" rel="sponsored nofollow noopener">SONOFF Dongle Lite MG21</a>.</p>`;
	};
	for (const lang of ['es', 'it']) {
		const rel = lang === 'es' ? 'src/pages/es/domotica/mejor-dongle-zigbee-home-assistant.md' : 'src/pages/it/domotica/miglior-chiavetta-zigbee-home-assistant.md';
		const block = dongleBlock(lang);
		if (
			block &&
			(injectAfterMarker(rel, 'Para controlar', block, 'SONOFF ZBDongle-E</a>') ||
				injectAfterMarker(rel, 'Per controllare', block, 'SONOFF ZBDongle-E</a>'))
		) {
			report.pages.push({ url: rel, fix: 'E_dongle' });
		}
	}

	const giftLinks = {
		en: { mbot: '/go/az-us-bc91ba396f/', mbot2: '/go/az-us-aa0fb23b7b/', pi: '/go/az-us-38fbd0ce47/' },
		uk: { mbot: '/go/az-gb-2c98d1dd3f/', mbot2: '/go/az-gb-a34aebc7e6/', pi: '/go/az-gb-c1b8f8eba6/' },
		ca: { mbot: '/go/az-ca-62b8ee6449/', mbot2: '/go/az-ca-03678a1e5d/', pi: '/go/az-ca-1ddce59165/' },
	};
	const giftPaths = {
		en: 'src/pages/en/robotics-gift-ideas-by-age.md',
		uk: 'src/pages/uk/robotics-gift-ideas-by-age.md',
		ca: 'src/pages/ca/robotics-gift-ideas-by-age.md',
	};
	for (const [lang, g] of Object.entries(giftLinks)) {
		const block = `<p><strong>Partner links (Amazon):</strong> <a href="${g.mbot}" rel="sponsored nofollow noopener">Makeblock mBot</a> · <a href="${g.mbot2}" rel="sponsored nofollow noopener">mBot2</a> · <a href="${g.pi}" rel="sponsored nofollow noopener">Raspberry Pi 5 (8 GB)</a>.</p>`;
		if (injectAfterMarker(giftPaths[lang], 'The figures below', block, 'Partner links (Amazon):')) {
			report.pages.push({ url: giftPaths[lang], fix: 'E_gifts' });
		}
	}

	for (const rel of [
		'src/content/domotique/test-homey-pro-mini-deballage-installation.mdx',
		'src/pages/it/domotica/test-homey-pro-mini-unboxing-installazione.md',
	]) {
		const m = { fr: '/go/az-fr-59b6e6a210/', it: findGoByAsin(links, 'B0G1ZKHX1W', 'www.amazon.it') ? `/go/${findGoByAsin(links, 'B0G1ZKHX1W', 'www.amazon.it')}/` : null };
		const go = rel.includes('/it/') ? m.it : m.fr;
		if (!go) continue;
		const label = rel.includes('/it/') ? 'Homey Pro mini su Amazon' : 'Homey Pro mini sur Amazon';
		const block = `\n<p><strong>${rel.includes('/it/') ? 'Dove acquistare' : 'Où acheter'} :</strong> <a href="${go}" rel="sponsored nofollow noopener">${label}</a>.</p>\n`;
		if (injectAfterMarker(rel, '*Test', block, go)) report.pages.push({ url: rel, fix: 'E_homey_mini' });
	}

	if (patchFile('src/components/SmartHomeProjectDetail.astro', [['Guides associés (historique éditorial)', 'Guides associés']])) {
		report.pages.push({ url: 'src/components/SmartHomeProjectDetail.astro', fix: 'titre_guides_associes' });
	}

	if (
		patchFile('src/components/PageAccessoires.astro', [
			["const marcheId = lang === 'ca' ? '' : lang === 'en' || lang === 'uk' ? 'uk' : lang;", "const marcheId = lang === 'ca' ? 'ca' : lang === 'en' ? 'us' : lang === 'uk' ? 'uk' : lang;"],
			[
				"const hote = lang === 'de' ? 'www.amazon.de' : lang === 'it' ? 'www.amazon.it' : lang === 'es' ? 'www.amazon.es' : lang === 'ca' ? 'www.amazon.ca' : lang === 'fr' ? 'www.amazon.fr' : 'www.amazon.co.uk';",
				"const hote = lang === 'de' ? 'www.amazon.de' : lang === 'it' ? 'www.amazon.it' : lang === 'es' ? 'www.amazon.es' : lang === 'ca' ? 'www.amazon.ca' : lang === 'en' ? 'www.amazon.com' : lang === 'fr' ? 'www.amazon.fr' : 'www.amazon.co.uk';",
			],
			[
				"const tg = lang === 'de' ? 'roboteducat00-21' : lang === 'it' ? 'roboteducat0f-21' : lang === 'es' ? 'roboteducat07-21' : lang === 'ca' ? 'roboteducat03-20' : lang === 'fr' ? 'manuso06-21' : 'roboteducatif-21';",
				"const tg = lang === 'de' ? 'robotedude-21' : lang === 'it' ? 'roboteduit-21' : lang === 'es' ? 'robotedues-21' : lang === 'ca' ? 'roboteduca-20' : lang === 'en' ? 'roboteduus-20' : lang === 'fr' ? 'robotedu-21' : lang === 'uk' ? 'roboteduuk-21' : 'roboteduuk-21';",
			],
			[
				"intro = 'These parts go with the Raspberry Pi 5, the Elegoo UNO board and the Codey Rocky already covered. The amount is the Amazon.co.uk reading on the date shown.'",
				"intro = 'These parts go with the Raspberry Pi 5, the Elegoo UNO board and the Codey Rocky already covered. The amount is the Amazon.com reading on the date shown.'",
			],
		])
	) {
		report.pages.push({ url: 'src/components/PageAccessoires.astro', fix: 'B_en_accessories_us' });
	}

	const prixPath = path.join(ROOT, 'src/data/prix-amazon.json');
	const prix = JSON.parse(fs.readFileSync(prixPath, 'utf8'));
	if (!prix.items.B07N38NFZC.marches.us) {
		prix.items.B07N38NFZC.marches.us = {
			url: 'https://www.amazon.com/dp/B07N38NFZC?tag=roboteduus-20',
			titre: 'Makeblock Bluetooth dongle for mBot / Codey Rocky',
			releve: prix.releve,
			releveIso: prix.items.B07N38NFZC.marches.uk?.releveIso || prix.releve + 'T12:00:00Z',
			prix: prix.items.B07N38NFZC.marches.uk?.prix?.replace('£', '$') || '',
		};
		if (WRITE) fs.writeFileSync(prixPath, JSON.stringify(prix, null, 2) + '\n');
		report.pages.push({ url: 'src/data/prix-amazon.json', fix: 'B07N38NFZC us market' });
	}

	tableDoc.updated = new Date().toISOString();
	tableDoc.count = Object.keys(links).length;
	if (WRITE) fs.writeFileSync(tablePath, JSON.stringify(tableDoc, null, 2) + '\n');

	fs.writeFileSync(REPORT_PATH, JSON.stringify(report, null, 2) + '\n');
	console.log(WRITE ? '[fix-audit-partenaires] écrit' : '[fix-audit-partenaires] dry-run — ajouter --write');
	console.log('codes A:', report.codesA.length, 'pages:', report.pages.length, 'conflits:', report.conflicts.length);
	console.log('rapport:', REPORT_PATH);
}

main();