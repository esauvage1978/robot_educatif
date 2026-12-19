---
layout: ../../../layouts/ItPost.astro
title: "Miglior chiavetta Zigbee per Home Assistant (2026): confronto"
description: "SONOFF ZBDongle-E, Home Assistant Connect ZBT-2, SONOFF Dongle Lite MG21 o ConBee II? Chip, supporto Thread e compatibilità con ZHA e Zigbee2MQTT a confronto."
heroImage: "/images/products/sonoff-zbdongle-e.webp"
updated: "19 dicembre 2026"
schemaUpdated: "2026-11-17"
faqSchema:
  - question: "Quale chiavetta Zigbee per Home Assistant?"
    answer: "Per la maggioranza SONOFF ZBDongle-E. Per Thread e supporto ufficiale, Home Assistant Connect ZBT-2."
  - question: "ZHA o Zigbee2MQTT?"
    answer: "ZHA è integrato in Home Assistant. Zigbee2MQTT offre più dettaglio ma serve un broker MQTT."
  - question: "Perché una prolunga USB?"
    answer: "Allontana la chiavetta dal PC e dalle porte USB 3 che interferiscono sui 2,4 GHz."
---

Per comandare dispositivi Zigbee da **Home Assistant** serve un **coordinatore Zigbee**: una chiavetta USB con un chip radio. Lo Zigbee trasmette **a 2,4 GHz in tutto il mondo**, quindi le stesse chiavette funzionano anche in Italia; cambiano solo i rivenditori e le scorte. La tabella riporta chip e funzioni secondo le pagine dei produttori; non abbiamo misurato la portata, per questo non indichiamo valori di copertura.

<p><strong>Link affiliati (Amazon.it):</strong> <a href="/go/az-it-93c0ac1f3b/" rel="sponsored nofollow noopener">SONOFF ZBDongle-E</a> · <a href="/go/az-it-7bcbd19e64/" rel="sponsored nofollow noopener">Home Assistant Connect ZBT-2</a> · <a href="/go/az-it-2207682efa/" rel="sponsored nofollow noopener">SONOFF Dongle Lite MG21</a>.</p>

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="risposta-in-30-secondi">La risposta in 30 secondi</h2>
<p>Per la maggioranza: <strong>SONOFF ZBDongle-E</strong>. <strong>ZBT-2</strong> se vuoi Thread e supporto Nabu Casa.</p>
</div>
<figure class="gt-answer__media"><img src="/images/products/sonoff-zbdongle-e.webp" alt="SONOFF ZBDongle-E" width="1200" height="800" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="cosa-verificare">Cosa verificare prima dell'acquisto</h2>
<div class="gt-points__grid">
<div class="gt-point"><h3>ZHA o MQTT</h3><p><strong>ZHA</strong> integrato; <strong>Zigbee2MQTT</strong> con broker MQTT e lista dispositivi ampia.</p></div>
<div class="gt-point"><h3>Prolunga USB</h3><p>~1 m dal PC e dalle porte USB 3 per meno interferenze a 2,4 GHz.</p></div>
<div class="gt-point"><h3>Mesh Zigbee</h3><p>Prese Zigbee sulla rete elettrica come ripetitori.</p></div>
</div>
</section>

<div class="article-toc" role="navigation" aria-label="TOC">
<p class="article-toc-title">Contenuto</p><ul><li><a href="#tabella">Tabella</a></li><li><a href="#faq">Domande frequenti</a></li></ul>
</div>

## 1. Tabella di confronto

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Modello</th>
<th scope="col">Chip</th>
<th scope="col">Antenna</th>
<th scope="col">Thread / Matter</th>
<th scope="col">ZHA</th>
<th scope="col">Zigbee2MQTT</th>
<th scope="col">Ideale per</th>
</tr></thead><tbody>
<tr>
<td data-label="Modello"><span class="td-val"><strong>SONOFF ZBDongle-E</strong></span></td>
<td data-label="Chip"><span class="td-val">Silicon Labs EFR32MG21</span></td>
<td data-label="Antenna"><span class="td-val">esterna</span></td>
<td data-label="Thread / Matter"><span class="td-val">non di serie (firmware Zigbee)</span></td>
<td data-label="ZHA"><span class="td-val">sì</span></td>
<td data-label="Zigbee2MQTT"><span class="td-val">sì</span></td>
<td data-label="Ideale per"><span class="td-val">la maggior parte degli utenti: ben documentata</span></td>
</tr>
<tr>
<td data-label="Modello"><span class="td-val"><strong>Home Assistant Connect ZBT-2</strong></span></td>
<td data-label="Chip"><span class="td-val">Silicon Labs MG24</span></td>
<td data-label="Antenna"><span class="td-val">interna, in un case ottimizzato</span></td>
<td data-label="Thread / Matter"><span class="td-val">sì (firmware Thread selezionabile)</span></td>
<td data-label="ZHA"><span class="td-val">sì</span></td>
<td data-label="Zigbee2MQTT"><span class="td-val">sì</span></td>
<td data-label="Ideale per"><span class="td-val">supporto ufficiale Nabu Casa, pronta per Thread</span></td>
</tr>
<tr>
<td data-label="Modello"><span class="td-val"><strong>SONOFF Dongle Lite MG21</strong></span></td>
<td data-label="Chip"><span class="td-val">Silicon Labs EFR32MG21</span></td>
<td data-label="Antenna"><span class="td-val">interna</span></td>
<td data-label="Thread / Matter"><span class="td-val">non di serie</span></td>
<td data-label="ZHA"><span class="td-val">sì</span></td>
<td data-label="Zigbee2MQTT"><span class="td-val">sì</span></td>
<td data-label="Ideale per"><span class="td-val">budget minimo, appartamenti piccoli</span></td>
</tr>
<tr>
<td data-label="Modello"><span class="td-val"><strong>ConBee II</strong> (dresden elektronik)</span></td>
<td data-label="Chip"><span class="td-val">firmware deCONZ</span></td>
<td data-label="Antenna"><span class="td-val">interna</span></td>
<td data-label="Thread / Matter"><span class="td-val">no</span></td>
<td data-label="ZHA"><span class="td-val">sì</span></td>
<td data-label="Zigbee2MQTT"><span class="td-val">sì</span></td>
<td data-label="Ideale per"><span class="td-val">chi usa già deCONZ / Phoscon</span></td>
</tr>
</tbody>
</table>
</div>

