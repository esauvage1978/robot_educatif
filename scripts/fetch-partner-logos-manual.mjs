/**
 * Télécharge les logos restants via URLs d’assets officiels (CDN marque / site).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const outDir = path.join(root, 'public', 'images', 'partenaires');
const UA = 'Mozilla/5.0 (compatible; RobotEducatifLogoBot/1.0)';

/** @type {Record<string, string>} */
const DIRECT = {
	acer: 'https://images.acer.com/is/content/acer/acer-4',
	'acer-ch': 'https://images.acer.com/is/content/acer/acer-4',
	'acer-ie': 'https://images.acer.com/is/content/acer/acer-4',
	aliexpress:
		'https://img.alicdn.com/imgextra/i1/O1CN01l7hh2B1cx4uznEYC2_!!6000000003666-49-tps-458-54.webp',
	'mediamarkt-ch':
		'https://cms-images.mmst.eu/nzwrdbjwhn3t/4iNaWYrh7RWWrFlg2cO92s/a0e6c8936d26438929f5ecca8c23b2b0/MM_logo_red.svg?q=80',
	bissell: 'https://www.bissell.co.uk/cdn/shop/files/bissell-logo_285x.png?v=1678887308',
	cultura: 'https://static.cultureg.fr/images/footer/logo_cultura_carre.png',
	euronics: 'https://www.euronics.it/media/logo/default/logo-euronics_1.png',
	comet: 'https://www.comet.it/static/frontend/Comet/default/it_IT/images/logo-comet.png',
	'azurefilm-technologies-am':
		'https://azurefilm.com/cdn/shop/files/AzureFilm_logo_black_360x.png?v=1692894012',
	'av-access': 'https://www.avaccess.com/cdn/shop/files/AV_ACCESS_logo_x320.png?v=1684921784',
	druckerpatronenexpress: 'https://www.druckerpatronenexpress.de/media/logo.png',
	'stecker-express': 'https://stex24.com/media/logo/stex-logo.png',
	thephonelab: 'https://thephonelab.nl/skin/frontend/sm_autostore/thephonelab/images/logo.svg',
	'stormforce-gaming': 'https://www.cyberpowersystem.co.uk/media/wysiwyg/Stormforce_Gaming_Logo.png',
	ubuy: 'https://d2ati23fc66y9j.cloudfront.net/ubuycom/assets/v5/images/home/ubuy_logo.svg',
	'ubuy-be': 'https://d2ati23fc66y9j.cloudfront.net/ubuycom/assets/v5/images/home/ubuy_logo.svg',
	'mondo-robotics-beni': 'https://www.mondorobotics.com/wp-content/uploads/2023/06/Logo-Mondo-Robotics.png',
};

async function saveWebp(buf, dest) {
	const img = sharp(buf, { failOn: 'none' });
	const meta = await img.metadata();
	if (!meta.width || meta.width < 12) throw new Error(`bad image ${meta.width}x${meta.height}`);
	await img
		.resize({ width: 320, withoutEnlargement: true })
		.webp({ quality: 82, alphaQuality: 85 })
		.toFile(dest);
}

async function fetchBuf(url, referer) {
	const res = await fetch(url, {
		headers: {
			'User-Agent': UA,
			...(referer ? { Referer: referer } : {}),
		},
		signal: AbortSignal.timeout(30_000),
	});
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	const buf = Buffer.from(await res.arrayBuffer());
	if (buf.length < 100) throw new Error('too small');
	return buf;
}

/** Même visuel, autre slug de groupe. */
const COPY_FROM = {
	'aosu-life': 'aosu',
};

const report = { ok: [], failed: [] };

fs.mkdirSync(outDir, { recursive: true });

for (const [groupe, source] of Object.entries(COPY_FROM)) {
	try {
		const from = path.join(outDir, `${source}.webp`);
		const dest = path.join(outDir, `${groupe}.webp`);
		if (!fs.existsSync(from)) throw new Error(`missing ${source}.webp`);
		fs.copyFileSync(from, dest);
		report.ok.push({ groupe, source: `copy:${source}` });
	} catch (e) {
		report.failed.push({ groupe, reason: String(e.message) });
	}
}

for (const [groupe, url] of Object.entries(DIRECT)) {
	if (COPY_FROM[groupe]) continue;
	try {
		const origin = new URL(url).origin + '/';
		const buf = await fetchBuf(url, origin);
		const dest = path.join(outDir, `${groupe}.webp`);
		await saveWebp(buf, dest);
		report.ok.push({ groupe, url, bytes: fs.statSync(dest).size });
	} catch (e) {
		report.failed.push({ groupe, url, reason: String(e.message) });
	}
}

const reportPath = path.join(root, 'scripts', 'data', 'partner-logos-manual-report.json');
fs.writeFileSync(reportPath, JSON.stringify({ at: new Date().toISOString(), ...report }, null, 2));
console.log(JSON.stringify({ ok: report.ok.length, failed: report.failed.length }, null, 2));
for (const f of report.failed) console.log(f);