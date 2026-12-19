---
layout: ../../../layouts/ItPost.astro
title: "Sensore apertura porta (reed) su Raspberry Pi con notifica smartphone"
description: "Contatto magnetico su Raspberry Pi 4 o 5: push gratuito con ntfy ed entità Home Assistant via MQTT. Codice gpiozero completo."
heroImage: "/images/schemas/ha-aspirateur.svg"
updated: "19 dicembre 2026"
---

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p>Contatto reed sul <strong>Raspberry Pi</strong>, notifica push <strong>ntfy</strong> all’apertura e, opzionale, entità MQTT in Home Assistant.</p>
</div><div class="ans-i"><img src="/images/schemas/ha-aspirateur.svg" alt="illustration" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>


Avviso quando si apre ingresso, ripostiglio o armadio: **reed** filare sul Pi, notifica **ntfy** (open source, app iOS/Android) e opzionale sensore « Porta » in Home Assistant.

## Obiettivo

Apertura/chiusura, push su apertura, MQTT opzionale.

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Durata</th>
<th scope="col">Livello</th>
</tr></thead><tbody>
<tr>
<td data-label="Durata"><span class="td-val">~45 min</span></td>
<td data-label="Livello"><span class="td-val">principiante</span></td>
</tr>
</tbody>
</table>
</div>

## Materiale

- Pi 4/5 Bookworm  
- Reed **normally open** (Amazon.it reed porta)  
- Cavo 2 fili

## Cablaggio

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Reed</th>
<th scope="col">Pi</th>
</tr></thead><tbody>
<tr>
<td data-label="Reed"><span class="td-val">filo 1</span></td>
<td data-label="Pi"><span class="td-val">GPIO17 (pin 11)</span></td>
</tr>
<tr>
<td data-label="Reed"><span class="td-val">filo 2</span></td>
<td data-label="Pi"><span class="td-val">GND (pin 9)</span></td>
</tr>
</tbody>
</table>
</div>

Porta chiusa = aimant = contatto chiuso = GPIO a 0.

## Preparazione Pi

Stesso venv comune dei tutorial (`python3-venv`, `gpiozero`, `lgpio`). `pip install paho-mqtt` se usate HA.

**ntfy**: app + topic **lungo e segreto** — es. `NTFY_URL=https://ntfy.sh/porta-casa-xxxxx`. Topic pubblici su ntfy.sh sono leggibili da chi conosce il nome.

Script: [`/code/raspberry-pi/porte_reed_notification.py`](/code/raspberry-pi/porte_reed_notification.py).

## systemd

Servizio utente `pi`, variabili `NTFY_URL`, `MQTT_HOST`, ecc.

## Privacy

Notifiche solo per **vostro** ingresso; rispettare regolamento condominio e [Garante privacy](https://www.garanteprivacy.it) se combinate con telecamere.

Vedi [PIR e luci](/it/domotica/raspberry-pi-sensore-movimento-luci/), [Zigbee2MQTT](/it/domotica/zigbee2mqtt-o-zha-home-assistant/).

[Tutte le guide](/it/domotica/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Reed sul Pi con ntfy è un avviso locale economico; aggiungete MQTT se volete lo stato in Home Assistant.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">ntfy è gratuito?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Sì, con app mobili e server self-hosted opzionale.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Meglio Zigbee?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Se non potete portare un filo fino al Pi — altrimenti il reed cablato è più diretto.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Quale GPIO?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Seguite il pin indicato nel tutorial e verificate con <code>gpiozero</code> prima del servizio systemd.</p></div></details></div></section>
