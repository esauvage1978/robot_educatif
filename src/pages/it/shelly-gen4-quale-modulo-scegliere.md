---
layout: ../../layouts/ItPost.astro
title: "Shelly Gen4: quale modulo scegliere per la domotica (1, 1PM, 2PM, i4, 1L)"
description: "Confronto dei moduli Shelly Gen4 da incasso: carico massimo, misura dei consumi, neutro, Wi-Fi, Zigbee e Matter. Dati ufficiali Shelly e consigli per Home Assistant."
updated: "19 dicembre 2026"
schemaUpdated: "2026-11-17"
faqSchema:
  - question: "Quale Shelly Gen4 per una singola luce con neutro in scatola?"
    answer: "Shelly 1 Gen4 per un semplice comando; Shelly 1PM Gen4 se volete anche la misura dei consumi (scaldabagno, lavatrice)."
  - question: "Cosa scegliere senza filo di neutro?"
    answer: "Shelly 1L Gen4 con bypass incluso, massimo 200 W — adatto a molte installazioni più vecchie."
  - question: "Shelly i4 Gen4 serve a comandare un carico?"
    answer: "No: sono solo quattro ingressi per pulsanti o scenari in Home Assistant, senza relè di potenza."
heroImage: "/images/models/shelly-plus-1pm.webp"
---

Alcuni link possono essere di affiliazione (Shelly ufficiale o Amazon.it tramite `/go/`).

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="risposta-in-30-secondi">La risposta in 30 secondi</h2>
<p><strong>Shelly 1PM Gen4</strong> per luce o carico con <strong>misura consumi</strong>; <strong>2PM</strong> per tapparella o due circuiti; <strong>1L</strong> senza <strong>neutro</strong> in scatola.</p>
</div>
<figure class="gt-answer__media"><img src="/images/models/shelly-plus-1pm.webp" alt="Modulo Shelly 1PM" width="1200" height="800" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="controlli-prima">Cosa verificare</h2>
<div class="gt-points__grid">
<div class="gt-point"><h3>Neutro in scatola</h3><p>Senza neutro → <strong>1L Gen4</strong> con bypass LED.</p></div>
<div class="gt-point"><h3>Consumi</h3><p>Scaldabagno o lavatrice → <strong>1PM</strong> o <strong>2PM</strong> con limiti d’ampere del produttore.</p></div>
<div class="gt-point"><h3>Home Assistant</h3><p>Wi‑Fi, Zigbee o Matter — vedi [Green vs Pi 5](/it/domotica/home-assistant-green-vs-raspberry-pi-5/).</p></div>
</div>
</section>
I moduli <strong>Shelly Gen4</strong> si installano dietro un interruttore o una presa esistente e rendono "smart" luci, tapparelle o apparecchi senza cambiare le placche. Tutti i modelli di questa pagina supportano <strong>Wi-Fi, Bluetooth, Zigbee 3.0 e Matter</strong> e funzionano con l'app Shelly, Home Assistant, Google Home, Alexa e SmartThings. Non li abbiamo testati: i dati qui sotto provengono dalla [knowledge base ufficiale Shelly](https://kb.shelly.cloud/knowledge-base/) e dal [negozio Shelly Italia](https://www.shelly.com/it/products/shelly-1-mini-gen4), consultati il 23 ottobre 2026.

<aside class="article-callout" role="note"><p><strong>Sicurezza</strong></p><p>Questi moduli si collegano alla rete a 230 V. L'installazione nella scatola da incasso va affidata a un elettricista qualificato, nel rispetto della norma CEI 64-8.</p></aside>

