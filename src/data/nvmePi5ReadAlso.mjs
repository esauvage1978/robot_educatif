/**
 * Cartes « à lire aussi » — article Pi 5 + NVMe (toutes langues).
 */
export const NVME_READ_ALSO = {
	fr: {
		title: 'Pour aller plus loin',
		items: [
			{
				href: '/domotique/home-assistant-raspberry-pi-5-installation/',
				titre: 'Installer Home Assistant sur Pi 5',
				image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
			},
			{
				href: '/domotique/home-assistant-zigbee2mqtt-ou-zha/',
				titre: 'Zigbee2MQTT ou ZHA',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/domotique/meilleur-dongle-zigbee-home-assistant/',
				titre: 'Meilleur dongle Zigbee',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
		],
	},
	en: {
		title: 'Read next',
		items: [
			{
				href: '/en/smart-home/install-home-assistant-raspberry-pi-5/',
				titre: 'Install Home Assistant on Pi 5',
				image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
			},
			{
				href: '/en/smart-home/zigbee2mqtt-vs-zha-home-assistant/',
				titre: 'Zigbee2MQTT or ZHA',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/en/smart-home/best-zigbee-dongle-home-assistant/',
				titre: 'Best Zigbee dongle',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
		],
	},
	uk: {
		title: 'Read next',
		items: [
			{
				href: '/uk/smart-home/install-home-assistant-raspberry-pi-5/',
				titre: 'Install Home Assistant on Pi 5',
				image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
			},
			{
				href: '/uk/smart-home/zigbee2mqtt-vs-zha-home-assistant/',
				titre: 'Zigbee2MQTT or ZHA',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/uk/smart-home/best-zigbee-dongle-home-assistant/',
				titre: 'Best Zigbee dongle',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
		],
	},
	ca: {
		title: 'Read next',
		items: [
			{
				href: '/ca/smart-home/install-home-assistant-raspberry-pi-5/',
				titre: 'Install Home Assistant on Pi 5',
				image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
			},
			{
				href: '/ca/smart-home/zigbee2mqtt-vs-zha-home-assistant/',
				titre: 'Zigbee2MQTT or ZHA',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/ca/smart-home/best-zigbee-dongle-home-assistant/',
				titre: 'Best Zigbee dongle',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
		],
	},
	de: {
		title: 'Weiterlesen',
		items: [
			{
				href: '/de/smart-home/home-assistant-raspberry-pi-5-installation/',
				titre: 'Home Assistant auf dem Pi 5',
				image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
			},
			{
				href: '/de/smart-home/zigbee2mqtt-oder-zha-home-assistant/',
				titre: 'Zigbee2MQTT oder ZHA',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/de/smart-home/bester-zigbee-stick-home-assistant/',
				titre: 'Bester Zigbee-Stick',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
		],
	},
	it: {
		title: 'Da leggere',
		items: [
			{
				href: '/it/domotica/installare-home-assistant-raspberry-pi-5/',
				titre: 'Installare Home Assistant sul Pi 5',
				image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
			},
			{
				href: '/it/domotica/zigbee2mqtt-o-zha-home-assistant/',
				titre: 'Zigbee2MQTT o ZHA',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/it/domotica/miglior-chiavetta-zigbee-home-assistant/',
				titre: 'Miglior chiavetta Zigbee',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
		],
	},
	es: {
		title: 'Para seguir leyendo',
		items: [
			{
				href: '/es/domotica/instalar-home-assistant-raspberry-pi-5/',
				titre: 'Instalar Home Assistant en la Pi 5',
				image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
			},
			{
				href: '/es/domotica/zigbee2mqtt-o-zha-home-assistant/',
				titre: 'Zigbee2MQTT o ZHA',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/es/domotica/mejor-dongle-zigbee-home-assistant/',
				titre: 'Mejor dongle Zigbee',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
		],
	},
	nl: {
		title: 'Verder lezen',
		items: [
			{
				href: '/en/smart-home/install-home-assistant-raspberry-pi-5/',
				titre: 'Home Assistant op de Pi 5 (Engels)',
				image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
			},
			{
				href: '/en/smart-home/zigbee2mqtt-vs-zha-home-assistant/',
				titre: 'Zigbee2MQTT of ZHA (Engels)',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/en/smart-home/best-zigbee-dongle-home-assistant/',
				titre: 'Beste Zigbee-dongle (Engels)',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
		],
	},
};

export function nvmeReadAlso(lang) {
	return NVME_READ_ALSO[lang] || NVME_READ_ALSO.en;
}