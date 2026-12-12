/**
 * Retire les blocs dupliqués du lot L02 avant injection gabarit (TOC, réponse directe, tableaux prix).
 * @param {string} raw
 * @param {string|undefined} mode
 */
export function stripLotL02Legacy(raw, mode) {
	if (!mode) return raw;
	let s = raw;
	if (mode === 'mbot3') {
		s = s.replace(/\n> \*\*Réponse directe[\s\S]*?\n\n/, '\n');
		s = s.replace(/\n> \*\*Direct answer[\s\S]*?\n\n/, '\n');
		s = s.replace(/\n> \*\*Kurzantwort[\s\S]*?\n\n/, '\n');
		s = s.replace(/\n> \*\*Respuesta directa[\s\S]*?\n\n/, '\n');
		s = s.replace(/\n> \*\*Risposta diretta[\s\S]*?\n\n/, '\n');
		s = s.replace(/\n## ⚡[^\n]*\n\n<div class="tableau empile">[\s\S]*?<\/table>\s*<\/div>\s*\n+/gi, '\n');
		s = s.replace(/\n## Tableau : alternatives immédiates[\s\S]*?<\/table><\/div>\s*\n+/i, '\n');
		s = s.replace(/\n## Immediate alternatives[\s\S]*?<\/table><\/div>\s*\n+/i, '\n');
		s = s.replace(/\n## Sofort verfügbare Alternativen[\s\S]*?<\/table><\/div>\s*\n+/i, '\n');
		s = s.replace(/\n\*\*Au 28 octobre 2026[\s\S]*?confirmée\.\*\*\s*\n\n/, '\n');
		s = s.replace(/\n\*\*As of 28 October 2026[\s\S]*?release date\.\*\*\s*\n\n/i, '\n');
	}
	if (mode === 'gifts') {
		s = s.replace(/\n<div class="tableau empile">[\s\S]*?<\/table><\/div>\s*\n+/, '\n');
	}
	if (mode === 'gifts-en') {
		s = s.replace(/\| Facteur \|[\s\S]*?\n\n/, '\n');
		s = s.replace(/\| Factor \|[\s\S]*?\n\n/, '\n');
		s = s.replace(/\| Faktor \|[\s\S]*?\n\n/, '\n');
		s = s.replace(/\| Factor \/ .*\n[\s\S]*?\n\n/, '\n');
	}
	if (mode === 'mbot-lego') {
		s = s.replace(/<nav class="article-toc"[\s\S]*?<\/nav>\s*/i, '');
	}
	if (mode === 'age6-en') {
		s = s.replace(/\n## Christmas 2026 shortlist[\s\S]*?(?=\n## What changes)/i, '\n');
	}
	return s;
}