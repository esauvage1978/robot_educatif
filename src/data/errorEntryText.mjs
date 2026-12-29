const REQUIRED_LANGS = ['de', 'it', 'es', 'nl'];

/**
 * Locales pour champs title / symptoms / fix des fiches codes erreur.
 * Aucun repli silencieux sur l’anglais si le français diffère de l’anglais.
 */
export function errorEntryText(fr, en = fr, de, it, es, nl) {
	const frEnIdentical = fr === en;
	const values = { de, it, es, nl };
	for (const lang of REQUIRED_LANGS) {
		const v = values[lang];
		if (v == null || String(v).trim() === '') {
			if (frEnIdentical) values[lang] = fr;
			else {
				throw new Error(
					`errorEntryText: traduction « ${lang} » manquante (fr et en diffèrent). Texte fr : ${String(fr).slice(0, 80)}…`,
				);
			}
		}
	}
	return {
		fr,
		en,
		uk: en,
		ca: en,
		de: values.de,
		it: values.it,
		es: values.es,
		nl: values.nl,
	};
}