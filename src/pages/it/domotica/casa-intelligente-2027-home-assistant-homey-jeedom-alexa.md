---
layout: ../../../layouts/ItPost.astro
heroImage: /images/illustrations/home-assistant-green-vs-raspberry-pi-5.webp
title: 'Casa intelligente 2027: confronto Home Assistant, Homey, Jeedom e Alexa'
description: >-
  Confronto 2027: Home Assistant, Homey Pro, Jeedom e Alexa/Google. Costo, dati in locale, protocolli e facilità d’uso per
  scegliere il hub giusto prima di scalare i progetti o una casa interamente locale.
updated: 28 ottobre 2026
answer30: >-
  <strong>Home Assistant</strong> per controllo locale aperto; <strong>Homey</strong> per l’uso quotidiano
  multi-protocollo; <strong>Jeedom</strong> per chi vive di plugin; <strong>Alexa/Google</strong> quando la voce batte
  la privacy.
points:
  - icon: home
    title: Dati in casa
    text: Confrontate ciò che gira senza cloud obbligatorio e ciò che chiede un account USA.
  - icon: cart
    title: Costo totale
    text: 'Box, dongle, abbonamenti e tempo di installazione contano tutti.'
  - icon: wifi
    title: Protocolli
    text: 'Zigbee, Thread, Matter e Z-Wave allineati ai dispositivi già in uso.'
  - icon: tools
    title: Livello DIY
    text: ESP32 e YAML non sono lo stesso impegno di un’app Homey pronta.
conclusion: >-
  Se vi piacciono YAML, MQTT e i dati in casa, <strong>Home Assistant</strong> (Green o Pi) resta l’hub di lungo
  periodo. <strong>Homey Pro</strong> quando serve un’app curata a tutta la famiglia. <strong>Jeedom</strong> se pensate
  già a plugin. <strong>Alexa o Google</strong> solo se i comandi vocali contano più del controllo locale.
faq:
  - question: Migrare da Alexa?
    answer: >-
      Una <strong>stanza o protocollo alla volta</strong>. Alexa può restare interfaccia vocale mentre Home Assistant o
      Homey governano. Vedi il <a href="/it/domotica/home-assistant-jeedom-homey-quale-hub/">confronto hub</a>.
  - question: Abbonamento Homey?
    answer: >-
      <strong>Homey Pro</strong> funziona in locale senza canone cloud obbligatorio. Alcune app terze sono a pagamento —
      verificate prima di riscaldamento o sicurezza.
  - question: Matter nel 2027?
    answer: 'Matter semplifica i nuovi accessori, ma non sostituisce coordinatori Zigbee o Z-Wave già in servizio.'
---
*Disponibile anche in [Francese](/domotique/maison-connectee-2027-comparatif-home-assistant-homey-jeedom-alexa/).*

Nel **2027** restano quattro famiglie: **Home Assistant**, **Homey Pro**, **Jeedom** e **Alexa/Google**. Confrontate costo totale, dati in locale e protocolli prima di scalare [100 progetti](/domotique/configurateur-projet-domotique/) o una casa [senza cloud](/domotique/debuter-en-domotique-guide-complet/).

