/**
 * Anciennes URL « guide complet débutant » (301 .htaccess) → canoniques « par où commencer ».
 * Source unique : sitemap exclude + relink interne src/.
 */
export const DEBUTER_GUIDE_INTERNAL_REPLACEMENTS = [
	['/domotique/debuter-en-domotique-guide-complet/', '/domotique/debuter-domotique-par-ou-commencer/'],
	[
		'/fr-ca/domotique/debuter-en-domotique-guide-complet/',
		'/fr-ca/domotique/debuter-domotique-par-ou-commencer/',
	],
	['/en/smart-home/begin-smart-home-complete-guide/', '/en/smart-home/getting-started/'],
	['/uk/smart-home/begin-smart-home-complete-guide/', '/uk/smart-home/getting-started/'],
	['/ca/smart-home/begin-smart-home-complete-guide/', '/ca/smart-home/getting-started/'],
	['/de/smart-home/smart-home-einstieg-kompletter-leitfaden/', '/de/smart-home/einstieg/'],
	['/it/domotica/iniziare-domotica-guida-completa/', '/it/domotica/come-iniziare/'],
	['/es/domotica/empezar-domotica-guia-completa/', '/es/domotica/como-empezar/'],
];

/** Chemins exclus du sitemap (pages encore générées mais redirigées en prod). */
export const DEBUTER_GUIDE_SITEMAP_EXCLUDE = DEBUTER_GUIDE_INTERNAL_REPLACEMENTS.map(([from]) => from);

/** FR root + miroir fr-ca pour les losers domotique débutant. */
export function debuterGuideSitemapExcludeExpanded() {
	const out = new Set(DEBUTER_GUIDE_SITEMAP_EXCLUDE);
	for (const p of DEBUTER_GUIDE_SITEMAP_EXCLUDE) {
		if (p.startsWith('/domotique/')) out.add(`/fr-ca${p}`);
	}
	return [...out];
}

/** Fichiers sources de l’ancienne page — ne pas réécrire les liens internes « losers ». */
export const DEBUTER_GUIDE_LOSER_SOURCE_PATH_FRAGMENTS = [
	'debuter-en-domotique-guide-complet.mdx',
	'begin-smart-home-complete-guide.md',
	'smart-home-einstieg-kompletter-leitfaden.md',
	'iniziare-domotica-guida-completa.md',
	'empezar-domotica-guia-completa.md',
];

export const DEBUTER_GUIDE_CONFIG_BASENAME = 'debuterGuideRedirectPaths.mjs';

/** Contenu dont l’URL publique est une 301 (ne pas lister dans les hubs / maillage éditorial). */
export function isDebuterGuideLoserContentId(id) {
	const base = String(id || '')
		.replace(/\.mdx?$/i, '')
		.split('/')
		.pop();
	return DEBUTER_GUIDE_LOSER_SOURCE_PATH_FRAGMENTS.some((frag) => {
		const slug = frag.replace(/\.mdx?$/i, '');
		return base === slug;
	});
}