## 1. Tabella di confronto (dati del produttore)

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col"> </th>
<th scope="col">Shelly 1 Gen4</th>
<th scope="col">Shelly 1PM Gen4</th>
<th scope="col">Shelly 2PM Gen4</th>
<th scope="col">Shelly i4 Gen4</th>
<th scope="col">Shelly 1L Gen4</th>
</tr></thead><tbody>
<tr>
<td><span class="td-val">Uso tipico</span></td>
<td data-label="Shelly 1 Gen4"><span class="td-val">relè a contatto pulito (luci, cancelli, caldaia)</span></td>
<td data-label="Shelly 1PM Gen4"><span class="td-val">relè con misura dei consumi</span></td>
<td data-label="Shelly 2PM Gen4"><span class="td-val">2 canali o tapparella, con misura</span></td>
<td data-label="Shelly i4 Gen4"><span class="td-val">4 ingressi per pulsanti/scenari (nessun relè)</span></td>
<td data-label="Shelly 1L Gen4"><span class="td-val">luci senza neutro</span></td>
</tr>
<tr>
<td><span class="td-val">Corrente / potenza max</span></td>
<td data-label="Shelly 1 Gen4"><span class="td-val">16 A a 240 V~</span></td>
<td data-label="Shelly 1PM Gen4"><span class="td-val">16 A a 240 V~</span></td>
<td data-label="Shelly 2PM Gen4"><span class="td-val">10 A per canale, 16 A totali</span></td>
<td data-label="Shelly i4 Gen4"><span class="td-val">—</span></td>
<td data-label="Shelly 1L Gen4"><span class="td-val">200 W</span></td>
</tr>
<tr>
<td><span class="td-val">Misura dei consumi</span></td>
<td data-label="Shelly 1 Gen4"><span class="td-val">no</span></td>
<td data-label="Shelly 1PM Gen4"><span class="td-val">sì (tensione, corrente)</span></td>
<td data-label="Shelly 2PM Gen4"><span class="td-val">sì</span></td>
<td data-label="Shelly i4 Gen4"><span class="td-val">no</span></td>
<td data-label="Shelly 1L Gen4"><span class="td-val">no</span></td>
</tr>
<tr>
<td><span class="td-val">Neutro necessario</span></td>
<td data-label="Shelly 1 Gen4"><span class="td-val">sì</span></td>
<td data-label="Shelly 1PM Gen4"><span class="td-val">sì</span></td>
<td data-label="Shelly 2PM Gen4"><span class="td-val">sì</span></td>
<td data-label="Shelly i4 Gen4"><span class="td-val">sì</span></td>
<td data-label="Shelly 1L Gen4"><span class="td-val">no (Shelly Bypass incluso, necessario con LED)</span></td>
</tr>
<tr>
<td><span class="td-val">Alimentazione</span></td>
<td data-label="Shelly 1 Gen4"><span class="td-val">110–240 V~, 24–48 V⎓, 12 V⎓</span></td>
<td data-label="Shelly 1PM Gen4"><span class="td-val">110–240 V~, 24–30 V⎓</span></td>
<td data-label="Shelly 2PM Gen4"><span class="td-val">110–240 V~, 24 V⎓</span></td>
<td data-label="Shelly i4 Gen4"><span class="td-val">110–240 V~</span></td>
<td data-label="Shelly 1L Gen4"><span class="td-val">220–240 V~</span></td>
</tr>
<tr>
<td><span class="td-val">Dimensioni (A×L×P)</span></td>
<td data-label="Shelly 1 Gen4"><span class="td-val">37×42×16 mm</span></td>
<td data-label="Shelly 1PM Gen4"><span class="td-val">37×42×16 mm</span></td>
<td data-label="Shelly 2PM Gen4"><span class="td-val">37×42×16 mm</span></td>
<td data-label="Shelly i4 Gen4"><span class="td-val">37×42×15 mm</span></td>
<td data-label="Shelly 1L Gen4"><span class="td-val">41×42×16 mm</span></td>
</tr>
<tr>
<td><span class="td-val">Wi-Fi</span></td>
<td data-label="Shelly 1 Gen4"><span class="td-val">802.11 b/g/n/ax</span></td>
<td data-label="Shelly 1PM Gen4"><span class="td-val">802.11 b/g/n/ax</span></td>
<td data-label="Shelly 2PM Gen4"><span class="td-val">802.11 b/g/n/ax</span></td>
<td data-label="Shelly i4 Gen4"><span class="td-val">802.11 b/g/n/ax</span></td>
<td data-label="Shelly 1L Gen4"><span class="td-val">802.11 b/g/n</span></td>
</tr>
<tr>
<td><span class="td-val">Zigbee 3.0 / Matter</span></td>
<td data-label="Shelly 1 Gen4"><span class="td-val">sì / sì</span></td>
<td data-label="Shelly 1PM Gen4"><span class="td-val">sì / sì</span></td>
<td data-label="Shelly 2PM Gen4"><span class="td-val">sì / sì</span></td>
<td data-label="Shelly i4 Gen4"><span class="td-val">sì / sì</span></td>
<td data-label="Shelly 1L Gen4"><span class="td-val">sì / sì</span></td>
</tr>
</tbody>
</table>
</div>

![Modulo relè Shelly (esempio di famiglia Plus/Gen4)](/images/models/shelly-plus-1pm.webp)

*Illustrazione di un modulo relè Shelly da incasso (famiglia Plus, aspetto simile ai Gen4 nelle scatole).*

## Sommario

