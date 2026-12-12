/**
 * Tableau « Comparatif 2027 sur 8 critères » (smart-home 2027) — injecté après les cartes rxm.
 */
const COLS = ['Home Assistant', 'Homey Pro', 'Jeedom', 'Alexa / Google'];

export const SMART_HOME_2027_EIGHT_CRITERIA = {
	fr: {
		title: 'Comparatif 2027 sur 8 critères',
		criterion: 'Critère',
		cols: COLS,
		rows: [
			{
				label: '100 % local sans coupure Internet',
				cells: ['Excellent', 'Très bon', 'Très bon', 'Partiel (cloud)'],
			},
			{
				label: 'Absence d’abonnement',
				cells: ['Oui (Nabu Casa optionnel)', 'Oui', 'Plugins parfois payants', 'Oui mais données cloud'],
			},
			{
				label: 'Matter 1.6 / Thread / Zigbee / Z-Wave',
				cells: ['Complet avec dongles', 'Complet intégré', 'Via plugins', 'Matter partiel'],
			},
			{
				label: 'Assistants vocaux IA locaux',
				cells: ['Voice PE, Whisper, Piper, Ollama', 'Limité', 'Variable', 'Cloud uniquement'],
			},
			{
				label: 'Énergie (Linky, P1 BE, solaire)',
				cells: ['Intégrations riches', 'Moyen', 'Bon (plugins FR)', 'Faible'],
			},
			{
				label: 'Courbe d’apprentissage',
				cells: ['Moyenne', 'Faible', 'Moyenne', 'Très faible'],
			},
			{
				label: 'Coût matériel initial',
				cells: ['110–250 €', '400–500 €', '150–350 €', '0–80 €'],
			},
			{
				label: 'Pérennité',
				cells: ['Communauté + Nabu Casa', 'Athom', 'Éditeur FR', 'Dépend GAFAM'],
			},
		],
	},
	de: {
		title: 'Vergleich 2027 nach acht Kriterien',
		criterion: 'Kriterium',
		cols: COLS,
		rows: [
			{
				label: '100 % lokal ohne Internet-Ausfall',
				cells: ['Ausgezeichnet', 'Sehr gut', 'Sehr gut', 'Teilweise (Cloud)'],
			},
			{
				label: 'Kein Pflicht-Abo',
				cells: ['Ja (Nabu Casa optional)', 'Ja', 'Plugins teils kostenpflichtig', 'Ja, aber Cloud-Daten'],
			},
			{
				label: 'Matter / Thread / Zigbee / Z-Wave',
				cells: ['Voll mit Dongles', 'Integriert', 'Über Plugins', 'Matter teilweise'],
			},
			{
				label: 'Lokale KI-Sprachassistenten',
				cells: ['Voice PE, Whisper, Piper, Ollama', 'Begrenzt', 'Unterschiedlich', 'Nur Cloud'],
			},
			{
				label: 'Energie (Smart Meter, Solar)',
				cells: ['Viele Integrationen', 'Mittel', 'Gut (FR-Plugins)', 'Schwach'],
			},
			{
				label: 'Lernkurve / DIY',
				cells: ['Mittel', 'Gering', 'Mittel', 'Sehr gering'],
			},
			{
				label: 'Anschaffungskosten Hardware',
				cells: ['≈ 110–250 €', '≈ 400–500 €', '≈ 150–350 €', '≈ 0–80 €'],
			},
			{
				label: 'Langfristige Tragfähigkeit',
				cells: ['Community + Nabu Casa', 'Athom', 'FR-Herausgeber', 'Abhängig von GAFAM'],
			},
		],
	},
	es: {
		title: 'Comparativa 2027 en ocho criterios',
		criterion: 'Criterio',
		cols: COLS,
		rows: [
			{
				label: '100 % local sin caída de Internet',
				cells: ['Excelente', 'Muy bueno', 'Muy bueno', 'Parcial (nube)'],
			},
			{
				label: 'Sin suscripción obligatoria',
				cells: ['Sí (Nabu Casa opcional)', 'Sí', 'Plugins a veces de pago', 'Sí pero datos en nube'],
			},
			{
				label: 'Matter / Thread / Zigbee / Z-Wave',
				cells: ['Completo con dongles', 'Integrado', 'Vía plugins', 'Matter parcial'],
			},
			{
				label: 'Asistentes de voz IA locales',
				cells: ['Voice PE, Whisper, Piper, Ollama', 'Limitado', 'Variable', 'Solo nube'],
			},
			{
				label: 'Energía (contador, solar)',
				cells: ['Integraciones amplias', 'Medio', 'Bueno (plugins FR)', 'Débil'],
			},
			{
				label: 'Curva de aprendizaje',
				cells: ['Media', 'Baja', 'Media', 'Muy baja'],
			},
			{
				label: 'Coste inicial de hardware',
				cells: ['≈ 110–250 €', '≈ 400–500 €', '≈ 150–350 €', '≈ 0–80 €'],
			},
			{
				label: 'Pernenidad',
				cells: ['Comunidad + Nabu Casa', 'Athom', 'Editor FR', 'Depende de GAFAM'],
			},
		],
	},
	it: {
		title: 'Confronto 2027 su otto criteri',
		criterion: 'Criterio',
		cols: COLS,
		rows: [
			{
				label: '100 % locale senza interruzione Internet',
				cells: ['Eccellente', 'Molto buono', 'Molto buono', 'Parziale (cloud)'],
			},
			{
				label: 'Nessun abbonamento obbligatorio',
				cells: ['Sì (Nabu Casa opzionale)', 'Sì', 'Plugin a volte a pagamento', 'Sì ma dati cloud'],
			},
			{
				label: 'Matter / Thread / Zigbee / Z-Wave',
				cells: ['Completo con dongle', 'Integrato', 'Via plugin', 'Matter parziale'],
			},
			{
				label: 'Assistenti vocali IA locali',
				cells: ['Voice PE, Whisper, Piper, Ollama', 'Limitato', 'Variabile', 'Solo cloud'],
			},
			{
				label: 'Energia (contatore, solare)',
				cells: ['Integrazioni ricche', 'Medio', 'Buono (plugin FR)', 'Debole'],
			},
			{
				label: 'Curva di apprendimento',
				cells: ['Media', 'Bassa', 'Media', 'Molto bassa'],
			},
			{
				label: 'Costo hardware iniziale',
				cells: ['≈ 110–250 €', '≈ 400–500 €', '≈ 150–350 €', '≈ 0–80 €'],
			},
			{
				label: 'Perennità',
				cells: ['Community + Nabu Casa', 'Athom', 'Editore FR', 'Dipende da GAFAM'],
			},
		],
	},
	en: {
		title: '2027 comparison on eight criteria',
		criterion: 'Criterion',
		cols: COLS,
		rows: [
			{
				label: 'Fully local without Internet outage',
				cells: ['Excellent', 'Very good', 'Very good', 'Partial (cloud)'],
			},
			{
				label: 'No mandatory subscription',
				cells: ['Yes (Nabu Casa optional)', 'Yes', 'Paid plugins possible', 'Yes but cloud data'],
			},
			{
				label: 'Matter 1.6 / Thread / Zigbee / Z-Wave',
				cells: ['Full with dongles', 'Built-in radios', 'Via plugins', 'Partial Matter'],
			},
			{
				label: 'Local AI voice assistants',
				cells: ['Voice PE, Whisper, Piper, Ollama', 'Limited', 'Varies', 'Cloud only'],
			},
			{
				label: 'Energy (meter, solar)',
				cells: ['Rich integrations', 'Medium', 'Good (FR plugins)', 'Weak'],
			},
			{
				label: 'Learning curve',
				cells: ['Medium', 'Low', 'Medium', 'Very low'],
			},
			{
				label: 'Up-front hardware cost',
				cells: ['≈ $120–280', '≈ $430–540', '≈ $160–380', '≈ $0–90'],
			},
			{
				label: 'Long-term viability',
				cells: ['Community + Nabu Casa', 'Athom', 'FR vendor', 'Depends on big tech'],
			},
		],
	},
	uk: {
		title: '2027 comparison on eight criteria',
		criterion: 'Criterion',
		cols: COLS,
		rows: null,
	},
	nl: {
		title: 'Vergelijking 2027 op acht criteria',
		criterion: 'Criterium',
		cols: COLS,
		rows: [
			{
				label: '100 % lokaal zonder internetuitval',
				cells: ['Uitstekend', 'Zeer goed', 'Zeer goed', 'Gedeeltelijk (cloud)'],
			},
			{
				label: 'Geen verplicht abonnement',
				cells: ['Ja (Nabu Casa optioneel)', 'Ja', 'Plugins soms betaald', 'Ja maar clouddata'],
			},
			{
				label: 'Matter / Thread / Zigbee / Z-Wave',
				cells: ['Volledig met dongles', 'Geïntegreerd', 'Via plugins', 'Gedeeltelijk Matter'],
			},
			{
				label: 'Lokale AI-spraakassistenten',
				cells: ['Voice PE, Whisper, Piper, Ollama', 'Beperkt', 'Wisselend', 'Alleen cloud'],
			},
			{
				label: 'Energie (meter, zonnepanelen)',
				cells: ['Veel integraties', 'Gemiddeld', 'Goed (FR-plugins)', 'Zwak'],
			},
			{
				label: 'Leercurve',
				cells: ['Gemiddeld', 'Laag', 'Gemiddeld', 'Zeer laag'],
			},
			{
				label: 'Initiële hardwarekosten',
				cells: ['≈ €110–250', '≈ €400–500', '≈ €150–350', '≈ €0–80'],
			},
			{
				label: 'Levensduur',
				cells: ['Community + Nabu Casa', 'Athom', 'FR-uitgever', 'Afhankelijk van big tech'],
			},
		],
	},
};

// uk rows alias (en defined above)
SMART_HOME_2027_EIGHT_CRITERIA.uk.rows = SMART_HOME_2027_EIGHT_CRITERIA.en.rows;
SMART_HOME_2027_EIGHT_CRITERIA.ca = {
	...SMART_HOME_2027_EIGHT_CRITERIA.en,
	cols: COLS,
};

export function smartHome2027EightCriteria(locale) {
	if (locale === 'ca') return SMART_HOME_2027_EIGHT_CRITERIA.ca;
	if (locale === 'uk') return SMART_HOME_2027_EIGHT_CRITERIA.uk;
	return SMART_HOME_2027_EIGHT_CRITERIA[locale] || SMART_HOME_2027_EIGHT_CRITERIA.en;
}