---
layout: ../../../layouts/ItPost.astro
title: "Backup elettrico per Home Assistant: UPS o power station"
description: "Tenere Home Assistant, router e Zigbee accesi in black-out: calcolo dell’autonomia, UPS o power station, NUT, alert e spegnimento sicuro del sistema."
updated: "19 dicembre 2026"
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="risposta-in-30-secondi">La risposta in 30 secondi</h2>
<p>Elencate HA, router e switch, misurate i watt reali e dividete Wh utili per la carica. Stazione 230 V o UPS USB con NUT a seconda del carico; automatizzate allarmi batteria e shutdown pulito del Pi.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/secours-electrique-home-assistant-onduleur-station.webp" alt="Backup elettrico per Home Assistant e rete" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

Anche pochi secondi senza corrente riavviano Home Assistant, il router e parte dello Zigbee. In blackout più lunghi spariscono allarmi e notifiche proprio quando servirebbero. Guida per **dimensionare** il backup, scegliere **UPS o power station**, portare lo stato batteria in HA e **spegnere in sicurezza** prima dello scarico totale.

Punto spesso dimenticato: la **mesh Zigbee** dipende da prese/lampade a rete — senza backup su di esse, sensori lontani possono cadere.

## Obiettivo

- Misurare i watt del « cuore » domotico  
- Calcolare autonomia o capacità Wh necessaria  
- Commutazione rete → batteria compatibile con il carico  
- Notifiche e `hassio.host_shutdown` sotto soglia

## Cosa tenere acceso

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Apparecchio</th>
<th scope="col">Perché</th>
</tr></thead><tbody>
<tr>
<td data-label="Apparecchio"><span class="td-val">Server HA (Pi 5, Green…)</span></td>
<td data-label="Perché"><span class="td-val">automazioni, storico, push</span></td>
</tr>
<tr>
<td data-label="Apparecchio"><span class="td-val">Chiavetta/coordinatore Zigbee</span></td>
<td data-label="Perché"><span class="td-val">link sensori</span></td>
</tr>
<tr>
<td data-label="Apparecchio"><span class="td-val">Router / ONT fibra</span></td>
<td data-label="Perché"><span class="td-val">notifiche e accesso remoto</span></td>
</tr>
<tr>
<td data-label="Apparecchio"><span class="td-val">Switch LAN se presente</span></td>
<td data-label="Perché"><span class="td-val">rete locale</span></td>
</tr>
</tbody>
</table>
</div>

Sensori a **batteria** no. **Prese Zigbee a rete** = router mesh: valutate quali restano alimentate.

## Misurare e calcolare

**P** = somma watt reali (wattmetro o presa smart in HA).  
**Autonomia (h) ≈ Wh × η_uso × η_inverter / P**.

Esempio prudente: Green ~3 W + router misurato 15 W + switch 2 W → **P = 20 W**.  
Stazione 300 Wh, uscita 230 V, η ~0,85×0,9 → **~11,5 h**.  
Per **24 h**: ~630 Wh.

Il **router** pesa spesso più del server HA. Togliete dalla presa di backup tutto il non essenziale.

**Green in 12 V DC**: se la stazione ha uscita 12 V compatibile (5,5×2,1 mm, 1 A), evitate doppia conversione — verificate sempre manuale stazione.

## UPS vs power station

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col"> </th>
<th scope="col">UPS</th>
<th scope="col">Power station</th>
</tr></thead><tbody>
<tr>
<td><span class="td-val">Uso</span></td>
<td data-label="UPS"><span class="td-val">minuti–ore + shutdown</span></td>
<td data-label="Power station"><span class="td-val">riserva grande, anche portatile</span></td>
</tr>
<tr>
<td><span class="td-val">Commutazione rete/batteria</span></td>
<td data-label="UPS"><span class="td-val">progettata per UPS</span></td>
<td data-label="Power station"><span class="td-val">solo se funzione <strong>UPS/EPS</strong> in scheda</span></td>
</tr>
<tr>
<td><span class="td-val">HA</span></td>
<td data-label="UPS"><span class="td-val">spesso USB + <strong>NUT</strong></span></td>
<td data-label="Power station"><span class="td-val">raro NUT; app cloud spesso</span></td>
</tr>
<tr>
<td><span class="td-val">Autonomia @ 20 W</span></td>
<td data-label="UPS"><span class="td-val">ore tipiche</span></td>
<td data-label="Power station"><span class="td-val">mezza giornata+</span></td>
</tr>
</tbody>
</table>
</div>

Attenzione: **passthrough** ≠ UPS garantito. Leggete **tempo di switchover** in scheda tecnica.

UPS con USB: ricerca Amazon.it. Confrontate modelli su [lista NUT](https://networkupstools.org/stable-hcl.html).

## Test reale

Carica piena → staccare **spina a muro** dell’UPS/stazione → server non reboot, Zigbee risponde → misurare % batteria in 30 min e ricalibrare autonomia.

## NUT in Home Assistant

1. UPS USB al server HA  
2. Add-on **Network UPS Tools**  
3. Integrazione **NUT** → `sensor.ups_status`, `sensor.ups_battery_charge`

Stazioni senza NUT: **sentinella** su presa **non** backup (ESP32 ESPHome o presa smart: `unavailable` = blackout rete).

## Automazioni

Notifica su `On Battery`; sotto **25 %** carica e ancora su batteria → avviso + delay 2 min → `hassio.host_shutdown` (con **condizione** ancora su batteria).

## Riavvio dopo corrente

Dopo shutdown pulito, Pi/Green ripartono solo se **alimentazione viene tolta e ripristinata**. Verificate comportamento UPS/stazione; notifica « HA avviato » utile.

## Errori

Dimensionare su etichetta alimentatore; dimenticare router; passthrough = UPS; carichi pesanti sulla presa di backup; integrazioni cloud batteria inutile se router morto.

Vedi [installare HA](/it/domotica/installare-home-assistant-raspberry-pi-5/), [CO2 Pi](/it/domotica/raspberry-pi-co2-scd41-home-assistant/), [telecamera solare](/it/domotica/telecamera-esterna-solare-iegeek/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Senza misura, le etichette ingannano. Testate uno stacco breve con NUT attivo e arrestate HA prima che la batteria sia vuota per salvare la microSD.</p>
</section>

## Domande frequenti

### UPS o power station per Home Assistant?

Un UPS è pensato per il black-out breve e lo spegnimento pulito. Una power station ha più autonomia, utile se volete tenere accesi anche router e qualche carico, ma va dimensionata e non usata come passante pericoloso.

### Cosa deve restare acceso?

Al minimo: la macchina HA (Pi 5 o Green), il router e il dongle Zigbee. Se cade la rete, le notifiche e molte integrazioni cloud non servono più.

### A cosa serve NUT?

A far parlare l’UPS con Home Assistant: autonomia stimata, allarmi e uno shutdown ordinato prima che la batteria finisca. Senza questa parte, un UPS è solo una spina temporanea.

### Posso collegare carichi pesanti alla presa di backup?

No. Motori, stufe o il PC di famiglia scaricano l’autonomia in pochi minuti e possono superare la potenza dell’UPS. Lasciate sulla batteria solo l’infrastruttura della casa connessa.

### Il backup cloud sostituisce l’UPS?

No. Se il router è spento, il cloud non aiuta la centrale locale. L’UPS protegge l’hardware e lo spegnimento; i backup software restano comunque necessari.

[Tutte le guide](/it/domotica/)
