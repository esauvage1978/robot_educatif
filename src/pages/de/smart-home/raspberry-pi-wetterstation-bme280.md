---
layout: ../../../layouts/DePost.astro
title: "Wetterstation mit BME280 am Raspberry Pi und SQLite-Historie"
description: "Temperatur, Luftfeuchte, Luftdruck per I2C — Python speichert alle 5 Minuten in SQLite, Tagesmin/max und CSV-Export."
updated: "24. Oktober 2026"
heroImage: "/images/illustrations/raspberry-pi-station-meteo-bme280-historique.webp"
faqSchema:
  - question: "BME280 oder BMP280?"
    answer: "BME280 hat Luftfeuchte; BMP280 nicht — dieses Tutorial braucht BME280."
  - question: "Home Assistant anbinden?"
    answer: "Ja per MQTT oder Export; alternativ ESPHome statt Pi-Skript."
  - question: "Außen ohne Schutz?"
    answer: "Unzuverlässig — Stevenson-Häuschen oder nur Innenraum."
  - question: "I2C-Adresse 0x76 oder 0x77?"
    answer: "Mit i2cdetect -y 1 prüfen; BME280_ADDR setzen wenn nötig."
---
<nav class="breadcrumb" aria-label="Brotkrümel"><a href="/de/">Startseite</a> · <a href="/de/smart-home/">Smart Home</a> · BME280-Wetterstation</nav>

<p><em>Französische Version:</em> <a hreflang="fr" href="/domotique/raspberry-pi-station-meteo-bme280-historique/">station météo BME280 (FR)</a>.</p>

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="die-antwort-in-30-sekunden">Die Antwort in 30 Sekunden</h2>
<p><strong>BME280</strong> am <strong>Raspberry Pi 4/5</strong>: alle <strong>5 Minuten</strong> Messwerte in <strong>SQLite</strong> (<code>~/meteo.db</code>). Verdrahtung <strong>3,3 V</strong>, <strong>I2C</strong> aktivieren, Python-Venv — ca. <strong>1 Stunde</strong>. Modul: <a href="/go/az-de-67f7299405/" rel="sponsored nofollow noopener">BME280 bei Amazon.de</a>.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/raspberry-pi-station-meteo-bme280-historique.webp" alt="Raspberry Pi Wetterlogger Illustration" width="960" height="540" loading="lazy" decoding="async" /></figure>
</section>
<section class="gt-points">
<h2 id="zu-pruefen">Zu prüfen</h2>
<ul>
<li>Nur 3,3 V am BME280</li>
<li>BMP280 nicht verwechseln</li>
<li>Sensor vom Pi-Wärme absetzen</li>
</ul>
</section>

<p><em>Aktualisiert am 24. Oktober 2026.</em></p>

Der **BME280** liefert Temperatur, Luftfeuchte und Druck. Am **Raspberry Pi** wird daraus eine kleine **Wetterstation** mit **SQLite-Historie** — Daten bleiben lokal (DSGVO-freundlich), kein Cloud-Abo.

Ca. 1 h, Anfänger bis Mittel. **BMP280** ohne Feuchte funktioniert nicht mit diesem Code.

## Ziel

<div class="tableau empile">
<table>
<thead><tr><th scope="col">Schritt</th><th scope="col">Ergebnis</th><th scope="col">Hinweis</th></tr></thead>
<tbody>
<tr><td>I2C aktivieren</td><td>Bus auf Bookworm</td><td><code>raspi-config</code></td></tr>
<tr><td>Verdrahtung</td><td>3,3 V, GND, SDA, SCL</td><td>Nicht 5 V</td></tr>
<tr><td><code>i2cdetect</code></td><td>Adresse <strong>76</strong> oder <strong>77</strong></td><td><code>BME280_ADDR</code></td></tr>
<tr><td>Python</td><td><code>meteo.db</code> alle 300 s</td><td>Skript im Repo</td></tr>
<tr><td>Auswertung</td><td><code>--resume</code>, <code>--csv</code></td><td>7-Tage-Statistik</td></tr>
</tbody>
</table>
</div>

## Verdrahtung (3,3 V)

<div class="tableau empile">
<table>
<thead><tr><th scope="col">BME280</th><th scope="col">Pi</th><th scope="col">Rolle</th></tr></thead><tbody>
<tr><td>VCC</td><td>Pin 1 (3,3 V)</td><td>Versorgung</td></tr>
<tr><td>GND</td><td>Pin 6</td><td>Masse</td></tr>
<tr><td>SDA</td><td>Pin 3</td><td>I2C-Daten</td></tr>
<tr><td>SCL</td><td>Pin 5</td><td>I2C-Takt</td></tr>
</tbody></table>
</div>

I2C aktivieren, <code>i2cdetect -y 1</code> → **76** oder **77**.

```bash
sudo apt update
sudo apt install -y python3-venv python3-gpiozero i2c-tools
mkdir -p ~/capteurs && cd ~/capteurs
python3 -m venv --system-site-packages venv
source venv/bin/activate
pip install adafruit-circuitpython-bme280
```

Skript: <a href="/code/raspberry-pi/meteo_bme280_sqlite.py">meteo_bme280_sqlite.py</a>. Optional <code>ALTITUDE_M</code> für Druck auf Meereshöhe.

## Außen

Nur mit **Strahlungsschutz** (Stevenson-Häuschen) und ohne direkte Sonne — sonst zu warm. Alternativ Werte nur in HA: <a href="/de/smart-home/esp32-esphome-temperatursensor/">ESP32 + BME280</a> oder <a href="/de/smart-home/zigbee-temperatursensor/">Zigbee</a>.

Weiter: <a href="/de/smart-home/raspberry-pi-co2-scd41-home-assistant/">CO₂ SCD41</a> · <a href="/de/smart-home/">Alle Smart-Home-Ratgeber</a>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Unser Fazit</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Pi + BME280 liefert <strong>lokale Historie</strong> in SQLite — erst Messrhythmus und I2C-Adresse stabilisieren, dann MQTT oder HA anbinden.</p></div></article></div></section>

<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Häufige Fragen</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">BME280 oder BMP280?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Nur BME280 — BMP280 misst keine Luftfeuchte, das Skript erwartet Feuchte.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Home Assistant?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Per MQTT-Erweiterung oder nach <a href="/de/smart-home/home-assistant-raspberry-pi-5-installation/">HA auf dem Pi</a>.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Außenmontage?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Stevenson-Häuschen oder überdachter Platz — direkte Sonne verfälscht Temperatur.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Chip zu warm?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Sensor mindestens 10 cm vom Pi-Board — Wärme des SoCs drückt Innenwerte.</p></div></details>
</div></section>

<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Lesen Sie auch</h2>
<div class="ac-grid">
<a href="/de/smart-home/home-assistant-raspberry-pi-5-installation/"><img src="/images/blog-thumbnails/home-assistant-raspberry-pi-5-installation.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Home Assistant Pi</h3></a>
<a href="/de/smart-home/esp32-esphome-temperatursensor/"><img src="/images/blog/plant-monitor-esp32/boitier-esp32-plant-monitor.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>ESPHome Sensor</h3></a>
<a href="/de/marke-raspberry-pi/"><img src="/images/blog-thumbnails/raspberry-pi-3-vs-4-vs-5-comparatif-2026.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Raspberry Pi</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Thema vertiefen</h3><p>Pi- und Smart-Home-Projekte im Hub.</p></aside>
