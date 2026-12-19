---
layout: ../../../layouts/ItPost.astro
title: "Aprire il garage dallo smartphone con ESP32, ESPHome e Home Assistant"
description: "Tutorial sicuro: relè a contatto pulito sul pulsante della motorizzazione, sensore reed, entità cover in app mobile, YAML ESPHome completo."
updated: "19 dicembre 2026"
faqSchema:
  - question: "Serve un contatto pulito sul relè?"
    answer: "Sì: il relè va in parallelo al pulsante a muro a bassa tensione, mai sul 230 V."
  - question: "Impulso o relè tenuto acceso?"
    answer: "Un impulso breve, come un clic sul pulsante — lo YAML ESPHome del tutorial lo gestisce."
  - question: "Come comandare da fuori casa in sicurezza?"
    answer: "In LAN basta il Wi‑Fi locale; da remoto usate VPN o Nabu Casa, mai la porta di HA esposta senza protezione."
heroImage: "/images/blog-thumbnails/domotique-hub.png"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p><strong>Aprire il garage dallo smartphone con ESP32, ESPHome e Home Assistant</strong> — Tutorial sicuro: relè a contatto pulito sul pulsante della motorizzazione, sensore reed, entità cover in app mobile, YAML ESPHome completo.</p>
</div><div class="ans-i"><img src="/images/blog-thumbnails/domotique-hub.png" alt="Aprire il garage dallo smartphone con ESP32, ESPHome e Home Assistant" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Punti da verificare prima di continuare</h2>
<ul>
<li>Leggere i prerequisiti del tutorial</li>
<li>Provare una versione minimale prima del progetto completo</li>
<li>Tenere un backup dei file</li>
</ul>
</section>


Comandare il garage dal telefono e **sapere se è rimasto aperto**: relè **in parallelo al pulsante a muro** (impulso come un dito) + **reed** per stato reale + entità `cover` in Home Assistant.

## Sicurezza — leggete prima

- Verificate in **manuale motorizzazione** l’ingresso **pulsante / contatto pulito** basse tensioni.  
- **Mai 230 V** senza competenza: lavorare solo sul bornier BT con corrente tagliata.  
- Mantenete fotocellule e sicurezza anti-schiacciamento.  
- Accesso remoto: Nabu Casa, Tailscale o VPN — non esporre HA su Internet senza protezione.  
- **Conferma** in app prima di azionare.  
- Comando remoto solo se nessuno sotto la porta.

## Obiettivo e tempi

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Durata</th>
<th scope="col">Livello</th>
<th scope="col">Budget</th>
</tr></thead><tbody>
<tr>
<td data-label="Durata"><span class="td-val">2–3 h</span></td>
<td data-label="Livello"><span class="td-val">intermedio</span></td>
<td data-label="Budget"><span class="td-val">ESP32, relè 3,3 V, reed — componenti comuni su Amazon.it</span></td>
</tr>
</tbody>
</table>
</div>

## Materiale

- ESP32 DevKit ([Amazon.it ESP32](https://www.amazon.it/dp/B0B3Z7Z24M?tag=roboteducat0f-21))  
- Modulo relè **1 canale compatibile 3,3 V** in ingresso  
- Contatto reed filare  
- Alimentatore USB 5 V  

## Cablaggio

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Elemento</th>
<th scope="col">Verso</th>
</tr></thead><tbody>
<tr>
<td data-label="Elemento"><span class="td-val">Relè IN</span></td>
<td data-label="Verso"><span class="td-val">GPIO26</span></td>
</tr>
<tr>
<td data-label="Elemento"><span class="td-val">Relè COM/NO</span></td>
<td data-label="Verso"><span class="td-val">parallelo al pulsante muro (contatto pulito motorizzazione)</span></td>
</tr>
<tr>
<td data-label="Elemento"><span class="td-val">Reed</span></td>
<td data-label="Verso"><span class="td-val">GPIO27 e GND (pull-up interno)</span></td>
</tr>
</tbody>
</table>
</div>

Reed chiuso = porta **chiusa** (aimant vicino).

## ESPHome — logica essenziale

Relè impulso ~700 ms (`restore_mode: ALWAYS_OFF`). Template `cover` con `open_action` solo se reed dice chiuso, `close_action` solo se aperto — evita di chiudere per errore su singolo pulsante.

Scaricare YAML completo: `/code/esphome/porte-garage.yaml` (stesso contenuto del tutorial FR).

Primo flash USB, poi OTA.

## Home Assistant mobile

Card con `confirmation` prima del toggle. Automazione « garage aperto 15 min » → notifica.

## Note

Dopo blackout ESP32 riparte da solo; relè off al boot = niente impulso accidentale.

Errori: relè su alimentazione invece che ingresso pulsante; relè 5 V che non scatta a 3,3 V; port forwarding HA aperto.

Vedi anche: [sensore ESP32](/it/domotica/esp32-esphome-sensore-temperatura/), [progetti ESP32](/it/domotica/progetti-esp32-domotica/), [sensore porta su Pi](/it/domotica/raspberry-pi-sensore-porta-notifica/).

Documentazione verificata con `esphome config` / compile; cablaggio segue **vostro** manuale motorizzazione.

[Tutte le guide](/it/domotica/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Provate il montaggio su banco con LED prima del bornier del motorizzatore; con il reed affidabile, aggiungete la conferma nell’app Home Assistant e non esponete l’interfaccia di HA su Internet senza VPN.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Contatto pulito obbligatorio?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Sì: il relè si cabla in parallelo al pulsante a muro a bassa tensione, mai sulla linea 230 V del motore.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Impulso o relè tenuto?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Un impulso corto (~700 ms), come un press sul pulsante — lo YAML ESPHome del tutorial lo fa per voi.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Comando da fuori casa?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Sul Wi‑Fi di casa no serve altro; da remoto usate VPN o Nabu Casa — mai port forwarding della porta di HA senza protezione.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Da leggere anche</h2>
<div class="ac-grid">
<a href="/it/domotica/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Domotica</h3></a>
<a href="/it/domotica/glossario-domotica/"><img src="/images/products/sonoff-zbdongle-e.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Glossario</h3></a>
<a href="/it/domotica/"><img src="/images/products/tapo-p110.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Iniziare</h3></a>
</div>
</section>

