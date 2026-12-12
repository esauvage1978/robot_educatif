/**
 * Lot L05-tutoriel-reprise-CD : 22 fiches projet domotique (bande CD, CSV bot re-modele-5ans).
 */
export const LOT_L05_PROJECT_SLUGS = [
	'acces-distance-securise-home-assistant-vpn',
	'alarme-maison-diy-home-assistant-alarmo',
	'alarme-temperature-congelateur',
	'alerte-fin-lave-linge',
	'alerte-fin-seche-linge-lave-vaisselle-puissance',
	'alerte-portillon-jardin-reste-ouvert',
	'arrosage-jardin-automatique-meteo-locale',
	'automatisation-edf-tempo-jours-rouges-blancs',
	'boite-aux-lettres-connectee',
	'boite-colis-connectee-livraison-location',
	'bouton-urgence-senior-maintien-domicile',
	'buanderie-sechage-linge-humidite-vmc-connectee',
	'camera-exterieure-solaire-sans-fil',
	'capteur-co2-cov-humidite-qualite-air',
	'capteur-vibration-bris-vitre-zigbee',
	'centraliser-volets-roulants-un-bouton',
	'chauffage-hors-gel-residence-secondaire-distance',
	'chauffage-multizone-sonde-deportee-equilibrage',
	'chauffe-eau-connecte',
	'circulateur-bouclage-eau-chaude-sanitaire-connecte',
	'clavier-code-exterieur-zigbee-wifi',
	'compteur-eau-connecte-impulsions-divisionnaire',
];

const SLUG_SET = new Set(LOT_L05_PROJECT_SLUGS);

/** @param {string | undefined} slug */
export function isLotL05ProjectSlug(slug) {
	return Boolean(slug && SLUG_SET.has(slug));
}

/** @param {string} slug */
export function lotL05ProjectPath(slug) {
	return `/domotique/projets/${slug}/`;
}

export const LOT_L05_PROJECT_PATHS = LOT_L05_PROJECT_SLUGS.map((s) => lotL05ProjectPath(s));