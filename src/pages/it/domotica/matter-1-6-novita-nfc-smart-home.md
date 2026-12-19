---
layout: ../../../layouts/ItPost.astro
title: "Matter 1.6 (17 giugno 2026): NFC, multi-admin e smart home"
description: "Matter 1.6 del 17 giugno 2026: commissioning NFC, multi-admin, nuove categorie. Impatto su Home Assistant e checklist d'acquisto in Italia."
updated: "19 dicembre 2026"
heroImage: "/images/illustrations/home-assistant-raspberry-pi-5-installation.webp"
faqSchema:
  - question: "Serve Matter 1.6 per Home Assistant?"
    answer: "No — Zigbee e Wi‑Fi esistenti restano validi."
  - question: "L'NFC è obbligatorio?"
    answer: "No — i QR restano; l'NFC accelera l'accoppiamento."
  - question: "Quale versione di Home Assistant?"
    answer: "2026.10 o successiva (7 ottobre 2026)."
  - question: "Thread e Zigbee insieme?"
    answer: "Sì — border router per Matter e dongle USB per i sensori Zigbee."
---


Alcuni link sono affiliati (`/go/`). Prezzi verificati il 19 dicembre 2026 — controllate annuncio e spedizione il giorno dell’acquisto.

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="cat-answer">La risposta in 30 secondi</h2>
<p>Il <strong>17 giugno 2026</strong> la CSA ha pubblicato <strong>Matter 1.6</strong>: <strong>commissioning NFC</strong> più rapido, <strong>multi-admin</strong> più solido tra Home Assistant, Apple Home e Google Home, cluster energia più ricchi. Aggiornate a <strong>Home Assistant 2026.10+</strong>, tenete una <strong>chiavetta Zigbee USB</strong> per i sensori e comprate Matter solo se lo SKU indica 1.6 e controllo locale.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/home-assistant-raspberry-pi-5-installation.webp" alt="Hub Home Assistant per Matter e Zigbee" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

Il **17 giugno 2026** la Connectivity Standards Alliance ha rilasciato **Matter 1.6**. Se puntate a una [domotica locale](/it/domotica/come-iniziare/) senza account cloud obbligatori, queste novità contano quando associate nuovi dispositivi e quando più ecosistemi devono condividere la stessa presa o lo stesso sensore.

## Cosa cambia con Matter 1.6

### Commissioning NFC (Tap-to-Pair)

Matter 1.6 consente l’accoppiamento toccando un **tag NFC** sul prodotto invece di inquadrare un QR minuscolo dietro un interruttore o una lampada. A volte potete preconfigurare il dispositivo **senza tensione**, poi completare il commissioning quando la rete è attiva.

### Multi-admin potenziato (multi-fabric)

La condivisione **multi-fabric** mantiene **Apple Home**, **Google Home**, **Alexa** e **Home Assistant** sullo stesso dispositivo Matter senza cancellare le automazioni ogni volta che aggiungete un ecosistema — se il produttore ha implementato bene la 1.6.

### HVAC, energia e nuove classi dispositivo

Termostati e dispositivi energia espongono segnali **time-of-use** e **load-shed** in modo più standard. Cluster telecamere e serrature maturati nelle anteprime 1.6 — leggete sempre la scheda SKU esatta prima dell’acquisto.

## Border router Thread e coordinatori

<div class="tableau empile">
<table>
<thead><tr><th scope="col">Hardware</th><th scope="col">Ruolo</th><th scope="col">Note</th></tr></thead>
<tbody>
<tr><td>Home Assistant Connect ZBT-2</td><td>Thread + Zigbee su HA</td><td>Scelta predefinita se HA è il cervello</td></tr>
<tr><td>Apple TV 4K (3ª gen.)</td><td>Border router Thread</td><td>Forte in casa Apple</td></tr>
<tr><td>HomePod mini</td><td>Border router Thread</td><td>Stessa rete dei dispositivi Thread finali</td></tr>
<tr><td>SONOFF ZBDongle-E</td><td>Coordinatore Zigbee USB</td><td>Tiene i sensori legacy su ZHA o Zigbee2MQTT</td></tr>
</tbody>
</table>
</div>

## Impatto su Home Assistant

Installate **Home Assistant 2026.10** (7 ottobre 2026) o più recente per le correzioni Matter legate alla 1.6: commissioning più stabile, entità batteria migliori, percorsi Reolink/Tuya (vedi [note 2026.10](/it/domotica/home-assistant-2026-10-matter-reolink-tuya-batterie/)). Matter **non** sostituisce l’intera rete sensori Zigbee — tenete a portata la [guida chiavetta Zigbee](/it/domotica/miglior-chiavetta-zigbee-home-assistant/).

