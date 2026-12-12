/**
 * Corps d’article smart-home 2027 (sections H2) — inséré dans les .md par locale.
 * Liens internes et partenaires conservés ; pas de bloc FAQ (déjà en frontmatter).
 */
export const SMART_HOME_2027_BODIES = {
	de: `
*Auch auf [Französisch](/domotique/maison-connectee-2027-comparatif-home-assistant-homey-jeedom-alexa/).*

Im **Jahr 2027** zählen noch vier Stacks: **Home Assistant**, **Homey Pro**, **Jeedom** und **Alexa/Google**. Vergleichen Sie Gesamtkosten, Local-first und Protokolle, bevor Sie [100 Projekte](/domotique/configurateur-projet-domotique/) skalieren oder ein [vollständig lokales Zuhause](/domotique/debuter-en-domotique-guide-complet/) aufbauen.

Für Energiezähler im Schaltschrank oder lokale Kameras nutzen wir auch [Shelly](https://www.awin1.com/cread.php?awinmid=114660&awinaffid=3126073&ued=https%3A%2F%2Fwww.shelly.com%2Fde%2Fproducts%2Fshelly-pro-3em-v2) und [IMOU](https://www.awin1.com/cread.php?awinmid=125816&awinaffid=3126073&ued=https%3A%2F%2Fstore.imou.com%2Fde-de/) — weitere Partner: [Conrad](https://www.awin1.com/cread.php?awinmid=11447&awinaffid=3126073&ued=https%3A%2F%2Fwww.conrad.de%2F) · [ELV CH](https://www.awin1.com/cread.php?awinmid=12513&awinaffid=3126073&ued=https%3A%2F%2Fwww.elv.ch%2F) · [MediaMarkt CH](https://www.awin1.com/cread.php?awinmid=14040&awinaffid=3126073&ued=https%3A%2F%2Fwww.mediamarkt.ch%2F) · [Geekbuying](https://www.awin1.com/cread.php?awinmid=10951&awinaffid=3126073&ued=https%3A%2F%2Fwww.geekbuying.com%2F).

## Vergleich 2027 nach acht Kriterien

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Kriterium</th>
<th scope="col">Home Assistant</th>
<th scope="col">Homey Pro</th>
<th scope="col">Jeedom</th>
<th scope="col">Alexa / Google</th>
</tr></thead><tbody>
<tr>
<td data-label="Kriterium"><span class="td-val"><strong>100 % lokal ohne Internet-Ausfall</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">Ausgezeichnet</span></td>
<td data-label="Homey Pro"><span class="td-val">Sehr gut</span></td>
<td data-label="Jeedom"><span class="td-val">Sehr gut</span></td>
<td data-label="Alexa / Google"><span class="td-val">Teilweise (Cloud)</span></td>
</tr>
<tr>
<td data-label="Kriterium"><span class="td-val"><strong>Kein Pflicht-Abo</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">Ja (Nabu Casa optional)</span></td>
<td data-label="Homey Pro"><span class="td-val">Ja</span></td>
<td data-label="Jeedom"><span class="td-val">Plugins teils kostenpflichtig</span></td>
<td data-label="Alexa / Google"><span class="td-val">Ja, aber Cloud-Daten</span></td>
</tr>
<tr>
<td data-label="Kriterium"><span class="td-val"><strong>Matter / Thread / Zigbee / Z-Wave</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">Voll mit Dongles</span></td>
<td data-label="Homey Pro"><span class="td-val">Integriert</span></td>
<td data-label="Jeedom"><span class="td-val">Über Plugins</span></td>
<td data-label="Alexa / Google"><span class="td-val">Matter teilweise</span></td>
</tr>
<tr>
<td data-label="Kriterium"><span class="td-val"><strong>Lernkurve / DIY</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">Mittel</span></td>
<td data-label="Homey Pro"><span class="td-val">Gering</span></td>
<td data-label="Jeedom"><span class="td-val">Mittel</span></td>
<td data-label="Alexa / Google"><span class="td-val">Sehr gering</span></td>
</tr>
<tr>
<td data-label="Kriterium"><span class="td-val"><strong>Anschaffungskosten Hardware</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">≈ 110–250 €</span></td>
<td data-label="Homey Pro"><span class="td-val">≈ 400–500 €</span></td>
<td data-label="Jeedom"><span class="td-val">≈ 150–350 €</span></td>
<td data-label="Alexa / Google"><span class="td-val">≈ 0–80 €</span></td>
</tr>
</tbody>
</table>
</div>

## Home Assistant 2027

Am **flexibelsten**: Matter 1.6, Reolink, Tuya lokal, ESPHome. Monatliche Updates kosten Zeit. Siehe [Green vs Raspberry Pi 5](/de/smart-home/home-assistant-green-vs-raspberry-pi-5/).

## Homey und Jeedom

Homey bleibt der König des **Plug-and-play** mit mehreren Funkarten; Jeedom überzeugt mit dem Plugin-Market auf Französisch. Langfristig oft teurer als Pi 5 plus Zigbee-Stick.

## Alexa und das Smart Home

Stark für Sprache, schwächer bei **Energie** und Offline-Szenarien. Matter mit Home Assistant kombinieren, wenn Sie beides wollen.

## Hubs und Boxen für 2027

<div class="tableau empile">
<table>
<thead><tr><th>Produkt</th><th>Einsatz</th><th>Richtpreis</th><th></th></tr></thead>
<tbody>
<tr>
<td data-label="Produkt"><span class="td-val">Home Assistant Green</span></td>
<td data-label="Einsatz">HA OS fertig</td>
<td data-label="Richtpreis"><span class="td-val" data-amazon-price="1">Tagespreis prüfen</span></td>
<td data-label=""><a href="https://www.amazon.de/dp/B0CXVKSG19?tag=robotedude-21" rel="sponsored nofollow noopener" target="_blank">Angebot →</a></td>
</tr>
<tr>
<td data-label="Produkt"><span class="td-val">Homey Pro (2023)</span></td>
<td data-label="Einsatz">Flows, integrierte Radios</td>
<td data-label="Richtpreis"><span class="td-val">≈ 399–449 €</span></td>
<td data-label=""><a href="https://www.amazon.de/dp/B0CDY2962D?tag=robotedude-21" rel="sponsored nofollow noopener" target="_blank">Angebot →</a></td>
</tr>
</tbody>
</table>
</div>

- [Smart Home einsteigen](/de/smart-home/welche-smart-home-zentrale-fuer-einsteiger/)
- [Protokolle 2027](/de/smart-home/matter-thread-zigbee-wifi-protokoll-wahl-2027/)

**Fazit:** HA für Kontrolle; Homey für Einfachheit; Jeedom für FR-Plugins; Sprachassistenten nur ergänzend.

[Protokolle](/de/smart-home/matter-thread-zigbee-wifi-protokoll-wahl-2027/) · [Ratgeber](/de/smart-home/)
`,
	es: `
*También en [Francés](/domotique/maison-connectee-2027-comparatif-home-assistant-homey-jeedom-alexa/).*

En **2027** siguen dominando cuatro familias: **Home Assistant**, **Homey Pro**, **Jeedom** y **Alexa/Google**. Compare coste total, datos en local y protocolos antes de ampliar [100 proyectos](/domotique/configurateur-projet-domotique/) o montar un hogar [sin nube](/domotique/debuter-en-domotique-guide-complet/).

Para medición de energía o cámaras locales usamos también [Shelly](https://www.awin1.com/cread.php?awinmid=114660&awinaffid=3126073&ued=https%3A%2F%2Fwww.shelly.com%2Fes%2Fproducts%2Fshelly-pro-3em-v2) e [IMOU](https://www.awin1.com/cread.php?awinmid=122426&awinaffid=3126073&ued=https%3A%2F%2Fstore.imou.com%2F) — otros socios: [Conrad](https://www.awin1.com/cread.php?awinmid=11447&awinaffid=3126073&ued=https%3A%2F%2Fwww.conrad.de%2F) · [ELV CH](https://www.awin1.com/cread.php?awinmid=12513&awinaffid=3126073&ued=https%3A%2F%2Fwww.elv.ch%2F) · [MediaMarkt CH](https://www.awin1.com/cread.php?awinmid=14040&awinaffid=3126073&ued=https%3A%2F%2Fwww.mediamarkt.ch%2F) · [Geekbuying](https://www.awin1.com/cread.php?awinmid=10951&awinaffid=3126073&ued=https%3A%2F%2Fwww.geekbuying.com%2F).

## Comparativa 2027 en ocho criterios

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
<td data-label="Criterio"><span class="td-val"><strong>100 % local sin cortes de Internet</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">Excelente</span></td>
<td data-label="Homey Pro"><span class="td-val">Muy bueno</span></td>
<td data-label="Jeedom"><span class="td-val">Muy bueno</span></td>
<td data-label="Alexa / Google"><span class="td-val">Parcial (nube)</span></td>
</tr>
<tr>
<td data-label="Criterio"><span class="td-val"><strong>Sin abono obligatorio</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">Sí (Nabu Casa opcional)</span></td>
<td data-label="Homey Pro"><span class="td-val">Sí</span></td>
<td data-label="Jeedom"><span class="td-val">Plugins a veces de pago</span></td>
<td data-label="Alexa / Google"><span class="td-val">Sí, pero datos en nube</span></td>
</tr>
<tr>
<td data-label="Criterio"><span class="td-val"><strong>Matter / Thread / Zigbee / Z-Wave</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">Completo con dongles</span></td>
<td data-label="Homey Pro"><span class="td-val">Integrado</span></td>
<td data-label="Jeedom"><span class="td-val">Vía plugins</span></td>
<td data-label="Alexa / Google"><span class="td-val">Matter parcial</span></td>
</tr>
<tr>
<td data-label="Criterio"><span class="td-val"><strong>Curva de aprendizaje</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">Media</span></td>
<td data-label="Homey Pro"><span class="td-val">Baja</span></td>
<td data-label="Jeedom"><span class="td-val">Media</span></td>
<td data-label="Alexa / Google"><span class="td-val">Muy baja</span></td>
</tr>
<tr>
<td data-label="Criterio"><span class="td-val"><strong>Coste inicial de hardware</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">≈ 110–250 €</span></td>
<td data-label="Homey Pro"><span class="td-val">≈ 400–500 €</span></td>
<td data-label="Jeedom"><span class="td-val">≈ 150–350 €</span></td>
<td data-label="Alexa / Google"><span class="td-val">≈ 0–80 €</span></td>
</tr>
</tbody>
</table>
</div>

## Home Assistant en 2027

Sigue siendo el más **flexible**: Matter 1.6, Reolink, Tuya local, ESPHome. Las actualizaciones mensuales piden tiempo. Vea [Green frente a Raspberry Pi 5](/es/domotica/home-assistant-green-vs-raspberry-pi-5/).

## Homey y Jeedom

Homey reina en el **enchufar y usar** multirradios; Jeedom convence si ya piensa en plugins y documentación francófona. A largo plazo puede costar más que un Pi 5 con coordinador Zigbee.

## Alexa y el hogar conectado

Muy buena para la voz, limitada en **energía** y escenarios sin conexión. Acoplar con Home Assistant vía Matter si quiere lo mejor de ambos mundos.

## Cajas y hubs para 2027

<div class="tableau empile">
<table>
<thead><tr><th>Producto</th><th>Uso</th><th>Precio orientativo</th><th></th></tr></thead>
<tbody>
<tr>
<td data-label="Producto"><span class="td-val">Home Assistant Green</span></td>
<td data-label="Uso">HA local listo</td>
<td data-label="Precio orientativo"><span class="td-val" data-amazon-price="1">Ver precio del día</span></td>
<td data-label=""><a href="https://www.amazon.es/dp/B0CXVKSG19?tag=robotedues-21" rel="sponsored nofollow noopener" target="_blank">Ver oferta →</a></td>
</tr>
<tr>
<td data-label="Producto"><span class="td-val">Homey Pro (2023)</span></td>
<td data-label="Uso">Flows visuales, radios integradas</td>
<td data-label="Precio orientativo"><span class="td-val">≈ 399–449 €</span></td>
<td data-label=""><a href="https://www.amazon.es/dp/B0CDY2962D?tag=robotedues-21" rel="sponsored nofollow noopener" target="_blank">Ver oferta →</a></td>
</tr>
</tbody>
</table>
</div>

- [Empezar en domótica](/es/domotica/que-box-domotica-elegir-principiante/)
- [Protocolos 2027](/es/domotica/matter-thread-zigbee-wifi-que-protocolo-2027/)

**Veredicto:** HA para el control; Homey para la facilidad; Jeedom para plugins; asistentes de voz solo como complemento.

[Protocolos](/es/domotica/matter-thread-zigbee-wifi-que-protocolo-2027/) · [Guías](/es/domotica/)
`,
	it: `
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
`,
};