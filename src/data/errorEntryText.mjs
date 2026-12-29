/** Locales pour champs title / symptoms / fix des fiches codes erreur. */
export function errorEntryText(fr, en = fr, de, it, es, nl) {
	return {
		fr,
		en,
		uk: en,
		ca: en,
		de: de ?? en,
		it: it ?? en,
		es: es ?? en,
		nl: nl ?? en,
	};
}