Per contatori o telecamere locali usiamo anche [Shelly](https://www.awin1.com/cread.php?awinmid=114660&awinaffid=3126073&ued=https%3A%2F%2Fwww.shelly.com%2Fit%2Fproducts%2Fshelly-pro-3em-v2) e [IMOU](https://www.awin1.com/cread.php?awinmid=122428&awinaffid=3126073&ued=https%3A%2F%2Fstore.imou.com%2Fit-it) — altri partner: [Conrad](https://www.awin1.com/cread.php?awinmid=11447&awinaffid=3126073&ued=https%3A%2F%2Fwww.conrad.de%2F) · [ELV CH](https://www.awin1.com/cread.php?awinmid=12513&awinaffid=3126073&ued=https%3A%2F%2Fwww.elv.ch%2F) · [MediaMarkt CH](https://www.awin1.com/cread.php?awinmid=14040&awinaffid=3126073&ued=https%3A%2F%2Fwww.mediamarkt.ch%2F) · [Geekbuying](https://www.awin1.com/cread.php?awinmid=10951&awinaffid=3126073&ued=https%3A%2F%2Fwww.geekbuying.com%2F).

## Confronto 2027 su otto criteri

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Criterio</th>
<th scope="col">Home Assistant</th>
<th scope="col">Homey Pro</th>
<th scope="col">Jeedom</th>
<th scope="col">Alexa / Google</th>
</tr></thead><tbody>
<tr>
<td data-label="Criterio"><span class="td-val"><strong>100 % locale senza Internet</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">Eccellente</span></td>
<td data-label="Homey Pro"><span class="td-val">Molto buono</span></td>
<td data-label="Jeedom"><span class="td-val">Molto buono</span></td>
<td data-label="Alexa / Google"><span class="td-val">Parziale (cloud)</span></td>
</tr>
<tr>
<td data-label="Criterio"><span class="td-val"><strong>Nessun abbonamento obbligatorio</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">Sì (Nabu Casa opzionale)</span></td>
<td data-label="Homey Pro"><span class="td-val">Sì</span></td>
<td data-label="Jeedom"><span class="td-val">Plugin a volte a pagamento</span></td>
<td data-label="Alexa / Google"><span class="td-val">Sì, ma dati cloud</span></td>
</tr>
<tr>
<td data-label="Criterio"><span class="td-val"><strong>Matter / Thread / Zigbee / Z-Wave</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">Completo con dongle</span></td>
<td data-label="Homey Pro"><span class="td-val">Integrato</span></td>
<td data-label="Jeedom"><span class="td-val">Via plugin</span></td>
<td data-label="Alexa / Google"><span class="td-val">Matter parziale</span></td>
</tr>
<tr>
<td data-label="Criterio"><span class="td-val"><strong>Curva di apprendimento</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">Media</span></td>
<td data-label="Homey Pro"><span class="td-val">Bassa</span></td>
<td data-label="Jeedom"><span class="td-val">Media</span></td>
<td data-label="Alexa / Google"><span class="td-val">Molto bassa</span></td>
</tr>
<tr>
<td data-label="Criterio"><span class="td-val"><strong>Costo iniziale hardware</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">≈ 110–250 €</span></td>
<td data-label="Homey Pro"><span class="td-val">≈ 400–500 €</span></td>
<td data-label="Jeedom"><span class="td-val">≈ 150–350 €</span></td>
<td data-label="Alexa / Google"><span class="td-val">≈ 0–80 €</span></td>
</tr>
</tbody>
</table>
</div>

## Home Assistant nel 2027

Resta il più **flessibile**: Matter 1.6, Reolink, Tuya locale, ESPHome. Gli aggiornamenti mensili richiedono tempo. Vedi [Green vs Raspberry Pi 5](/it/domotica/home-assistant-green-vs-raspberry-pi-5/).

## Homey e Jeedom

Homey resta il re del **plug-and-play** multiradio; Jeedom piace se pensate già a plugin e community FR. Spesso più costoso di Pi 5 + chiavetta Zigbee nel lungo periodo.

## Alexa e casa intelligente

Ottima per la voce, debole su **energia** e scenari offline. Abbinate Matter e Home Assistant se volete entrambi.

## Box e hub per il 2027

<div class="tableau empile">
<table>
<thead><tr><th>Prodotto</th><th>Uso</th><th>Prezzo indicativo</th><th></th></tr></thead>
<tbody>
<tr>
<td data-label="Prodotto"><span class="td-val">Home Assistant Green</span></td>
<td data-label="Uso">HA locale pronto</td>
<td data-label="Prezzo indicativo"><span class="td-val" data-amazon-price="1">Vedi prezzo del giorno</span></td>
<td data-label=""><a href="https://www.amazon.it/dp/B0CXVKSG19?tag=roboteduit-21" rel="sponsored nofollow noopener" target="_blank">Vedi offerta →</a></td>
</tr>
<tr>
<td data-label="Prodotto"><span class="td-val">Homey Pro (2023)</span></td>
<td data-label="Uso">Flow visivi, radio integrate</td>
<td data-label="Prezzo indicativo"><span class="td-val">≈ 399–449 €</span></td>
<td data-label=""><a href="https://www.amazon.it/dp/B0CDY2962D?tag=roboteduit-21" rel="sponsored nofollow noopener" target="_blank">Vedi offerta →</a></td>
</tr>
</tbody>
</table>
</div>

- [Iniziare in domotica](/it/domotica/quale-box-domotica-per-principianti/)
- [Protocolli 2027](/it/domotica/matter-thread-zigbee-wifi-quale-protocollo-2027/)

**Verdetto:** HA per il controllo; Homey per la semplicità; Jeedom per i plugin; assistenti vocali solo come complemento.

[Protocolli](/it/domotica/matter-thread-zigbee-wifi-quale-protocollo-2027/) · [Guide](/it/domotica/)
