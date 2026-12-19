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


Alcuni link sono affiliati (`/go/`). Prezzi verificati il 19 dicembre 2026.

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="cat-answer">La risposta in 30 secondi</h2>
<p>Il <strong>17 giugno 2026</strong> la CSA ha pubblicato <strong>Matter 1.6</strong>: <strong>commissioning NFC</strong> più rapido, <strong>multi-admin</strong> più solido tra Home Assistant, Apple Home e Google Home, e cluster energia più ricchi. Aggiornate <strong>Home Assistant 2026.10+</strong>, tenete un <strong>dongle Zigbee USB</strong> per i sensori e comprate Matter solo quando la scheda prodotto indica 1.6 e controllo locale.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/home-assistant-raspberry-pi-5-installation.webp" alt="Hub Home Assistant per Matter e Zigbee" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>



Il <strong>17 giugno 2026</strong> la Connectivity Standards Alliance ha rilasciato <strong>Matter 1.6</strong>. Se puntate a una [casa connessa locale](/it/domotica/come-iniziare/) senza account cloud obbligatori, questi cambiamenti contano quando commissionate nuovi dispositivi e quando più ecosistemi devono condividere la stessa presa o lo stesso sensore.

## Cosa cambia con Matter 1.6

### Commissioning NFC (Tap-to-Pair)

Matter 1.6 permette l’accoppiamento avvicinando un <strong>tag NFC</strong> sul prodotto invece di inquadrare un QR minuscolo dietro un interruttore o una lampada a soffitto. A volte si può preconfigurare un dispositivo <strong>spento</strong> e completare il commissioning quando torna la corrente.

### Multi-admin potenziato (multi-fabric)

La condivisione <strong>multi-fabric</strong> mantiene <strong>Apple Home</strong>, <strong>Google Home</strong>, <strong>Alexa</strong> e <strong>Home Assistant</strong> sullo stesso dispositivo Matter senza cancellare le automazioni ogni volta che aggiungete un ecosistema — se il produttore ha implementato correttamente la 1.6.

### HVAC, energia e nuove classi di dispositivo

Termostati e apparecchi energia espongono segnali <strong>time-of-use</strong> e <strong>load-shed</strong> in modo più standard. I cluster telecamera e serratura sono maturati nelle anteprime 1.6: leggete sempre la scheda tecnica dello SKU prima del checkout.

## Border router Thread e coordinatori

<div class="tableau empile">
<table>
<thead><tr><th scope="col">Hardware</th><th scope="col">Ruolo</th><th scope="col">Note</th></tr></thead>
<tbody>
<tr><td>Home Assistant Connect ZBT-2</td><td>Thread + Zigbee su HA</td><td>Scelta predefinita quando HA è il cervello</td></tr>
<tr><td>Apple TV 4K (3ª gen)</td><td>Border router Thread</td><td>Forte in case Apple</td></tr>
<tr><td>HomePod mini</td><td>Border router Thread</td><td>Stessa rete dei dispositivi finali Thread</td></tr>
<tr><td>SONOFF ZBDongle-E</td><td>Coordinatore Zigbee USB</td><td>Mantiene i sensori legacy su ZHA o Zigbee2MQTT</td></tr>
</tbody>
</table>
</div>

## Impatto su Home Assistant

Installate <strong>Home Assistant 2026.10</strong> (7 ottobre 2026) o più recente per le correzioni Matter legate alla 1.6: commissioning più stabile, entità batteria migliori e percorsi Reolink/Tuya migliorati (vedi le nostre [note di rilascio 2026.10](/it/domotica/home-assistant-2026-10-matter-reolink-tuya-batterie/)). Matter <strong>non</strong> sostituisce l’intera flotta di sensori Zigbee — tenete a portata la [guida al dongle Zigbee](/it/domotica/miglior-chiavetta-zigbee-home-assistant/).

## Prima di acquistare: checklist

1. La scheda indica <strong>Matter over Thread</strong> o Wi‑Fi, e supporto <strong>Matter 1.6</strong>?
2. Avete già un <strong>border router Thread</strong> sulla stessa LAN?
3. Home Assistant comanda il dispositivo <strong>in locale</strong>, non solo tramite un bridge cloud?

