import catalog from '../data/esp32-project-generator.json' with { type: 'json' };

export function currencyFor(lang) {
	if (lang === 'uk') return { symbol: '£', key: 'priceGbp', code: 'GBP' };
	if (lang === 'ca') return { symbol: 'CAD$', key: 'priceCad', code: 'CAD' };
	if (lang === 'en') return { symbol: '$', key: 'priceUsd', code: 'USD' };
	return { symbol: '€', key: 'priceEur', code: 'EUR' };
}

export function priceForPart(part, lang) {
	const cur = currencyFor(lang);
	const raw = part[cur.key] ?? part.priceEur ?? 0;
	return Math.round(Number(raw));
}

export function bomListForProject(project, lang) {
	const useFrLinky = project.id === 'linky' && lang === 'fr';
	const useIntl = project.id === 'linky' && lang !== 'fr';
	if (useFrLinky && project.bomFr) return project.bomFr;
	if (useIntl && project.bomIntl) return project.bomIntl;
	return project.bom;
}

export function resolveGpio(board, row) {
	if (row.gpioKey === '3V3') return '3V3';
	if (row.gpioKey === 'GND') return 'GND';
	if (row.gpioKey === 'i2cSda') return board.i2c.sda;
	if (row.gpioKey === 'i2cScl') return board.i2c.scl;
	if (row.gpioKey === 'relayContact') return '—';
	const byBoard = row.gpioByBoard?.[board.id];
	if (byBoard) return byBoard;
	return row.gpioDefault ?? 'GPIO?';
}

export function yamlFor(projectId, board, hub, ui) {
	const name = `esp32-${projectId}`;
	const boardLine = board.esphomeBoard;
	let body = `esphome:
  name: ${name}
  friendly_name: "${projectId}"

esp32:
  board: ${boardLine}
  framework:
    type: esp-idf

logger:
api:
  encryption:
    key: !secret api_encryption_key
ota:
  - platform: esphome
wifi:
  ssid: !secret wifi_ssid
  password: !secret wifi_password
`;
	if (hub === 'standalone') {
		body += `
web_server:
  port: 80
`;
	}
	if (hub === 'homey') {
		body += `
# ${ui.mqttHint}
mqtt:
  broker: !secret mqtt_broker
  username: !secret mqtt_user
  password: !secret mqtt_password
`;
	}
	const templates = {
		linky: `
sensor:
  - platform: pulse_meter
    pin:
      number: ${resolveGpio(board, { gpioDefault: 'GPIO10', gpioByBoard: { 'esp32-c3': 'GPIO4' } })}
      mode: INPUT_PULLUP
    name: "Power"
    unit_of_measurement: W
    filters:
      - multiply: 60
`,
		co2: `
i2c:
  sda: ${board.i2c.sda}
  scl: ${board.i2c.scl}
sensor:
  - platform: scd4x
    co2:
      name: "CO2"
    temperature:
      name: "Temperature"
    humidity:
      name: "Humidity"
`,
		'water-leak': `
binary_sensor:
  - platform: gpio
    pin:
      number: ${resolveGpio(board, { gpioDefault: 'GPIO4', gpioByBoard: { 'esp32-c3': 'GPIO3' } })}
      mode: INPUT_PULLUP
    name: "Water leak"
    device_class: moisture
`,
		weather: `
i2c:
  sda: ${board.i2c.sda}
  scl: ${board.i2c.scl}
sensor:
  - platform: bme280
    temperature:
      name: "Temperature"
    pressure:
      name: "Pressure"
    humidity:
      name: "Humidity"
`,
		'fil-pilote': `
switch:
  - platform: gpio
    pin: ${resolveGpio(board, { gpioDefault: 'GPIO5' })}
    name: "Heating relay"
    inverted: false
`,
		irrigation: `
sensor:
  - platform: adc
    pin: ${resolveGpio(board, { gpioDefault: 'GPIO34', gpioByBoard: { 'esp32-c3': 'GPIO4', 'esp32-s3': 'GPIO4' } })}
    name: "Soil moisture"
switch:
  - platform: gpio
    pin: ${resolveGpio(board, { gpioDefault: 'GPIO5' })}
    name: "Pump relay"
`,
		mmwave: `
uart:
  tx_pin: ${resolveGpio(board, { gpioDefault: 'GPIO17', gpioByBoard: { 'esp32-c3': 'GPIO21', 'esp32-s3': 'GPIO18' } })}
  rx_pin: ${resolveGpio(board, { gpioDefault: 'GPIO16', gpioByBoard: { 'esp32-c3': 'GPIO20', 'esp32-s3': 'GPIO17' } })}
  baud_rate: 256000
binary_sensor:
  - platform: ld2410
    has_target:
      name: "Presence"
`,
		garage: `
switch:
  - platform: gpio
    pin: ${resolveGpio(board, { gpioDefault: 'GPIO5' })}
    name: "Garage relay"
binary_sensor:
  - platform: gpio
    pin:
      number: ${resolveGpio(board, { gpioDefault: 'GPIO4' })}
      mode: INPUT_PULLUP
    name: "Door closed"
`,
	};
	body += templates[projectId] || '';
	return body.trim();
}

export { catalog };