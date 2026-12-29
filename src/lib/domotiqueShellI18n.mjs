/**
 * Exige des enregistrements shell complets par langue (pas de repli silencieux).
 * @param {string} label
 * @param {Record<string, unknown>} record
 * @param {readonly string[]} langs
 */
export function requireShellLocales(label, record, langs) {
	const missing = langs.filter((lang) => !record[lang]);
	if (missing.length) {
		throw new Error(`[${label}] langues manquantes: ${missing.join(', ')}`);
	}
}