## Tre prodotti che proponiamo per iniziare in locale

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title">Tre scelte per avviare Matter in locale</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Home Assistant</b></div>
<div><h3 class="pname">Home Assistant Green</h3></div>
<div class="cmp-body">
<a href="/go/az-it-66f15db8e8/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/home-assistant-green.webp" alt="Hub Home Assistant Green" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Hub locale pronto all’uso</li><li>Controller Matter integrato</li><li>Allineato alle nostre guide d’installazione</li></ul></div>
</div>
<div class="cmp-foot"><span class="price"><b>Vedi scheda</b></span><span class="when">Verificato il 19/12/2026</span><a class="cta v" href="/go/az-it-66f15db8e8/" rel="sponsored nofollow noopener" target="_blank">Amazon.it</a></div>
</article><article class="cmp-c v">
<div class="brand"><b>SONOFF</b></div>
<div><h3 class="pname">ZBDongle-E</h3></div>
<div class="cmp-body">
<a href="/go/az-it-6673efde6d/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/sonoff-zbdongle-e.webp" alt="SONOFF ZBDongle-E" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>ZHA e Zigbee2MQTT</li><li>Mantiene i sensori Zigbee</li><li>USB su Pi o Green</li></ul></div>
</div>
<div class="cmp-foot"><span class="price"><b>≈ 18–25 €</b></span><span class="when">Verificato il 19/12/2026</span><a class="cta v" href="/go/az-it-6673efde6d/" rel="sponsored nofollow noopener" target="_blank">Amazon.it</a></div>
</article><article class="cmp-c v">
<div class="brand"><b>Tapo</b></div>
<div><h3 class="pname">P110M presa Matter</h3></div>
<div class="cmp-body">
<a href="/go/az-it-6673efde6d/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/tapo-p110.webp" alt="Presa smart Tapo P110M Matter" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Matter e misura consumi</li><li>Ottimo primo test di commissioning</li><li>Convive con la mesh Zigbee</li></ul></div>
</div>
<div class="cmp-foot"><span class="price"><b>≈ 22–28 €</b></span><span class="when">Verificato il 19/12/2026</span><a class="cta v" href="/go/az-it-6673efde6d/" rel="sponsored nofollow noopener" target="_blank">Amazon.it</a></div>
</article></div></div>
</section>

## Contesto protocolli nel 2027

Leggete [Matter, Thread e Zigbee nel 2027](/it/domotica/matter-thread-zigbee-wifi-quale-protocollo-2027/) prima di smontare hardware che funziona. NFC e multi-admin riducono l’attrito; non cancellano il valore di una rete Zigbee stabile che già possedete.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Conclusione</h2>
<p>Aggiornate <strong>Home Assistant</strong>, aggiungete un <strong>border router Thread</strong> se comprate Matter over Thread e tenete un <a href="/go/az-it-6673efde6d/" rel="sponsored nofollow noopener">dongle Zigbee</a> per i sensori. Commissionate una presa Matter in locale prima di espandere — il percorso completo è nell’<a href="/it/domotica/">hub domotica</a>.</p>
</section>

<section class="gt-faq">
<h2 id="gt-faq-title">Domande frequenti</h2>
<details class="gt-fold gt-fold--faq"><summary>Serve Matter 1.6 per usare Home Assistant?</summary><p>No — i dispositivi Zigbee e Wi‑Fi esistenti continuano a funzionare. Matter 1.6 semplifica soprattutto commissioning e condivisione multi-admin per il nuovo hardware Matter.</p></details>
<details class="gt-fold gt-fold--faq"><summary>L’accoppiamento NFC è obbligatorio?</summary><p>No, è facoltativo. I QR restano validi; l’NFC accelera l’accoppiamento quando il prodotto espone un tag.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Quale versione di Home Assistant supporta le correzioni Matter 1.6?</summary><p>Home Assistant 2026.10 (7 ottobre 2026) e successive — tenete il core aggiornato prima di comprare nuovi SKU Matter.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Posso mescolare Thread e Zigbee sullo stesso hub Pi?</summary><p>Sì: Matter/Thread via border router o Connect ZBT-2, sensori Zigbee su dongle USB coordinatore.</p></details>
</section>