/** Règles d’icônes titres (alignées massxf pick_icon). */
const ICON_RULES = [
	[/\bfaq\b|questions?\s+fr[ée]quentes|frequently|h[äa]ufig|preguntas|domande|veelgestelde/i, 'ti-chat', 'fq'],
	[/prix|price|preis|precio|prezz|prijs|€|tarif|budget|offre|deal|angebot|oferta|offert|aanbied/i, 'ti-tag', 'y'],
	[/install|[ée]tape|step|schritt|paso|passo|stap|configur|einricht|tutori|guide pas/i, 'ti-gear', ''],
	[/code|python|script|scratch|arduino|programm|mblock|esphome|yaml/i, 'ti-code', 'v'],
	[/erreur|error|fehler|errore|fout|probl[eè]m|d[ée]pann|troubleshoot|panne|bug|attention|warning|s[ée]curit/i, 'ti-warn', 'p'],
	[/domotique|smart home|maison|home assistant|domotica|zigbee|matter|wi-?fi/i, 'ti-house', ''],
	[/compar|\bvs\b|versus|choisir|choose|choice|w[äa]hlen|elegir|scegliere|kiezen|quel|which|welch|cu[áa]l|quale|welke/i, 'ti-target', 'v'],
	[/conclusion|verdict|fazit|conclusi|conclusie|notre avis|our pick|en r[ée]sum[ée]|summary|à retenir|key takeaway/i, 'ti-trophy', ''],
	[/cadeau|gift|geschenk|regalo|no[eë]l|christmas|weihnacht|navidad|natale|kerst/i, 'ti-box', 'y'],
	[/vid[ée]o|youtube/i, 'ti-play', 'p'],
	[/robot|mbot|thymio|lego/i, 'ti-robot', ''],
	[/projet|project|projekt|proyecto|progett/i, 'ti-puzzle', 'v'],
	[/conseil|astuce|tip|tipp|consejo|consigli|advies|aller plus loin|further|weiter|m[áa]s|oltre|verder|accompagner|premi[èe]res s[ée]ances/i, 'ti-star', 'y'],
	[/test[ée]s?|autres robots|other robots/i, 'ti-robot', 'v'],
	[/passer au niveau|niveau suivant|next level/i, 'ti-puzzle', 'y'],
	[/enfant|child|kid|ans\b|years/i, 'ti-list', ''],
];

const ROT = [
	['ti-list', ''],
	['ti-target', 'v'],
	['ti-puzzle', 'y'],
	['ti-star', ''],
	['ti-robot', 'v'],
	['ti-tool', 'y'],
];

/** @returns {[string, string]} */
export function pickRxmProseIcon(title, index = 0) {
	const t = String(title || '').toLowerCase();
	for (const [rx, icon, variant] of ICON_RULES) {
		if (rx.test(t)) return [icon, variant];
	}
	const [icon, variant] = ROT[index % ROT.length];
	return [icon, variant];
}