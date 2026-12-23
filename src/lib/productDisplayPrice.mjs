/**
 * Affiche un libellé prix seulement s'il contient un montant chiffré (prix du jour / catalogue).
 */
const PLACEHOLDER =
	/vérifier|voir prix|see today|to check|tagespreis|precio del día|prezzo del giorno|consultar el precio|consulter le prix|prix du jour|fiche amazon|prix sur fiche|voir fiche/i;

export function hasNumericPriceLabel(value) {
	const s = String(value || '').trim();
	if (!s || PLACEHOLDER.test(s) && !/\d/.test(s)) return false;
	return /\d/.test(s);
}