1. [Tabella di confronto](#1-tabella-di-confronto-dati-del-produttore)
2. [Quale scegliere](#2-quale-scegliere)
3. [Home Assistant](#3-con-home-assistant)
4. [Dove comprare](#4-dove-comprare)
5. [FAQ](#domande-frequenti)

Fonti: schede KB [Shelly 1 Gen4](https://kb.shelly.cloud/knowledge-base/shelly-1-gen4), [1PM Gen4](https://kb.shelly.cloud/knowledge-base/shelly-1pm-gen4), [2PM Gen4](https://kb.shelly.cloud/knowledge-base/shelly-2pm-gen4), [i4 Gen4](https://kb.shelly.cloud/knowledge-base/shelly-i4-gen4), [1L Gen4](https://kb.shelly.cloud/knowledge-base/shelly-1l-gen4). Protezione a monte richiesta dal produttore: interruttore magnetotermico curva B o C, max 16 A (10 A per il 1L).

<div class="rx rxm-prods"><div class="cmp rx-picks rxm-n2">
<article class="cmp-c v"><div class="brand"><b>Shelly</b> · 1PM Gen4</div><div><h3 class="pname">Relè + misura</h3></div>
<div class="cmp-body"><img src="/images/models/shelly-plus-1pm.webp" alt="Shelly 1PM" width="300" height="300" loading="lazy" decoding="async" data-nozoom></div>
<div class="cmp-foot"><a class="cta v" href="https://www.shelly.com/it/products/shelly-1pm-gen4" target="_blank" rel="noopener noreferrer"><span>Negozio Shelly</span></a></div><p class="when">link ufficiale Shelly</p></article>
<article class="cmp-c"><div class="brand"><b>Shelly</b> · 2PM Gen4</div><div><h3 class="pname">Tapparella / 2 canali</h3></div>
<div class="cmp-body"><img src="/images/models/shelly-plus-2pm.webp" alt="Shelly 2PM" width="300" height="300" loading="lazy" decoding="async" data-nozoom></div>
<div class="cmp-foot"><a class="cta v" href="https://www.shelly.com/it/products/shelly-2pm-gen4" target="_blank" rel="noopener noreferrer"><span>Negozio Shelly</span></a></div><p class="when">link ufficiale Shelly</p></article>
</div></div>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<div class="rx"><div class="cmp rx-one"><article class="cmp-c v"><div class="brand"><b>Shelly</b> · 1PM Gen4</div>
<div><span class="pname">Il più versatile con misura</span></div>
<div class="cmp-foot"><a class="cta v" href="https://www.shelly.com/it/products/shelly-1pm-gen4" target="_blank" rel="noopener noreferrer"><span>Shelly 1PM Gen4</span></a></div>
<p class="when">acquisto ufficiale · coordinatore Zigbee: <a href="/go/az-it-93c0ac1f3b/" rel="sponsored nofollow noopener">Sonoff ZBDongle‑E</a></p>
</article></div></div>
<p><strong>Consiglio pratico:</strong> Rileggete la pagina il giorno dell'acquisto: titoli Amazon e bundle cambiano spesso senza preavviso.</p>
</section>

## 2. Quale scegliere?

- <strong>Accendere una luce o comandare un cancello/una caldaia</strong> (contatto pulito): <strong>Shelly 1 Gen4</strong>.
- <strong>Lo stesso, ma vedere i consumi</strong> (scaldabagno, lavatrice, stufetta): <strong>Shelly 1PM Gen4</strong>.
- <strong>Due punti luce o una tapparella</strong>: <strong>Shelly 2PM Gen4</strong> (attenzione al limite di 10 A per canale).
- <strong>Pulsanti che lanciano scenari</strong> in Home Assistant, senza commutare un carico: <strong>Shelly i4 Gen4</strong>.
- <strong>Scatola senza filo di neutro</strong> (frequente negli impianti più vecchi): <strong>Shelly 1L Gen4</strong>, con il Bypass incluso per le lampadine LED, e massimo 200 W.

## 3. Con Home Assistant

I modelli Gen4 sono riconosciuti in locale dall'integrazione Shelly di Home Assistant via Wi-Fi, oppure possono essere aggiunti come dispositivi Zigbee o Matter. Il Wi-Fi permette di usare anche gli script e l'MQTT integrati (indicati nella KB). Per scegliere la base di Home Assistant leggete il nostro confronto [Raspberry Pi 3 vs 4 vs 5](/it/raspberry-pi-3-vs-4-vs-5/) e la procedura [installare Home Assistant su Raspberry Pi 5](/it/domotica/installare-home-assistant-raspberry-pi-5/). Se un modulo non risponde dopo il cablaggio, il [repertorio dei codici errore Shelly, Zigbee e Home Assistant](/it/domotica/codici-errore-risoluzione-zigbee-home-assistant-shelly/) indica il controllo da fare. Per un carico su una presa, senza lavori in muratura, partite dalle [prese smart](/it/domotica/prese-smart/).

## 4. Dove comprare

Tutti i modelli sono venduti sul [negozio ufficiale Shelly Italia](https://www.shelly.com/it/products/shelly-1-mini-gen4) (affiliazione). In alternativa su Amazon.it: <a href="/go/az-it-0671e9bd00/" rel="sponsored nofollow noopener">ricerca moduli Shelly</a> — verificate modello Gen4 e tensione 230 V.

<strong>In breve:</strong> 1 Gen4 per comandare, 1PM Gen4 per comandare e misurare, 2PM per due canali o tapparelle, i4 per i pulsanti, 1L se manca il neutro.

<h2 id="faq">FAQ</h2>

### Posso usare solo Zigbee senza Wi-Fi?

Sì: i Gen4 espongono Zigbee 3.0 e Matter; in Home Assistant aggiungeteli come dispositivi Zigbee o tramite integrazione Shelly Wi-Fi.

### 2PM Gen4 per una tapparella?

Sì, ma rispettate il limite di <strong>10 A per canale</strong> e la protezione magnetotermica indicata dal produttore.

### Serve un elettricista?

Per collegamenti a <strong>230 V</strong> in scatola da incasso, sì — conforme CEI 64-8.

<small>Aggiornato il 17 novembre 2026. Dati produttore consultati il 23 ottobre 2026.</small>
