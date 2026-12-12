/**
 * Retire les blocs dupliqués du lot L04 avant injection gabarit.
 * @param {string} raw
 * @param {string|undefined} mode
 */
export function stripLotL04Legacy(raw, mode) {
	if (!mode) return raw;
	let s = raw;
	if (mode === 'matter') {
		s = s.replace(/\nimport DomotiqueGearOffers202627[^\n]*\n\n?/g, '\n');
		s = s.replace(/\n<DomotiqueGearOffers202627[^\n]*\/>\n\n?/g, '\n');
		s = s.replace(/\n<section class="re-dom-gear-2027">[\s\S]*?<\/section>\s*\n+/gi, '\n');
		s = s.replace(/\n## Kits de démarrage par protocole[\s\S]*?<\/table>\s*<\/div>\s*\n+/i, '\n');
		s = s.replace(/\n## Starter kits by protocol[\s\S]*?<\/table>\s*<\/p>\s*\n?/i, '\n');
		s = s.replace(/\n## Kits de inicio por protocolo[\s\S]*?<\/table>\s*<\/p>\s*\n?/i, '\n');
		s = s.replace(/\n## Kit di partenza per protocollo[\s\S]*?<\/table>\s*<\/p>\s*\n?/i, '\n');
	}
	if (mode === 'calendar') {
		s = s.replace(/\n> \*\*Réponse directe[\s\S]*?\n\n/, '\n');
		s = s.replace(/\n> \*\*Direct answer[\s\S]*?\n\n/, '\n');
		s = s.replace(/\n> \*\*Risposta diretta[\s\S]*?\n\n/, '\n');
		s = s.replace(/\nimport AffiliateDisclosure[^\n]*\n\n?/g, '\n');
		s = s.replace(/\n<AffiliateDisclosure[^\n]*\/>\n\n?/g, '\n');
		s = s.replace(/\n## ⚡[^\n]*\n\n<div class="tableau empile">[\s\S]*?<\/table>\s*<\/div>\s*\n+/gi, '\n');
	}
	if (mode === 'vacuum-hub') {
		s = s.replace(/<nav class="page-toc"[\s\S]*?<\/nav>\s*/i, '');
		s = s.replace(/<nav class="article-toc"[\s\S]*?<\/nav>\s*/i, '');
	}
	if (mode === 'robotics-kit') {
		s = s.replace(
			/\nSome links on this page are affiliate links\.[^\n]*\n\nThis page does not state euro prices[^\n]*\n\n/,
			'\n',
		);
	}
	if (mode === 'backup') {
		s = s.replace(/\n<section class="re-dom-gear-2027">[\s\S]*?<\/section>\s*\n+/gi, '\n');
	}
	return s;
}