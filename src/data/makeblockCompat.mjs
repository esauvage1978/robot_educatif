/** @typedef {'ok'|'warn'|'no'} CompatStatus */

export const ROBOTS = [
	{ id: 'mbot', label: 'mBot' },
	{ id: 'mbot2', label: 'mBot2' },
	{ id: 'codey', label: 'Codey Rocky' },
	{ id: 'cyberpi', label: 'CyberPi' },
];

export const MAKEBLOCK_FAQ = [
	{
		question: 'Comment choisir entre RJ25 et mBuild ?',
		answer:
			'Le mBot classique utilise des capteurs RJ25 sur la carte mCore. Le mBot2 et la plupart des extensions récentes passent par le bus mBuild. Un capteur RJ25 ne se branche pas directement sur un mBot2 sans adaptateur prévu par Makeblock.',
	},
	{
		question: 'Faut-il choisir le mBot ou le mBot2 pour un premier achat ?',
		answer:
			'Choisissez le mBot pour découvrir la robotique avec les blocs de mBlock. Préférez le mBot2 si vous voulez programmer en Python et profiter de l’écran du CyberPi et du Wi-Fi. Vous trouverez une comparaison des deux modèles dans notre guide dédié.',
	},
	{
		question: 'Où acheter un mBot compatible ?',
		answer:
			'Vous pouvez passer par notre lien partenaire vers Amazon.fr, où nous avons relevé le prix le 19 décembre 2026. Avant de commander, vérifiez la référence exacte et le type de connecteur, RJ25 ou mBuild.',
	},
];

export const MAKEBLOCK_PAGE = {
	title: 'Compatibilité accessoires Makeblock × robots',
	description:
		'Matrice interactive : capteurs et extensions Makeblock (RJ25, mBuild) avec mBot, mBot2, Codey Rocky et CyberPi. Connectique, alimentation, Scratch/Python et liens d’achat.',
	intro:
		'Filtrez par robot ou par type de connectique avant d’acheter un capteur ou une extension. Les statuts indiquent une utilisation directe (✅), un prérequis ou une variante à vérifier (⚠️), ou une incompatibilité fréquente (❌). Les liens d’achat Amazon sont des liens partenaires (commission possible, sans surcoût pour vous) — vérifiez la référence exacte (RJ25 vs mBuild) avant commande.',
};

/** @type {Array<{ id: string, name: string, connector: 'rj25'|'mbuild'|'builtin', power: string, langs: string, robots: Record<string, CompatStatus>, note?: string, asin?: string, search?: string }>} */
export const ACCESSORY_ROWS = [
	{
		id: 'ultrasonic-rj25',
		name: 'Capteur ultrason RJ25 (mBot classique)',
		connector: 'rj25',
		power: 'Bus RJ25 (5 V)',
		langs: 'Scratch / mBlock',
		robots: { mbot: 'ok', mbot2: 'warn', codey: 'no', cyberpi: 'no' },
		note: 'Sur mBot2 : utiliser la version mBuild ou le capteur intégré CyberPi.',
		search: 'Makeblock capteur ultrason RJ25',
	},
	{
		id: 'ultrasonic-mbuild',
		name: 'Capteur ultrason mBuild',
		connector: 'mbuild',
		power: 'Bus mBuild',
		langs: 'Scratch / Python',
		robots: { mbot: 'no', mbot2: 'ok', codey: 'warn', cyberpi: 'ok' },
		note: 'Codey Rocky : nécessite adaptateur ou module mBuild selon révision.',
		search: 'Makeblock mBuild ultrasonic sensor',
	},
	{
		id: 'line-follower-rj25',
		name: 'Capteur suiveur de ligne RJ25',
		connector: 'rj25',
		power: 'Bus RJ25',
		langs: 'Scratch / mBlock',
		robots: { mbot: 'ok', mbot2: 'warn', codey: 'no', cyberpi: 'no' },
		search: 'Makeblock line follower sensor RJ25',
	},
	{
		id: 'light-sensor-rj25',
		name: 'Capteur lumière RJ25',
		connector: 'rj25',
		power: 'Bus RJ25',
		langs: 'Scratch / mBlock',
		robots: { mbot: 'ok', mbot2: 'warn', codey: 'no', cyberpi: 'no' },
		search: 'Makeblock light sensor RJ25',
	},
	{
		id: 'led-matrix-mbuild',
		name: 'Matrice LED mBuild',
		connector: 'mbuild',
		power: 'Bus mBuild',
		langs: 'Scratch / Python',
		robots: { mbot: 'no', mbot2: 'ok', codey: 'warn', cyberpi: 'ok' },
		search: 'Makeblock mBuild LED matrix',
	},
	{
		id: 'servo-mbuild',
		name: 'Servo mBuild',
		connector: 'mbuild',
		power: 'Alim dédiée recommandée',
		langs: 'Scratch / Python',
		robots: { mbot: 'no', mbot2: 'ok', codey: 'warn', cyberpi: 'ok' },
		note: 'Surcharge possible si plusieurs servos sans alimentation externe.',
		search: 'Makeblock mBuild servo',
	},
	{
		id: 'mbuild-hub',
		name: 'Hub mBuild (multi-capteurs)',
		connector: 'mbuild',
		power: 'USB-C / batterie CyberPi',
		langs: 'Scratch / Python',
		robots: { mbot: 'no', mbot2: 'ok', codey: 'warn', cyberpi: 'ok' },
		search: 'Makeblock mBuild hub',
	},
	{
		id: 'cyberpi-ultrasonic-builtin',
		name: 'Ultrason intégré carte CyberPi (mBot2)',
		connector: 'builtin',
		power: 'Intégré',
		langs: 'Scratch / Python',
		robots: { mbot: 'no', mbot2: 'ok', codey: 'no', cyberpi: 'ok' },
		note: 'Déjà présent sur le châssis mBot2 ; CyberPi seul : capteur sur carte.',
		asin: 'B0919F9CKS',
	},
	{
		id: 'gripper-mbuild',
		name: 'Pince / kit bras mBuild',
		connector: 'mbuild',
		power: 'Bus + servo',
		langs: 'Scratch / Python',
		robots: { mbot: 'no', mbot2: 'ok', codey: 'no', cyberpi: 'warn' },
		search: 'Makeblock mBuild gripper',
	},
	{
		id: 'ranger-tracks',
		name: 'Kit chenilles mBot Ranger',
		connector: 'rj25',
		power: 'Piles / batterie châssis',
		langs: 'Scratch / Arduino',
		robots: { mbot: 'warn', mbot2: 'no', codey: 'no', cyberpi: 'no' },
		note: 'Prévu pour châssis Ranger, pas le mBot2.',
		search: 'Makeblock mBot Ranger',
	},
	{
		id: 'rechargeable-battery',
		name: 'Batterie rechargeable Makeblock',
		connector: 'builtin',
		power: 'Li-ion',
		langs: '—',
		robots: { mbot: 'ok', mbot2: 'ok', codey: 'ok', cyberpi: 'warn' },
		note: 'Vérifier le connecteur selon modèle (mBot vs mBot2).',
		search: 'Makeblock rechargeable battery pack',
	},
	{
		id: 'codey-rocky-base',
		name: 'Module roues Codey Rocky',
		connector: 'builtin',
		power: 'Batterie intégrée',
		langs: 'Scratch / Python',
		robots: { mbot: 'no', mbot2: 'no', codey: 'ok', cyberpi: 'no' },
		asin: 'B07CGH8NZ7',
	},
];
