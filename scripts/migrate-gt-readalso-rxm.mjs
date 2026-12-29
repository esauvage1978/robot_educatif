/**
 * Remplace les blocs legacy gt-readalso__grid par le markup RXM ac-grid (HTML statique).
 * Pour les .astro : préférer l'import GtReadAlsoRxm à la main ; ce script cible surtout .md et pages restantes.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'src');

const SKIP = /live-import\/css-parity|catalog-owner/;

function escapeHtml(s) {
	return String(s)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

function stripTags(s) {
	return String(s).replace(/<[^>]+>/g, '').trim();
}

function extractTitle(section) {
	const m = section.match(/<h2[^>]*id="[^"]*"[^>]*>([^<]+)<\/h2>/i) || section.match(/<h2[^>]*>([^<]+)<\/h2>/i);
	return m ? stripTags(m[1]) : 'À lire aussi';
}

function extractCards(section) {
	const cards = [];
	const re = /<a\s+class="gt-readalso__card"[^>]*href=(?:"([^"]+)"|{withBase\((['"`])([^'"`]+)\2\)})([\s\S]*?)<\/a>/gi;
	let m;
	while ((m = re.exec(section))) {
		const href = m[1] || m[3];
		const inner = m[4];
		const imgM = inner.match(/<img[^>]+src=(?:"([^"]+)"|{withBase\((['"`])([^'"`]+)\2\)})/i);
		const image = imgM ? imgM[1] || imgM[3] : '';
		const titleM = inner.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i) || inner.match(/<span class="gt-readalso__title"[^>]*>([\s\S]*?)<\/span>/i);
		const title = titleM ? stripTags(titleM[1]) : '';
		if (href && title) cards.push({ href, title, image });
	}
	return cards;
}

function buildRxmSection(title, cards, id = 'gt-readalso-title') {
	if (!cards.length) return '';
	const raClass = cards.length >= 5 ? 'rx-ra5' : 'rx-ra3';
	const items = cards
		.map((c) => {
			const img = c.image || '/images/mascotte/b0t-idee.webp';
			return `<a class="ac" href="${escapeHtml(c.href)}"><div class="ac-cover"><img src="${escapeHtml(img)}" alt="${escapeHtml(c.title)}" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>${escapeHtml(c.title)}</h3></div></a>`;
		})
		.join('');
	return `<section class="gt-readalso rx ${raClass}" aria-labelledby="${id}" data-pagefind-ignore="all"><h2 class="st" id="${id}"><span class="st-bubble"><svg viewBox="0 0 24 24" overflow="visible" aria-hidden="true"><use width="24" height="24" href="#rxc-ti-robot" /></svg></span><span class="st-band">${escapeHtml(title)}</span><svg class="sparks" viewBox="0 0 20 28" aria-hidden="true"><use href="#rxc-ti-sparks" /></svg></h2><div class="ac-grid">${items}</div></section>`;
}

function migrateFile(filePath) {
	let content = fs.readFileSync(filePath, 'utf8');
	if (!content.includes('gt-readalso__grid') && !content.includes('gt-readalso__card')) return false;

	const sectionRe = /<section class="gt-readalso"[\s\S]*?<\/section>/gi;
	let changed = false;
	content = content.replace(sectionRe, (section) => {
		if (!section.includes('gt-readalso__grid')) return section;
		const title = extractTitle(section);
		const cards = extractCards(section);
		if (!cards.length) return section;
		changed = true;
		return buildRxmSection(title, cards);
	});

	// Astro fragments without outer section (only ul grid)
	if (content.includes('gt-readalso__grid')) {
		const ulRe = /<section class="gt-readalso"[\s\S]*?<ul class="gt-readalso__grid">[\s\S]*?<\/ul>\s*<\/section>/gi;
		content = content.replace(ulRe, (section) => {
			const title = extractTitle(section);
			const cards = extractCards(section);
			if (!cards.length) return section;
			changed = true;
			return buildRxmSection(title, cards);
		});
	}

	if (changed) {
		fs.writeFileSync(filePath, content, 'utf8');
		return true;
	}
	return false;
}

function walk(dir) {
	let n = 0;
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name);
		if (ent.isDirectory()) n += walk(p);
		else if (/\.(astro|md|mdx)$/.test(ent.name) && !SKIP.test(p)) {
			if (migrateFile(p)) {
				console.log('migrated', path.relative(root, p));
				n++;
			}
		}
	}
	return n;
}

const count = walk(src);
console.log(`Done: ${count} file(s)`);