## Prima dell’acquisto: checklist

1. L’annuncio indica **Matter su Thread** o Wi‑Fi e supporto **Matter 1.6**?
2. Avete già un **border router Thread** sulla stessa LAN?
3. Home Assistant controlla il dispositivo in **locale**, non solo tramite bridge cloud?

## Hardware che citiamo nelle guide

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title">Tre prodotti per iniziare Matter in locale</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Home Assistant</b></div>
<div><h3 class="pname">Home Assistant Green</h3></div>
<div class="cmp-body">
<a href="/go/az-it-66f15db8e8/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/home-assistant-green.webp" alt="Hub Home Assistant Green" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Hub locale pronto</li><li>Controller Matter integrato</li><li>Allineato alle nostre installazioni</li></ul></div>
</div>
<div class="cmp-foot"><span class="price"><b>Vedi annuncio</b></span><span class="when">Rilevato il 19/12/2026</span><a class="cta v" href="/go/az-it-66f15db8e8/" rel="sponsored nofollow noopener" target="_blank">Amazon.it</a></div>
</article><article class="cmp-c v">
<div class="brand"><b>SONOFF</b></div>
<div><h3 class="pname">ZBDongle-E</h3></div>
<div class="cmp-body">
<a href="/go/az-it-6673efde6d/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/sonoff-zbdongle-e.webp" alt="SONOFF ZBDongle-E" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>ZHA e Zigbee2MQTT</li><li>Mantiene sensori Zigbee</li><li>USB su Pi o Green</li></ul></div>
</div>
<div class="cmp-foot"><span class="price"><b>≈ 35 €</b></span><span class="when">Rilevato il 19/12/2026</span><a class="cta v" href="/go/az-it-6673efde6d/" rel="sponsored nofollow noopener" target="_blank">Amazon.it</a></div>
</article><article class="cmp-c v">
<div class="brand"><b>Tapo</b></div>
<div><h3 class="pname">Presa P110M Matter</h3></div>
<div class="cmp-body">
<a href="/go/az-it-6673efde6d/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/tapo-p110.webp" alt="Presa smart Tapo P110M" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Matter + misura consumi</li><li>Buon primo test di commissioning</li><li>Accanto a mesh Zigbee esistente</li></ul></div>
</div>
<div class="cmp-foot"><span class="price"><b>≈ 25 €</b></span><span class="when">Rilevato il 19/12/2026</span><a class="cta v" href="/go/az-it-6673efde6d/" rel="sponsored nofollow noopener" target="_blank">Amazon.it</a></div>
</article></div></div>
</section>

## Contesto protocolli per il 2027

Leggete [Matter, Thread e Zigbee nel 2027](/it/domotica/matter-thread-zigbee-wifi-quale-protocollo-2027/) prima di smontare hardware che funziona. NFC e multi-admin riducono attrito; non cancellano il valore di una rete Zigbee stabile che già possedete.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Conclusione</h2>
<p>Aggiornate <strong>Home Assistant</strong>, aggiungete un <strong>border router Thread</strong> se comprate Matter su Thread e tenete una <a href="/go/az-it-6673efde6d/" rel="sponsored nofollow noopener">chiavetta Zigbee</a> per i sensori. Commissionate una presa Matter in locale prima di espandere — hub completo nella <a href="/it/domotica/">sezione domotica</a>.</p>
</section>

<section class="gt-faq">
<h2 id="gt-faq-title">Domande frequenti</h2>
<details class="gt-fold gt-fold--faq"><summary>Serve Matter 1.6 per usare Home Assistant?</summary><p>No — Zigbee e Wi‑Fi esistenti continuano a funzionare. La 1.6 semplifica soprattutto commissioning e multi-admin su nuovo hardware Matter.</p></details>
<details class="gt-fold gt-fold--faq"><summary>L’accoppiamento NFC è obbligatorio?</summary><p>No, è opzionale. I QR restano validi; l’NFC accelera quando il prodotto espone un tag.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Quale versione di Home Assistant per le correzioni Matter 1.6?</summary><p>Home Assistant 2026.10 (7 ottobre 2026) e successivi — aggiornate il core prima di nuovi SKU Matter.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Posso mescolare Thread e Zigbee sulla stessa Pi?</summary><p>Sì: Matter/Thread via border router o Connect ZBT-2 e sensori Zigbee su chiavetta USB coordinatore.</p></details>
</section>