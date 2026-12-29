/**
 * Anciennes fiches sous /en/partners/ pour marchés hors EN — 301 vers la locale éligible.
 */
import { PUBLIES } from './registre.mjs';
import { cheminFichePartenaire, partenairePourLocale } from './marcheLocale.mjs';

/** @returns {Record<string, string>} */
export function redirectsPartenairesVersMarche() {
	const out = {};
	for (const partner of PUBLIES) {
		if (partenairePourLocale(partner, 'en')) continue;
		const from = `/en/partners/${partner.slug}/`;
		const to = cheminFichePartenaire(partner);
		if (from !== to) out[from] = to;
	}
	// Miroir fr-ca : l’annuaire est dupliqué, les fiches restent sur /partenaires/
	for (const partner of PUBLIES) {
		if (!partenairePourLocale(partner, 'fr')) continue;
		const from = `/fr-ca/partenaires/${partner.slug}/`;
		const to = `/partenaires/${partner.slug}/`;
		out[from] = to;
	}
	return out;
}

export function pathsPartenairesMarcheRedirects() {
	return Object.keys(redirectsPartenairesVersMarche());
}