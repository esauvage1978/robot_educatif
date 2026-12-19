---
layout: ../../../layouts/ItPost.astro
title: "Stazione meteo Raspberry Pi con BME280 e storico SQLite"
description: "BME280 su Raspberry Pi 4/5: cablaggio I2C, script Python, database SQLite, riepilogo giornaliero ed export CSV — tutorial con FAQ e link /go/ Amazon.it."
updated: "19 dicembre 2026"
schemaUpdated: "2026-10-24"
heroImage: "/images/illustrations/raspberry-pi-station-meteo-bme280-historique.webp"
faqSchema:
  - question: "BME280 o BMP280?"
    answer: "Solo il BME280 misura anche l'umidità; il BMP280 non va con questo script."
  - question: "Quale indirizzo I2C?"
    answer: "Spesso 0x76 o 0x77: verifica con i2cdetect -y 1."
  - question: "Serve internet?"
    answer: "No per registrare in locale; il CSV e SQLite restano sul Pi."
---

<p>Alcuni link sono di affiliazione Amazon.it (<code>/go/</code>). Verifica prezzo il giorno dell'acquisto.</p>

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="risposta-30-secondi">La risposta in 30 secondi</h2>
<p>Collega un modulo <strong>BME280</strong> al Raspberry Pi in <strong>3,3 V I2C</strong> (SDA/SCL), installa la libreria Adafruit, esegui <code>meteo_bme280_sqlite.py</code> ogni 5 minuti: misure in <strong>SQLite</strong>, riepilogo con <code>--resume</code>, export <code>--csv</code>. Modulo: <a href="/go/az-it-601322bd1b/" rel="sponsored nofollow noopener">BME280 su Amazon.it</a>.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/raspberry-pi-station-meteo-bme280-historique.webp" alt="Stazione meteo BME280 su Raspberry Pi" width="960" height="540" loading="eager" decoding="async" /></figure>
</section>


<p>Il <strong>BME280</strong> misura temperatura, umidità e pressione. Con un Raspberry Pi conservi uno <strong>storico locale</strong> in SQLite: minimi/massimi giornalieri ed export CSV. Una pressione in rapida discesa spesso anticipa maltempo.</p>

<h2 id="obiettivo">Obiettivo</h2>
<ul>
<li>Misura ogni 5 minuti in <code>~/meteo.db</code></li>
<li>Riepilogo giornaliero con <code>--resume</code></li>
<li>Export <code>--csv</code></li>
</ul>

<table>
<thead><tr><th scope="col">Criterio</th><th scope="col">Dettaglio</th></tr></thead>
<tbody>
<tr><td>Durata</td><td>~1 ora (prima volta)</td></tr>
<tr><td>Livello</td><td>Principiante / medio</td></tr>
<tr><td>Hardware</td><td>Pi 4 o 5, modulo BME280, cavetti Dupont</td></tr>
</tbody>
</table>

<h2 id="cablaggio">Cablaggio (3,3 V)</h2>
<div class="tableau empile">
<table>
<thead><tr><th scope="col">BME280</th><th scope="col">Pi</th></tr></thead><tbody>
<tr><td data-label="BME280"><span class="td-val">VIN</span></td><td data-label="Pi"><span class="td-val">Pin 1 (3V3)</span></td></tr>
<tr><td data-label="BME280"><span class="td-val">GND</span></td><td data-label="Pi"><span class="td-val">Pin 6 (GND)</span></td></tr>
<tr><td data-label="BME280"><span class="td-val">SDA</span></td><td data-label="Pi"><span class="td-val">Pin 3 (GPIO2)</span></td></tr>
<tr><td data-label="BME280"><span class="td-val">SCL</span></td><td data-label="Pi"><span class="td-val">Pin 5 (GPIO3)</span></td></tr>
</tbody></table>
</div>

<p>Abilita I2C, poi <code>i2cdetect -y 1</code> → indirizzo <strong>0x76</strong> o <strong>0x77</strong>. Non confondere con BMP280 (senza umidità).</p>

<h2 id="software">Software</h2>
<pre><code>pip install adafruit-circuitpython-bme280</code></pre>
<p>Script: <a href="/code/raspberry-pi/meteo_bme280_sqlite.py">meteo_bme280_sqlite.py</a></p>
<pre><code>ALTITUDE_M=200 python meteo_bme280_sqlite.py
python meteo_bme280_sqlite.py --resume
python meteo_bme280_sqlite.py --csv &gt; meteo.csv</code></pre>
<p><code>ALTITUDE_M</code> corregge la pressione al livello del mare (come nei bollettini).</p>

<h2 id="systemd">Servizio systemd (opzionale)</h2>
<p>Unità <code>station-meteo.service</code> con <code>Environment=ALTITUDE_M=...</code> e <code>BME280_ADDR=0x76</code> se serve.</p>

<h2 id="problemi">Risoluzione problemi</h2>
<table>
<thead><tr><th scope="col">Problema</th><th scope="col">Causa</th><th scope="col">Azione</th></tr></thead>
<tbody>
<tr><td>Nessun dispositivo I2C</td><td>I2C disattivato</td><td><code>raspi-config</code> → Interface Options → I2C</td></tr>
<tr><td>Indirizzo sbagliato</td><td>Salto ADDR</td><td>Prova 0x76 e 0x77 nel codice</td></tr>
<tr><td>Letture assurde</td><td>Alimentazione 5 V</td><td>Solo 3,3 V sul VIN</td></tr>
</tbody>
</table>

<p>Alternative: <a href="/it/domotica/esp32-esphome-sensore-temperatura/">ESP32 + ESPHome</a>, <a href="/it/domotica/raspberry-pi-co2-scd41-home-assistant/">CO₂ SCD41</a>. Indice: <a href="/it/domotica/">guide domotica</a>.</p>

<h2 id="acquisto">Acquisto</h2>
<p><a href="/go/az-it-601322bd1b/" rel="sponsored nofollow noopener">Modulo BME280 — Amazon.it</a> (prezzo del giorno).</p>

## Domande frequenti

### BME280 o BMP280?

Solo il BME280 misura l'umidità; non usare BMP280 con questo script.

### Quale indirizzo I2C?

Di solito 0x76 o 0x77 — verifica con i2cdetect.

### Serve internet?

No per lo storico locale; SQLite e CSV restano sul Pi.

<h2 id="conclusione">Conclusione</h2>
<aside class="article-callout" role="note">
<p><strong>In breve</strong></p>
<p>Hai una mini stazione locale senza abbonamento cloud: cablaggio 3,3 V, script Python, cron o systemd. Estendi con MQTT o Home Assistant quando sei pronto.</p>
</aside>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Leggi anche</h2>
<div class="ac-grid">
<a href="/it/domotica/esp32-esphome-sensore-temperatura/"><img src="/images/blog-thumbnails/glossaire-domotique.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>ESP32 + ESPHome</h3></a>
<a href="/it/domotica/glossario-domotica/"><img src="/images/blog-thumbnails/glossaire-domotique.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Glossario domotica</h3></a>
<a href="/it/marchio-raspberry-pi/"><img src="/images/blog-thumbnails/raspberry-pi-3-vs-4-vs-5-comparatif-2026.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Raspberry Pi</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Resta sul tema</h3><p>Sensori, Raspberry Pi e domotica su Robot Éducatif.</p></aside>
