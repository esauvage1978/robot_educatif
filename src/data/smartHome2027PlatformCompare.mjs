/**
 * Tableau comparatif plateformes (rx-t2) — smart-home 2027.
 */
export const SMART_HOME_2027_PLATFORM_UI = {
	fr: {
		title: 'Comparatif rapide des plateformes',
		criterion: 'Critère',
		cols: ['Home Assistant', 'Homey Pro', 'Jeedom', 'Alexa / Google'],
		rows: [
			{ label: 'Données en local', cells: ['Excellent', 'Très bon', 'Très bon', 'Partiel (cloud)'] },
			{ label: 'Abonnement obligatoire', cells: ['Non (Nabu Casa optionnel)', 'Non', 'Plugins parfois payants', 'Non (cloud)'] },
			{ label: 'Zigbee / Thread / Matter', cells: ['Complet avec dongles', 'Intégré', 'Via plugins', 'Matter partiel'] },
			{ label: 'Niveau DIY', cells: ['Moyen (YAML)', 'Faible', 'Moyen', 'Très faible'] },
			{ label: 'Coût matériel initial', cells: ['≈ 110–250 €', '≈ 400–500 €', '≈ 150–350 €', '≈ 0–80 €'] },
		],
	},
	en: {
		title: 'Quick platform comparison',
		criterion: 'Criterion',
		cols: ['Home Assistant', 'Homey Pro', 'Jeedom', 'Alexa / Google'],
		rows: [
			{ label: 'Local-first data', cells: ['Excellent', 'Very good', 'Very good', 'Partial (cloud)'] },
			{ label: 'Mandatory subscription', cells: ['No (Nabu Casa optional)', 'No', 'Paid plugins possible', 'No (but cloud)'] },
			{ label: 'Zigbee / Thread / Matter', cells: ['Full with dongles', 'Built-in radios', 'Via plugins', 'Partial Matter'] },
			{ label: 'DIY level', cells: ['Medium (YAML)', 'Low', 'Medium', 'Very low'] },
			{ label: 'Up-front hardware cost', cells: ['≈ $120–280', '≈ $430–540', '≈ $160–380', '≈ $0–90'] },
		],
	},
	uk: {
		title: 'Quick platform comparison',
		criterion: 'Criterion',
		cols: ['Home Assistant', 'Homey Pro', 'Jeedom', 'Alexa / Google'],
		rows: [
			{ label: 'Local-first data', cells: ['Excellent', 'Very good', 'Very good', 'Partial (cloud)'] },
			{ label: 'Mandatory subscription', cells: ['No (Nabu Casa optional)', 'No', 'Paid plugins possible', 'No (but cloud)'] },
			{ label: 'Zigbee / Thread / Matter', cells: ['Full with dongles', 'Built-in radios', 'Via plugins', 'Partial Matter'] },
			{ label: 'DIY level', cells: ['Medium (YAML)', 'Low', 'Medium', 'Very low'] },
			{ label: 'Up-front hardware cost', cells: ['≈ £95–220', '≈ £350–440', '≈ £130–300', '≈ £0–70'] },
		],
	},
	ca: {
		title: 'Quick platform comparison',
		criterion: 'Criterion',
		cols: ['Home Assistant', 'Homey Pro', 'Jeedom', 'Alexa / Google'],
		rows: [
			{ label: 'Local-first data', cells: ['Excellent', 'Very good', 'Very good', 'Partial (cloud)'] },
			{ label: 'Mandatory subscription', cells: ['No (Nabu Casa optional)', 'No', 'Paid plugins possible', 'No (but cloud)'] },
			{ label: 'Zigbee / Thread / Matter', cells: ['Full with dongles', 'Built-in radios', 'Via plugins', 'Partial Matter'] },
			{ label: 'DIY level', cells: ['Medium (YAML)', 'Low', 'Medium', 'Very low'] },
			{ label: 'Up-front hardware cost', cells: ['≈ CA$160–370', '≈ CA$580–720', '≈ CA$210–480', '≈ CA$0–120'] },
		],
	},
	de: {
		title: 'Kurzvergleich der Plattformen',
		criterion: 'Kriterium',
		cols: ['Home Assistant', 'Homey Pro', 'Jeedom', 'Alexa / Google'],
		rows: [
			{ label: 'Daten lokal', cells: ['Sehr gut', 'Sehr gut', 'Sehr gut', 'Teilweise (Cloud)'] },
			{ label: 'Pflicht-Abo', cells: ['Nein (Nabu Casa optional)', 'Nein', 'Plugins teils kostenpflichtig', 'Nein (Cloud)'] },
			{ label: 'Zigbee / Thread / Matter', cells: ['Mit Dongles voll', 'Radios integriert', 'Über Plugins', 'Matter teilweise'] },
			{ label: 'DIY-Niveau', cells: ['Mittel (YAML)', 'Gering', 'Mittel', 'Sehr gering'] },
			{ label: 'Anschaffungskosten', cells: ['≈ 110–250 €', '≈ 400–500 €', '≈ 150–350 €', '≈ 0–80 €'] },
		],
	},
	es: {
		title: 'Comparativa rápida de plataformas',
		criterion: 'Criterio',
		cols: ['Home Assistant', 'Homey Pro', 'Jeedom', 'Alexa / Google'],
		rows: [
			{ label: 'Datos en local', cells: ['Excelente', 'Muy bueno', 'Muy bueno', 'Parcial (nube)'] },
			{ label: 'Suscripción obligatoria', cells: ['No (Nabu Casa opcional)', 'No', 'Plugins a veces de pago', 'No (nube)'] },
			{ label: 'Zigbee / Thread / Matter', cells: ['Completo con dongles', 'Radios integradas', 'Vía plugins', 'Matter parcial'] },
			{ label: 'Nivel DIY', cells: ['Medio (YAML)', 'Bajo', 'Medio', 'Muy bajo'] },
			{ label: 'Coste inicial', cells: ['≈ 110–250 €', '≈ 400–500 €', '≈ 150–350 €', '≈ 0–80 €'] },
		],
	},
	it: {
		title: 'Confronto rapido delle piattaforme',
		criterion: 'Criterio',
		cols: ['Home Assistant', 'Homey Pro', 'Jeedom', 'Alexa / Google'],
		rows: [
			{ label: 'Dati in locale', cells: ['Eccellente', 'Molto buono', 'Molto buono', 'Parziale (cloud)'] },
			{ label: 'Abbonamento obbligatorio', cells: ['No (Nabu Casa opzionale)', 'No', 'Plugin a volte a pagamento', 'No (cloud)'] },
			{ label: 'Zigbee / Thread / Matter', cells: ['Completo con dongle', 'Radio integrate', 'Via plugin', 'Matter parziale'] },
			{ label: 'Livello DIY', cells: ['Medio (YAML)', 'Basso', 'Medio', 'Molto basso'] },
			{ label: 'Costo iniziale', cells: ['≈ 110–250 €', '≈ 400–500 €', '≈ 150–350 €', '≈ 0–80 €'] },
		],
	},
	nl: {
		title: 'Snel platformvergelijk',
		criterion: 'Criterium',
		cols: ['Home Assistant', 'Homey Pro', 'Jeedom', 'Alexa / Google'],
		rows: [
			{ label: 'Lokale data', cells: ['Uitstekend', 'Zeer goed', 'Zeer goed', 'Gedeeltelijk (cloud)'] },
			{ label: 'Verplicht abonnement', cells: ['Nee (Nabu Casa optioneel)', 'Nee', 'Plugins soms betaald', 'Nee (cloud)'] },
			{ label: 'Zigbee / Thread / Matter', cells: ['Volledig met dongles', 'Ingebouwde radio’s', 'Via plugins', 'Gedeeltelijk Matter'] },
			{ label: 'DIY-niveau', cells: ['Gemiddeld (YAML)', 'Laag', 'Gemiddeld', 'Zeer laag'] },
			{ label: 'Startkosten hardware', cells: ['≈ € 110–250', '≈ € 400–500', '≈ € 150–350', '≈ € 0–80'] },
		],
	},
};

export function smartHome2027PlatformTable(locale) {
	const loc = SMART_HOME_2027_PLATFORM_UI[locale] ? locale : locale === 'uk' || locale === 'ca' ? locale : ['fr', 'de', 'es', 'it', 'nl'].includes(locale) ? locale : 'en';
	return SMART_HOME_2027_PLATFORM_UI[loc] || SMART_HOME_2027_PLATFORM_UI.en;
}