<div class="rx rxm-prods"><div class="cmp rx-picks rxm-n2">
<article class="cmp-c v">
<div class="brand"><b>SONOFF</b> · ZBDongle-E</div>
<div><h3 class="pname">ZBDongle-E</h3></div>
<div class="cmp-body">
<img src="/images/products/sonoff-zbdongle-e.webp" alt="SONOFF ZBDongle-E" width="300" height="300" loading="lazy" decoding="async" data-nozoom>
</div>
<div class="cmp-foot"><a class="cta v" href="/go/az-it-93c0ac1f3b/" data-go="amazon" target="_blank" rel="sponsored nofollow noopener"><span>Vedi offerta</span></a></div>
<p class="when rx-affl">link affiliato</p>
</article>
<article class="cmp-c">
<div class="brand"><b>SONOFF</b> · Lite</div>
<div><h3 class="pname">Dongle Lite MG21</h3></div>
<div class="cmp-body">
<img src="/images/products/sonoff-dongle-lite-mg21.webp" alt="SONOFF Dongle Lite" width="300" height="300" loading="lazy" decoding="async" data-nozoom>
</div>
<div class="cmp-foot"><a class="cta v" href="/go/az-it-2207682efa/" data-go="amazon" target="_blank" rel="sponsored nofollow noopener"><span>Vedi offerta</span></a></div>
<p class="when rx-affl">link affiliato</p>
</article>
</div></div>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<div class="rx"><div class="cmp rx-one">
<article class="cmp-c v">
<div class="brand"><b>SONOFF</b> · ZBDongle-E</div>
<div><span class="pname">ZBDongle-E per la maggior parte</span></div>
<div class="cmp-body">
<a href="/go/az-it-93c0ac1f3b/" target="_blank" rel="sponsored nofollow noopener"><img src="/images/products/sonoff-zbdongle-e.webp" alt="ZBDongle-E" width="300" height="300" loading="lazy" decoding="async" data-nozoom></a>
</div>
<div class="cmp-foot"><a class="cta v" href="/go/az-it-93c0ac1f3b/" data-go="amazon" target="_blank" rel="sponsored nofollow noopener"><span>ZBDongle-E su Amazon.it</span></a></div>
<p class="when rx-affl">link affiliato</p>
</article>
</div></div>
</section>

Pagine ufficiali: [SONOFF ZBDongle-E](https://sonoff.tech/products/sonoff-zigbee-3-0-usb-dongle-plus-zbdongle-e), [Home Assistant Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/), [ConBee II](https://phoscon.de/en/conbee2). I prezzi cambiano spesso: verificate il prezzo presso il rivenditore.

## 2. ZHA o Zigbee2MQTT?

- **ZHA** è integrato in Home Assistant: la strada più semplice per iniziare.
- **Zigbee2MQTT** supporta un elenco di dispositivi molto ampio e mostra più dettagli, ma richiede l'add-on di un broker MQTT.

Tutte e quattro le chiavette qui sopra funzionano con entrambi.

## 3. Consigli di installazione

1. Usate una **prolunga USB** (circa 1 m) per allontanare la chiavetta dal computer e dalle porte USB 3, che disturbano i 2,4 GHz.
2. Separate i canali Zigbee e Wi-Fi (per esempio canale Zigbee 15, 20 o 25).
3. Aggiungete presto **dispositivi Zigbee alimentati da rete** (prese): fanno da ripetitori e rafforzano la rete mesh.

## 4. Dove comprare?

L'hardware SONOFF e Home Assistant è venduto da rivenditori ufficiali e dai grandi marketplace online anche in Italia. Prima di ordinare controllate la disponibilità sulle pagine ufficiali qui sopra.

Cercate una centralina? Vedete [Home Assistant Green vs Raspberry Pi 5](/it/domotica/home-assistant-green-vs-raspberry-pi-5/).

<h2 id="faq">Domande frequenti</h2>

### Qual è la miglior chiavetta Zigbee per Home Assistant?
Per la maggioranza **SONOFF ZBDongle-E**. Per Thread e supporto Nabu Casa, **ZBT-2**.

### ZHA o Zigbee2MQTT?
**ZHA** integrato per iniziare. **Zigbee2MQTT** se serve più dettaglio sui dispositivi.

[Tutte le guide alla domotica](/it/domotica/)
