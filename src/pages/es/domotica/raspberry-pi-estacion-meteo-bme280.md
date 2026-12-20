---
layout: ../../../layouts/EsPost.astro
title: "Estación meteorológica Raspberry Pi con BME280 e historial SQLite: tutorial"
description: "BME280 en Raspberry Pi 4/5: cableado I2C, Python, SQLite, resumen diario y export CSV — tutorial con FAQ y enlace /go/ Amazon.es."
updated: "24 de octubre de 2026"
schemaUpdated: "2026-10-24"
heroImage: "/images/illustrations/raspberry-pi-station-meteo-bme280-historique.webp"
faqSchema:
  - question: "¿BME280 o BMP280?"
    answer: "Solo el BME280 mide humedad; el BMP280 no sirve con este script."
  - question: "¿Qué dirección I2C?"
    answer: "A menudo 0x76 u 0x77: comprueba con i2cdetect -y 1."
  - question: "¿Hace falta internet?"
    answer: "No para registrar en local; SQLite y CSV quedan en el Pi."
---

<p>Algunos enlaces son de afiliación Amazon.es (<code>/go/</code>). Comprueba el precio el día de la compra.</p>

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="respuesta-30-segundos">La respuesta en 30 segundos</h2>
<p>Conecta un <strong>BME280</strong> al Raspberry Pi en <strong>3,3 V I2C</strong> (SDA/SCL), instala la librería Adafruit y ejecuta <code>meteo_bme280_sqlite.py</code> cada 5 minutos: mediciones en <strong>SQLite</strong>, resumen con <code>--resume</code>, export <code>--csv</code>. Módulo: <a href="/go/az-es-28d1845f8b/" rel="sponsored nofollow noopener">BME280 en Amazon.es</a>.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/raspberry-pi-station-meteo-bme280-historique.webp" alt="Estación meteo BME280 con Raspberry Pi" width="960" height="540" loading="eager" decoding="async" /></figure>
</section>


<p>El <strong>BME280</strong> mide temperatura, humedad y presión. Con un Raspberry Pi guardas <strong>historial local</strong> en SQLite: mínimos/máximos diarios y export CSV. Presión en caída rápida suele anticipar mal tiempo.</p>

<h2 id="objetivo">Objetivo</h2>
<ul>
<li>Medida cada 5 min en <code>~/meteo.db</code></li>
<li>Resumen diario con <code>--resume</code></li>
<li>Export <code>--csv</code></li>
</ul>

<table>
<thead><tr><th scope="col">Criterio</th><th scope="col">Detalle</th></tr></thead>
<tbody>
<tr><td>Duración</td><td>~1 h (primera vez)</td></tr>
<tr><td>Nivel</td><td>Principiante / medio</td></tr>
<tr><td>Material</td><td>Pi 4 o 5, módulo BME280, cables Dupont</td></tr>
</tbody>
</table>

<h2 id="cableado">Cableado (3,3 V)</h2>
<div class="tableau empile">
<table>
<thead><tr><th scope="col">BME280</th><th scope="col">Pi</th></tr></thead><tbody>
<tr><td data-label="BME280"><span class="td-val">VIN</span></td><td data-label="Pi"><span class="td-val">Pin 1 (3V3)</span></td></tr>
<tr><td data-label="BME280"><span class="td-val">GND</span></td><td data-label="Pi"><span class="td-val">Pin 6 (GND)</span></td></tr>
<tr><td data-label="BME280"><span class="td-val">SDA</span></td><td data-label="Pi"><span class="td-val">Pin 3 (GPIO2)</span></td></tr>
<tr><td data-label="BME280"><span class="td-val">SCL</span></td><td data-label="Pi"><span class="td-val">Pin 5 (GPIO3)</span></td></tr>
</tbody></table>
</div>

<p>Activa I2C y ejecuta <code>i2cdetect -y 1</code> → dirección <strong>0x76</strong> u <strong>0x77</strong>. No confundir con BMP280 (sin humedad).</p>

<h2 id="software">Software</h2>
<pre><code>pip install adafruit-circuitpython-bme280</code></pre>
<p>Descarga: <a href="/code/raspberry-pi/meteo_bme280_sqlite.py">meteo_bme280_sqlite.py</a></p>
<pre><code>ALTITUDE_M=650 python meteo_bme280_sqlite.py
python meteo_bme280_sqlite.py --resume
python meteo_bme280_sqlite.py --csv &gt; meteo.csv</code></pre>
<p><code>ALTITUDE_M</code> corrige presión a nivel del mar como en boletines AEMET.</p>

<h2 id="systemd">Servicio systemd (opcional)</h2>
<p>Unidad <code>station-meteo.service</code> con <code>Environment=ALTITUDE_M=...</code> y <code>BME280_ADDR=0x76</code> si aplica.</p>

<h2 id="problemas">Solución de problemas</h2>
<table>
<thead><tr><th scope="col">Problema</th><th scope="col">Causa</th><th scope="col">Qué hacer</th></tr></thead>
<tbody>
<tr><td>No aparece I2C</td><td>I2C desactivado</td><td><code>raspi-config</code> → Interface Options → I2C</td></tr>
<tr><td>Dirección incorrecta</td><td>Salto ADDR</td><td>Prueba 0x76 y 0x77 en el script</td></tr>
<tr><td>Lecturas absurdas</td><td>5 V en VIN</td><td>Solo 3,3 V</td></tr>
</tbody>
</table>

<p>Alternativas: <a href="/es/domotica/esp32-esphome-sensor-temperatura/">ESP32 + ESPHome</a>, <a href="/es/domotica/raspberry-pi-co2-scd41-home-assistant/">CO₂ SCD41</a>. Índice: <a href="/es/domotica/">guías domótica</a>.</p>

<h2 id="compra">Compra</h2>
<p><a href="/go/az-es-28d1845f8b/" rel="sponsored nofollow noopener">Módulo BME280 — Amazon.es</a> (precio del día).</p>

<aside class="article-callout" role="note">
<p><strong>5 V en VIN = módulo frito</strong></p>
<p>El BME280 va a <strong>3,3 V</strong> en el Pi. Un error de cableado a 5 V da lecturas absurdas o daña el sensor.</p>
</aside>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Preguntas frecuentes</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿BME280 o BMP280?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Solo el <strong>BME280</strong> mide humedad; el BMP280 no sirve con este script.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Qué dirección I2C?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Suele ser <strong>0x76</strong> u <strong>0x77</strong> — confírmalo con <code>i2cdetect -y 1</code>.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Hace falta internet?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No para el historial: SQLite y CSV quedan en el Pi.</p></div></details>
</div>
</section>

<h2 id="conclusion">Conclusión</h2>
<aside class="article-callout" role="note">
<p><strong>En resumen</strong></p>
<p>Tienes una mini estación local sin suscripción en la nube: cableado 3,3 V, script Python, cron o systemd. Amplía con MQTT o Home Assistant cuando quieras.</p>
</aside>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Leer también</h2>
<div class="ac-grid">
<a href="/es/domotica/esp32-esphome-sensor-temperatura/"><img src="/images/blog-thumbnails/glossaire-domotique.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>ESP32 + ESPHome</h3></a>
<a href="/es/domotica/glosario-domotica/"><img src="/images/blog-thumbnails/glossaire-domotique.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Glosario domótica</h3></a>
<a href="/es/marca-raspberry-pi/"><img src="/images/blog-thumbnails/raspberry-pi-3-vs-4-vs-5-comparatif-2026.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Raspberry Pi</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Sigue el tema</h3><p>Sensores, Raspberry Pi y domótica en robot-educatif.info.</p></aside>
