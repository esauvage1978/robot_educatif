/**
 * Lot L04 — champs structure RXM pour les pages pièces détachées (Astro, sans fichier MD).
 * Consommé par la couche refonte / intent ; pas d’apply-lot-structure.mjs.
 */
export const LOT_L04_SPARE_PARTS_RXM = {
	'/domotique/pieces-detachees-capteurs-compatibles-moins-cher/': {
		heroImage: '/images/products/raspberry-pi-5-4gb.webp',
		answer30:
			'Avant d’acheter officiel, comparez <strong>alim Pi 5 27 W</strong>, <strong>dongle Zigbee</strong>, sondes <strong>DS18B20 / BME280</strong> et câbles : l’équivalent compatible fiable coûte souvent moins cher — sécurisez d’abord le <strong>Raspberry Pi 5</strong> qui fait tourner Home Assistant.',
		points: [
			{ icon: 'bolt', title: 'Électrique avant promo', text: '5 V / 5 A USB-C certifié pour Pi 5 ; pas de chargeur téléphone 18 W — reboots assurés.' },
			{ icon: 'wifi', title: 'Zigbee : bon firmware', text: 'SONOFF ZBDongle-E ou ZBT-2 : flasher Ember ou zStack selon le modèle avant de pairer toute la maison.' },
			{ icon: 'cart', title: 'Prix du jour', text: 'Lots DS18B20 et modules BME280 varient — vérifiez le prix du jour et le vendeur avant le panier.' },
			{ icon: 'child', title: 'Robotique & domotique', text: 'Dupont et RJ25 mBot côtoient relais Shelly : une référence compatible évite d’acheter deux fois la mauvaise pièce.' },
		],
		conclusion:
			'Listez la pièce exacte (tension, connecteur, firmware), puis choisissez l’offre compatible la mieux documentée — pas la moins chère à tout prix. Pour le cœur HA, protégez un <strong>Raspberry Pi 5 4 Go</strong> avec une alim 27 W honnête et une sauvegarde SSD avant d’empiler des capteurs discount.',
		faq: [
			{
				question: 'Alimentation Pi 5 compatible moins chère ?',
				answer:
					'Oui si <strong>USB-C PD 5 V / 5 A</strong> certifiée (~9–12 €) ; évitez les blocs 18 W smartphone. Le tableau de la page compare officiel vs compatible.',
			},
			{
				question: 'Dongle Zigbee tiers fiable ?',
				answer:
					'Beaucoup partagent la même puce Silicon Labs ; la fiabilité vient du <strong>firmware adapté</strong>. Voir le <a href="/domotique/meilleur-dongle-zigbee-home-assistant/">comparatif des dongles</a>.',
			},
			{
				question: 'Capteurs température : original ou lot ?',
				answer:
					'Les lots <strong>DS18B20 étanches</strong> conviennent au bus 1-Wire avec pull-up 4,7 kΩ ; les modules BME280 I2C restent pratiques en boîtier sec.',
			},
		],
	},
	'/en/smart-home/spare-parts-sensors-compatible-budget/': {
		heroImage: '/images/products/raspberry-pi-5-4gb.webp',
		answer30:
			'Before paying list price, compare <strong>Pi 5 27 W PSU</strong>, <strong>Zigbee sticks</strong>, <strong>DS18B20 / BME280</strong> sensors, and cables—vetted compatibles often cost less. Protect the <strong>Raspberry Pi 5</strong> running Home Assistant first.',
		points: [
			{ icon: 'bolt', title: 'Electrical safety', text: 'Certified 5 V / 5 A USB-C for Pi 5—skip 18 W phone chargers that cause undervoltage reboots.' },
			{ icon: 'wifi', title: 'Zigbee firmware', text: 'SONOFF ZBDongle-E or ZBT-2: flash Ember or zStack for your stick before pairing the whole home.' },
			{ icon: 'cart', title: 'Check listings', text: 'DS18B20 packs and BME280 boards swing in price—confirm today’s offer and seller before checkout.' },
			{ icon: 'child', title: 'Robotics + HA', text: 'Dupont and mBot RJ25 cables sit next to Shelly relays—one verified compatible beats two wrong orders.' },
		],
		conclusion:
			'Match connector, voltage, and firmware docs, then pick the compatible line the community trusts—not the cheapest listing with no spec. For the HA backbone, secure a <strong>Raspberry Pi 5 4 GB</strong> with a honest 27 W supply and SSD backups before stacking discount sensors.',
		faq: [
			{
				question: 'Cheaper Pi 5 power supply?',
				answer:
					'Yes with <strong>certified 5 V / 5 A USB-C PD</strong>; avoid 18 W phone bricks. The on-page table lists official vs compatible anchors.',
			},
			{
				question: 'Third-party Zigbee stick?',
				answer:
					'Many share Silicon Labs silicon; success depends on <strong>correct firmware</strong>. See <a href="/en/smart-home/best-zigbee-dongle-home-assistant/">best Zigbee dongle</a>.',
			},
			{
				question: 'Temperature sensors: brand or pack?',
				answer:
					'<strong>Waterproof DS18B20 packs</strong> work on 1-Wire with a 4.7 kΩ pull-up; BME280 modules suit dry indoor boxes.',
			},
		],
	},
	'/de/smart-home/ersatzteile-sensoren-kompatible-guenstiger/': {
		heroImage: '/images/products/raspberry-pi-5-4gb.webp',
		answer30:
			'Vergleichen Sie vor dem Kauf von Originalteilen <strong>Pi-5-Netzteil 27 W</strong>, <strong>Zigbee-Stick</strong>, <strong>DS18B20 / BME280</strong> und Kabel — bewährte Alternativen sparen Geld. Zuerst den <strong>Raspberry Pi 5</strong> für Home Assistant absichern.',
		points: [
			{ icon: 'bolt', title: 'Stromversorgung', text: 'Zertifiziertes 5 V / 5 A USB-C für Pi 5 — keine 18-W-Handyladegeräte (Reboots).' },
			{ icon: 'wifi', title: 'Zigbee-Firmware', text: 'SONOFF ZBDongle-E oder ZBT-2: Ember oder zStack passend flashen, bevor Sie die ganze Wohnung pairen.' },
			{ icon: 'cart', title: 'Preis prüfen', text: 'DS18B20-Packs und BME280-Module schwanken — Tagespreis und Händler vor dem Kauf checken.' },
			{ icon: 'child', title: 'Robotik & HA', text: 'Dupont- und mBot-RJ25-Kabel neben Shelly-Relais — eine geprüfte Alternative statt zwei Fehlbestellungen.' },
		],
		conclusion:
			'Spannung, Stecker und Firmware-Doku zuerst — dann die Alternative, der die Community vertraut. Für den HA-Kern: <strong>Raspberry Pi 5 4 GB</strong> mit ehrlichem 27-W-Netzteil und SSD-Backup, bevor günstige Sensoren dazukommen.',
		faq: [
			{
				question: 'Günstigeres Pi-5-Netzteil?',
				answer:
					'Ja mit <strong>zertifiziertem 5 V / 5 A USB-C PD</strong>; keine 18-W-Phone-Lader. Vergleichstabelle auf der Seite.',
			},
			{
				question: 'Zigbee-Stick von Drittanbietern?',
				answer:
					'Viele nutzen Silicon Labs — entscheidend ist <strong>passende Firmware</strong>. Siehe <a href="/de/smart-home/bester-zigbee-stick-home-assistant/">bester Zigbee-Stick</a>.',
			},
			{
				question: 'Temperatursensoren: Marke oder Pack?',
				answer:
					'<strong>DS18B20 wasserdicht im Pack</strong> mit 4,7-kΩ-Pull-up am 1-Wire-Bus; BME280-Module für trockene Innenräume.',
			},
		],
	},
	'/es/domotica/repuestos-sensores-compatibles-baratos/': {
		heroImage: '/images/products/raspberry-pi-5-4gb.webp',
		answer30:
			'Antes del precio oficial, compare <strong>fuente Pi 5 27 W</strong>, <strong>dongle Zigbee</strong>, sensores <strong>DS18B20 / BME280</strong> y cables — los compatibles probados suelen costar menos. Proteja primero el <strong>Raspberry Pi 5</strong> con Home Assistant.',
		points: [
			{ icon: 'bolt', title: 'Seguridad eléctrica', text: 'USB-C PD 5 V / 5 A certificado para Pi 5; evite cargadores de móvil de 18 W (reinicios).' },
			{ icon: 'wifi', title: 'Firmware Zigbee', text: 'SONOFF ZBDongle-E o ZBT-2: flashee Ember o zStack antes de emparejar toda la casa.' },
			{ icon: 'cart', title: 'Precio del día', text: 'Packs DS18B20 y módulos BME280 varían — confirme oferta y vendedor antes de comprar.' },
			{ icon: 'child', title: 'Robótica y hogar', text: 'Cables Dupont y RJ25 mBot junto a relés Shelly — un compatible verificado evita dos pedidos erróneos.' },
		],
		conclusion:
			'Anote conector, tensión y firmware, luego elija la línea compatible que documenta la comunidad. Para el núcleo HA, un <strong>Raspberry Pi 5 4 GB</strong> con fuente 27 W fiable y copias en SSD antes de acumular sensores baratos.',
		faq: [
			{
				question: '¿Fuente Pi 5 más barata?',
				answer:
					'Sí con <strong>USB-C PD 5 V / 5 A</strong> certificado; no cargadores de 18 W. Tabla oficial vs compatible en la página.',
			},
			{
				question: '¿Dongle Zigbee genérico?',
				answer:
					'Muchos comparten chip Silicon Labs; importa el <strong>firmware correcto</strong>. Ver <a href="/es/domotica/mejor-dongle-zigbee-home-assistant/">mejor dongle Zigbee</a>.',
			},
			{
				question: '¿Sensor marca o pack?',
				answer:
					'Packs <strong>DS18B20 estancos</strong> en bus 1-Wire con pull-up 4,7 kΩ; módulos BME280 para interior seco.',
			},
		],
	},
	'/it/domotica/ricambi-sensori-compatibili-economici/': {
		heroImage: '/images/products/raspberry-pi-5-4gb.webp',
		answer30:
			'Prima del prezzo ufficiale, confronta <strong>alimentatore Pi 5 27 W</strong>, <strong>dongle Zigbee</strong>, sensori <strong>DS18B20 / BME280</strong> e cavi — i compatibili collaudati costano spesso meno. Proteggi prima il <strong>Raspberry Pi 5</strong> con Home Assistant.',
		points: [
			{ icon: 'bolt', title: 'Alimentazione sicura', text: 'USB-C PD 5 V / 5 A certificato per Pi 5; niente caricabatterie da 18 W (reboot).' },
			{ icon: 'wifi', title: 'Firmware Zigbee', text: 'SONOFF ZBDongle-E o ZBT-2: flash Ember o zStack prima di associare tutta la casa.' },
			{ icon: 'cart', title: 'Prezzo del giorno', text: 'Pack DS18B20 e moduli BME280 oscillano — verifica offerta e venditore prima dell’acquisto.' },
			{ icon: 'child', title: 'Robotica e HA', text: 'Cavi Dupont e RJ25 mBot accanto ai relè Shelly — un compatibile verificato evita due ordini sbagliati.' },
		],
		conclusion:
			'Indica connettore, tensione e firmware, poi scegli la linea compatibile documentata dalla community. Per il nucleo HA, un <strong>Raspberry Pi 5 4 GB</strong> con alimentatore 27 W affidabile e backup su SSD prima di accumulare sensori economici.',
		faq: [
			{
				question: 'Alimentatore Pi 5 più economico?',
				answer:
					'Sì con <strong>USB-C PD 5 V / 5 A</strong> certificato; evitate caricabatterie da 18 W. Tabella originale vs compatibile in pagina.',
			},
			{
				question: 'Dongle Zigbee di terze parti?',
				answer:
					'Molti usano Silicon Labs; conta il <strong>firmware giusto</strong>. Vedi <a href="/it/domotica/miglior-chiavetta-zigbee-home-assistant/">miglior dongle Zigbee</a>.',
			},
			{
				question: 'Sensore di marca o pack?',
				answer:
					'Pack <strong>DS18B20 impermeabili</strong> su bus 1-Wire con pull-up 4,7 kΩ; moduli BME280 per interni asciutti.',
			},
		],
	},
};